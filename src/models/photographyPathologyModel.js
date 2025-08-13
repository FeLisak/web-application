const db = require("../config/database");

class PhotographyPathology {
  static async getAllPhotographyPathology() {
    const result = await db.query("SELECT * FROM photography_pathology");
    return result.rows;
  }

  static async getPhotographyPathologyById(id) {
    const result = await db.query(
      "SELECT * FROM photography_pathology WHERE id_pathology = $1",
      [id]
    );
    return result.rows;
  }

  static async createPhotographyPathology(data) {
    const result = await db.query(
      `INSERT INTO photography_pathology (
        id_pathology,
        id_photography
      ) VALUES ($1, $2) RETURNING *`,
      [data.id_pathology, data.id_photography]
    );
    return result.rows[0];
  }

  static async updatePhotographyPathology(id, data) {
    const result = await db.query(
      `UPDATE photography_pathology
       SET id_pathology = $1,
           id_photography = $2
       WHERE id_photography_pathology = $3
       RETURNING *`,
      [data.id_pathology, data.id_photography, id]
    );
    return result.rows[0];
  }

  static async deletePhotographyPathologyById(id) {
    const result = await db.query(
      "DELETE FROM photography_pathology WHERE id_photography_pathology = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = PhotographyPathology;
