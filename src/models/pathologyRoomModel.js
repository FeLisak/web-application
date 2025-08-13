const db = require("../config/database");

class PathologyRoom {
  static async getAllPathologyRoom() {
    const result = await db.query("SELECT * FROM pathology_room");
    return result.rows;
  }

  static async getPathologyRoomById(id) {
    const result = await db.query(
      "SELECT * FROM pathology_room WHERE id_room = $1",
      [id]
    );
    return result.rows;
  }

  static async createPathologyRoom(data) {
    const result = await db.query(
      `INSERT INTO pathology_room (
        id_pathology,
        id_room
      ) VALUES ($1, $2) RETURNING *`,
      [data.id_pathology, data.id_room]
    );
    return result.rows[0];
  }

  static async updatePathologyRoom(id, data) {
    const result = await db.query(
      `UPDATE pathology_room
       SET id_pathology = $1,
           id_room = $2
       WHERE id_pathology_room = $3
       RETURNING *`,
      [data.id_pathology, data.id_room, id]
    );
    return result.rows[0];
  }

  static async deletePathologyRoomById(id) {
    const result = await db.query(
      "DELETE FROM pathology_room WHERE id_pathology = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = PathologyRoom;
