const db = require("../config/database");

class Position {
  static async getAllPosition() {
    const result = await db.query("SELECT * FROM position");
    return result.rows;
  }

  static async getPositionById(id) {
    const result = await db.query(
      "SELECT * FROM position WHERE id_position = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createPosition(data) {
    const result = await db.query(
      `INSERT INTO position (
        name_position
      ) VALUES ($1) RETURNING *`,
      [data.name_position]
    );
    return result.rows[0];
  }

  static async updatePosition(id, data) {
    const result = await db.query(
      `UPDATE position SET name_position = $1 WHERE id_position = $2 RETURNING *`,
      [data.name_position, id]
    );
    return result.rows[0];
  }

  static async deletePositionById(id) {
    const result = await db.query(
      "DELETE FROM position WHERE id_position = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Position;
