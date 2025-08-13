const fetch = require("node-fetch");

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

async function getRooms() {
  const apiRes = await fetch(`${API_BASE_URL}/api/v1/rooms`);
  if (!apiRes.ok) throw new Error("Erro ao buscar ambientes!");
  return apiRes.json();
}

async function getRoomsByPlaceId(placeId) {
  const relationsRes = await fetch(`${API_BASE_URL}/api/v1/roomsInspection`);
  if (!relationsRes.ok)
    throw new Error("Erro ao buscar relações de ambientes!");
  const relations = await relationsRes.json();

  const roomsRes = await fetch(`${API_BASE_URL}/api/v1/rooms`);
  if (!roomsRes.ok) throw new Error("Erro ao buscar ambientes!");
  const allRooms = await roomsRes.json();

  const roomIds = relations
    .filter((r) => r.id_place === Number(placeId))
    .map((r) => r.id_room);

  const filteredRooms = allRooms.filter((r) => roomIds.includes(r.id_room));

  return filteredRooms;
}

module.exports = {
  getRooms,
  getRoomsByPlaceId,
};
