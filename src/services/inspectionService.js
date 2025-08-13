const axios = require("axios");

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getInspectionsWithPlacesAndAddress() {
  const res = await axios.get(`${API_BASE_URL}/api/v1/inspections`);
  const inspections = res.data;

  const inspectionsWithData = await Promise.all(
    inspections.map(async (inspection) => {
      let name_inspection_type = null;
      if (inspection.id_inspection_type) {
        const typeRes = await axios.get(
          `${API_BASE_URL}/api/v1/inspectiontype/${inspection.id_inspection_type}`
        );
        name_inspection_type = typeRes.data?.name_inspection_type || null;
      }

      let cep_inspection_address = null;
      if (inspection.id_inspection_address) {
        const addressRes = await axios.get(
          `${API_BASE_URL}/api/v1/inspectionAddress/${inspection.id_inspection_address}`
        );
        cep_inspection_address =
          addressRes.data?.cep_inspection_address || null;
      }

      let name_inspection_status = null;
      if (inspection.id_inspection_status) {
        const statusRes = await axios.get(
          `${API_BASE_URL}/api/v1/inspectionstatus/${inspection.id_inspection_status}`
        );
        name_inspection_status = statusRes.data?.name_inspection_status || null;
      }

      return {
        ...inspection,
        cep_inspection_address,
        name_inspection_type,
        name_inspection_status,
      };
    })
  );

  return inspectionsWithData;
}

async function getUserInspectionIds(userId) {
  const res = await axios.get(
    `${API_BASE_URL}/api/v1/userinspections/${userId}`
  );
  return res.data.map((rel) => rel.id_inspection);
}

async function getInspectionByPlace(placeId) {
  const res = await axios.get(
    `${API_BASE_URL}/api/v1/placesInspection/inspectionId/${placeId}`
  );
  const inspectionId = res.data[0]?.id_inspection;
  return inspectionId;
}

module.exports = {
  getInspectionsWithPlacesAndAddress,
  getUserInspectionIds,
  getInspectionByPlace,
};
