const db = require("../config/database");

class RoomInspection {
  static async getAllRoomInspection() {
    const result = await db.query("SELECT * FROM room_inspection");
    return result.rows;
  }

  static async getRoomInspectionById(id) {
    const result = await db.query(
      "SELECT * FROM room_inspection WHERE id_room = $1 ORDER BY id_room_inspection ASC",
      [id]
    );
    return result.rows;
  }

  static async getPlaceByRoom(id) {
    const result = await db.query(
      "SELECT * FROM room_inspection WHERE id_room = $1 ORDER BY id_room_inspection ASC",
      [id]
    );
    return result.rows;
  }

  static async createRoomInspection(data) {
    const result = await db.query(
      "INSERT INTO room_inspection VALUES (default, $1, $2) RETURNING *",
      [data.id_place, data.id_room]
    );
    return result.rows[0];
  }

  static async updateRoomInspection(id, data) {
    const result = await db.query(
      "UPDATE room_inspection SET id_place = $1, id_room = $2 WHERE id_room_inspection = $3 RETURNING *",
      [data.id_place, data.id_room, id]
    );
    return result.rows[0];
  }

  static async deleteRoomInspectionById(id) {
    const result = await db.query(
      "DELETE FROM room_inspection WHERE id_room = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = RoomInspection;
