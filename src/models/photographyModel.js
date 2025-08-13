const db = require("../config/database");

class Photography {
  static async getAllPhotography() {
    const result = await db.query("SELECT * FROM photography");
    return result.rows;
  }

  static async getPhotographyById(id) {
    const result = await db.query(
      "SELECT * FROM photography WHERE id_photography = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createPhotography(code) {
    const result = await db.query(
      `INSERT INTO photography (
        id_photography,
        code_photography
      ) VALUES (default, $1) RETURNING *`,
      [code]
    );
    return result.rows[0];
  }

  static async updatePhotography(id, code) {
    const result = await db.query(
      `UPDATE photography SET code_photography = $1 WHERE id_photography = $2 RETURNING *`,
      [code, id]
    );
    return result.rows[0];
  }

  static async deletePhotographyById(id) {
    const result = await db.query(
      "DELETE FROM photography WHERE id_photography = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Photography;
