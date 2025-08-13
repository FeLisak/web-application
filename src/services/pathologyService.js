const axios = require("axios");

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getPathologiesWithUser() {
  const res = await axios.get(`${API_BASE_URL}/api/v1/pathologies`);
  const pathologies = res.data;

  const pathologiesWithUser = await Promise.all(
    pathologies.map(async (pathology) => {
      let name_app_user = null;
      let surname_app_user = null;
      if (pathology.id_app_user) {
        try {
          const userRes = await axios.get(
            `${API_BASE_URL}/api/v1/users/${pathology.id_app_user}`
          );
          name_app_user = userRes.data?.name_app_user || null;
          surname_app_user = userRes.data?.surname_app_user || null;
        } catch (err) {
          name_app_user = null;
          surname_app_user = null;
        }
      }

      let name_manifestation = null;
      if (pathology.id_manifestation) {
        try {
          const manifestationRes = await axios.get(
            `${API_BASE_URL}/api/v1/manifestations/${pathology.id_manifestation}`
          );
          name_manifestation =
            manifestationRes.data?.name_manifestation || null;
        } catch (err) {
          name_manifestation = null;
        }
      }

      return {
        ...pathology,
        name_app_user,
        surname_app_user,
        name_manifestation,
      };
    })
  );

  return pathologiesWithUser;
}

async function getPathologiesByRoomId(roomId) {
  const relationsRes = await axios.get(
    `${API_BASE_URL}/api/v1/pathologiesroom`
  );
  const relations = relationsRes.data;

  const pathologiesRes = await axios.get(`${API_BASE_URL}/api/v1/pathologies`);
  const allPathologies = pathologiesRes.data;

  const pathologyIds = relations
    .filter((r) => r.id_room === Number(roomId))
    .map((r) => r.id_pathology);

  const filteredPathologies = allPathologies.filter((p) =>
    pathologyIds.includes(p.id_pathology)
  );

  return filteredPathologies;
}

async function getPathologyById(id_pathology) {
  const res = await axios.get(
    `${API_BASE_URL}/api/v1/pathologies/${id_pathology}`
  );
  return res.data;
}

async function getPlaceByRoom(roomId) {
  const res = await axios.get(
    `${API_BASE_URL}/api/v1/roomsInspection/placeId/${roomId}`
  );
  const placeId = res.data[0]?.id_place;
  return placeId;
}

module.exports = {
  getPathologiesWithUser,
  getPathologiesByRoomId,
  getPathologyById,
  getPlaceByRoom,
};
