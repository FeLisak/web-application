const ExcelJS = require("exceljs");
const axios = require("axios");

const API_BASE = process.env.API_BASE_URL || "http://localhost:3000/api/v1";

async function generateInspectionXLSX(inspectionId) {
  const inspection = (
    await axios.get(`${API_BASE}/inspections/${inspectionId}`)
  ).data;
  if (!inspection) throw new Error("Inspeção não encontrada");

  const address = (
    await axios.get(
      `${API_BASE}/inspectionAddress/${inspection.id_inspection_address}`
    )
  ).data;
  const type = (
    await axios.get(
      `${API_BASE}/inspectionType/${inspection.id_inspection_type}`
    )
  ).data;
  const status = (
    await axios.get(
      `${API_BASE}/inspectionStatus/${inspection.id_inspection_status}`
    )
  ).data;

  const placesInspection = (
    await axios.get(`${API_BASE}/placesInspection/${inspectionId}`)
  ).data;
  const places = [];
  for (const pi of placesInspection) {
    const place = (await axios.get(`${API_BASE}/places/${pi.id_place}`)).data;
    if (!place) continue;
    const roomsInspection = (
      await axios.get(`${API_BASE}/roomInspections/${place.id_place}`)
    ).data;
    place.rooms = [];
    for (const ri of roomsInspection) {
      const room = (await axios.get(`${API_BASE}/rooms/${ri.id_room}`)).data;
      if (!room) continue;
      const pathologiesRoom = (
        await axios.get(`${API_BASE}/pathologiesRoom/${room.id_room}`)
      ).data;
      room.pathologies = [];
      for (const pr of pathologiesRoom) {
        const pathology = (
          await axios.get(`${API_BASE}/pathologies/${pr.id_pathology}`)
        ).data;
        if (!pathology) continue;
        room.pathologies.push(pathology);
      }
      place.rooms.push(room);
    }
    places.push(place);
  }

  const tableRows = [];
  for (const place of places) {
    for (const room of place.rooms) {
      for (const pathology of room.pathologies) {
        tableRows.push({
          Local: place.name_place,
          Ambiente: room.name_room,
          Patologia: pathology.tower_pathology || pathology.name_pathology,
          Descrição: pathology.description_pathology,
        });
      }
    }
  }

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Relatório");

  sheet.addRow(["Dados da Inspeção"]);
  sheet.addRow(["Título", inspection.title_inspection]);
  sheet.addRow(["Edifício", inspection.name_building_inspection]);
  sheet.addRow(["Tipo", type?.name_inspection_type || ""]);
  sheet.addRow(["Status", status?.name_inspection_status || ""]);
  sheet.addRow(["Data de início", inspection.start_date_inspection]);
  sheet.addRow(["Data de conclusão", inspection.conclusion_date_inspection]);
  sheet.addRow([
    "Endereço",
    `${address?.street_inspection_address || ""}, ${
      address?.number_inspection_address || ""
    } - ${address?.neighborhood_inspection_address || ""}`,
  ]);
  sheet.addRow([
    "Estado/CEP",
    `${address?.state_inspection_address || ""} - CEP: ${
      address?.cep_inspection_address || ""
    }`,
  ]);
  sheet.addRow([]);

  const tableHeader = ["Local", "Ambiente", "Patologia", "Descrição"];
  sheet.addRow(tableHeader);

  tableRows.forEach((row) => {
    sheet.addRow([row.Local, row.Ambiente, row.Patologia, row.Descrição]);
  });

  const tableStartRow = sheet.lastRow.number - tableRows.length;
  sheet.addTable({
    name: "Patologias",
    ref: `A${tableStartRow}`,
    headerRow: true,
    totalsRow: false,
    style: {
      theme: "TableStyleMedium9",
      showRowStripes: true,
    },
    columns: tableHeader.map((h) => ({ name: h })),
    rows: tableRows.map((row) => [
      row.Local,
      row.Ambiente,
      row.Patologia,
      row.Descrição,
    ]),
  });

  sheet.columns.forEach((column) => {
    let maxLength = 10;
    column.eachCell({ includeEmpty: true }, (cell) => {
      maxLength = Math.max(
        maxLength,
        cell.value ? cell.value.toString().length : 0
      );
    });
    column.width = maxLength + 2;
  });

  const buffer = await workbook.xlsx.writeBuffer();
  return buffer;
}

module.exports = { generateInspectionXLSX };
