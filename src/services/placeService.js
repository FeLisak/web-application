const fetch = require("node-fetch");

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getPlaces() {
  const apiRes = await fetch(`${API_BASE_URL}/api/v1/places`);
  if (!apiRes.ok) throw new Error("Erro ao buscar edifícios!");
  return apiRes.json();
}

async function getPlaceIdByInspectionId(inspectionId) {
  const apiRes = await fetch(
    `${API_BASE_URL}/api/v1/placesInspection?inspection_id=${inspectionId}`
  );
  if (!apiRes.ok) throw new Error("Erro ao buscar place_id para a inspeção!");
  return apiRes.json();
}

async function getPlaceByInspectionId(inspectionId) {
  const placeIdRes = await getPlaceIdByInspectionId(inspectionId);
  const placeId =
    placeIdRes.id_place ||
    (Array.isArray(placeIdRes) && placeIdRes[0]?.id_place);
  if (!placeId) throw new Error("id_place não encontrado para a inspeção!");

  const apiRes = await fetch(`${API_BASE_URL}/api/v1/places/${placeId}`);
  if (!apiRes.ok) throw new Error("Erro ao buscar informações do edifício!");
  return apiRes.json();
}

async function getPlacesByInspectionId(inspectionId) {
  const relationsRes = await fetch(
    `${API_BASE_URL}/api/v1/placesInspection/${inspectionId}`
  );
  if (!relationsRes.ok)
    throw new Error("Erro ao buscar edifícios da inspeção!");
  const relations = await relationsRes.json();

  const placesRes = await fetch(`${API_BASE_URL}/api/v1/places`);
  if (!placesRes.ok) throw new Error("Erro ao buscar edifícios!");
  const allPlaces = await placesRes.json();

  const placeIds = relations.map((r) => r.id_place);
  const filteredPlaces = allPlaces.filter((p) => placeIds.includes(p.id_place));

  return filteredPlaces;
}

module.exports = {
  getPlaces,
  getPlaceIdByInspectionId,
  getPlaceByInspectionId,
  getPlacesByInspectionId,
};
