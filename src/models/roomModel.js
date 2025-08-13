const db = require("../config/database");

class Room {
  static async getAllRoom() {
    const result = await db.query("SELECT * FROM room");
    return result.rows;
  }

  static async getRoomById(id) {
    const result = await db.query("SELECT * FROM room WHERE id_room = $1", [
      id,
    ]);
    return result.rows[0];
  }

  static async createRoom(data) {
    const result = await db.query(
      `INSERT INTO room (
        name_room,
        observation_room
      ) VALUES ($1, $2) RETURNING *`,
      [data.name_room, data.observation_room]
    );
    return result.rows[0];
  }

  static async updateRoom(id, data) {
    if (!data.name_room || !data.observation_room) {
      throw new Error("Dados incompletos para atualização");
    }
    const result = await db.query(
      "UPDATE room SET name_room = $1, observation_room = $2 WHERE id_room = $3 RETURNING *",
      [data.name_room, data.observation_room, id]
    );
    return result.rows[0];
  }

  static async deleteRoomById(id) {
    const result = await db.query(
      "DELETE FROM room WHERE id_room = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Room;
