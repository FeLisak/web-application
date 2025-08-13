const RoomModel = require("../models/roomModel");

async function getRoomFormData(user, roomId, placeId) {
  let room = null;
  if (roomId) {
    room = await RoomModel.getRoomById(roomId);
  }
  return {
    user,
    room,
    placeId,
    isAdmin: user?.isAdmin === true,
  };
}

module.exports = { getRoomFormData };
