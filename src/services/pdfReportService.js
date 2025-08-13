const PDFDocument = require("pdfkit");
const axios = require("axios");

const API_BASE = process.env.API_BASE_URL || "http://localhost:3000/api/v1";

async function generateInspectionPDF(inspectionId) {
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

  const appUserInspections = (
    await axios.get(
      `${API_BASE}/appUserInspections?inspectionId=${inspectionId}`
    )
  ).data;
  let team = [];
  for (const aui of appUserInspections) {
    const user = (await axios.get(`${API_BASE}/users/${aui.id_app_user}`)).data;
    const position = (
      await axios.get(`${API_BASE}/positions/${aui.id_position}`)
    ).data;
    if (user) team.push({ ...user, position: position?.name_position });
  }

  const doc = new PDFDocument({ margin: 40, size: "A4" });
  let buffers = [];
  doc.on("data", buffers.push.bind(buffers));

  doc
    .fontSize(16)
    .font("Helvetica-Bold")
    .text("RELATÓRIO DE INSPEÇÃO PREDIAL", { align: "center" });
  doc.moveDown(2);

  doc.fontSize(12).font("Helvetica-Bold").text("Dados da Inspeção");
  doc
    .fontSize(11)
    .font("Helvetica")
    .text(`Título: ${inspection.title_inspection}`)
    .text(`Edifício: ${inspection.name_building_inspection}`)
    .text(`Tipo: ${type?.name_inspection_type || ""}`)
    .text(`Status: ${status?.name_inspection_status || ""}`)
    .text(`Data de início: ${inspection.start_date_inspection}`)
    .text(`Data de conclusão: ${inspection.conclusion_date_inspection}`)
    .text(
      `Endereço: ${address?.street_inspection_address || ""}, ${
        address?.number_inspection_address || ""
      } - ${address?.neighborhood_inspection_address || ""}`
    )
    .text(
      `Estado: ${address?.state_inspection_address || ""} - CEP: ${
        address?.cep_inspection_address || ""
      }`
    )
    .moveDown();

  doc.fontSize(12).font("Helvetica-Bold").text("Equipe Técnica");
  team.forEach((member) => {
    doc
      .font("Helvetica")
      .fontSize(11)
      .text(
        `${member.name_app_user} ${member.surname_app_user} - ${member.position}`
      );
  });
  doc.moveDown();

  doc
    .fontSize(12)
    .font("Helvetica-Bold")
    .text("Locais, Ambientes e Patologias");
  for (const place of places) {
    doc.fontSize(11).font("Helvetica-Bold").text(`Local: ${place.name_place}`);
    for (const room of place.rooms) {
      doc.fontSize(11).font("Helvetica").text(`  Ambiente: ${room.name_room}`);
      for (const pathology of room.pathologies) {
        doc
          .fontSize(10)
          .font("Helvetica-Oblique")
          .text(
            `    Patologia: ${
              pathology.tower_pathology || pathology.name_pathology
            }`
          );
        doc
          .fontSize(10)
          .font("Helvetica")
          .text(`      Descrição: ${pathology.description_pathology}`);
      }
    }
    doc.moveDown(0.5);
  }

  doc.end();

  return new Promise((resolve, reject) => {
    doc.on("end", () => {
      const pdfData = Buffer.concat(buffers);
      resolve(pdfData);
    });
    doc.on("error", reject);
  });
}

module.exports = { generateInspectionPDF };
