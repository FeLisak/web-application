const db = require("../config/database");

class Manifestation {
  static async getAllManifestation() {
    const result = await db.query("SELECT * FROM manifestation");
    return result.rows;
  }

  static async getManifestationBySystemId(id) {
    const result = await db.query(
      "SELECT * FROM manifestation WHERE id_system = $1",
      [id]
    );
    return result.rows;
  }

  static async getManifestationById(id) {
    const result = await db.query(
      "SELECT * FROM manifestation WHERE id_manifestation = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createManifestation(data) {
    const result = await db.query(
      `INSERT INTO manifestation (id_manifestation,
        name_manifestation,
        description_manifestation,
        id_system
      ) VALUES (default, $1, $2, $3) RETURNING *`,
      [data.name_manifestation, data.description_manifestation, data.id_system]
    );
    return result.rows[0];
  }

  static async updateManifestation(id, data) {
    const result = await db.query(
      `UPDATE manifestation
       SET
         name_manifestation = $1,
         description_manifestation = $2,
         id_system = $3
       WHERE id_manifestation = $4
       RETURNING *`,
      [
        data.name_manifestation,
        data.description_manifestation,
        data.id_system,
        id,
      ]
    );
    return result.rows[0];
  }

  static async deleteManifestationById(id) {
    const result = await db.query(
      "DELETE FROM manifestation WHERE id_manifestation = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Manifestation;
