const db = require("../config/database");

class Pathology {
  static async getAllPathology() {
    const result = await db.query("SELECT * FROM pathology");
    return result.rows;
  }

  static async getPathologyById(id) {
    const result = await db.query(
      "SELECT * FROM pathology WHERE id_pathology = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createPathology(data) {
    const result = await db.query(
      `INSERT INTO pathology (
        tower_pathology,
        description_pathology,
        date_pathology,
        id_app_user,
        id_manifestation
      ) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [
        data.tower_pathology,
        data.description_pathology,
        data.date_pathology,
        data.id_app_user,
        data.id_manifestation,
      ]
    );
    return result.rows[0];
  }

  static async updatePathology(id, data) {
    const result = await db.query(
      `UPDATE pathology
       SET
         tower_pathology = $1,
         description_pathology = $2,
         date_pathology = $3,
         id_app_user = $4,
         id_manifestation = $5
       WHERE id_pathology = $6
       RETURNING *`,
      [
        data.tower_pathology,
        data.description_pathology,
        data.date_pathology,
        data.id_app_user,
        data.id_manifestation,
        id,
      ]
    );
    return result.rows[0];
  }

  static async deletePathologyById(id) {
    const result = await db.query(
      "DELETE FROM pathology WHERE id_pathology = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Pathology;
