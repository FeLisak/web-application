const db = require("../config/database");

class System {
  static async getAllSystem() {
    const result = await db.query("SELECT * FROM system");
    return result.rows;
  }

  static async getSystemById(id) {
    const result = await db.query("SELECT * FROM system WHERE id_system = $1", [
      id,
    ]);
    return result.rows[0];
  }

  static async createSystem(data) {
    const result = await db.query(
      `INSERT INTO system (
        name_system
      ) VALUES ($1) RETURNING *`,
      [data.name_system]
    );
    return result.rows[0];
  }

  static async updateSystem(id, data) {
    const result = await db.query(
      `UPDATE system SET name_system = $1 WHERE id_system = $2 RETURNING *`,
      [data.name_system, id]
    );
    return result.rows[0];
  }

  static async deleteSystemById(id) {
    const result = await db.query(
      "DELETE FROM system WHERE id_system = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = System;
