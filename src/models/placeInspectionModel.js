const db = require("../config/database");

class PlaceInspection {
  static async getAllPlaceInspection() {
    const result = await db.query("SELECT * FROM place_inspection");
    return result.rows;
  }

  static async getPlaceInspectionById(id) {
    const result = await db.query(
      "SELECT * FROM place_inspection WHERE id_inspection = $1 ORDER BY id_place_inspection ASC",
      [id]
    );
    return result.rows;
  }

  static async getInspectionByPlace(id) {
    const result = await db.query(
      "SELECT * FROM place_inspection WHERE id_place = $1 ORDER BY id_place_inspection ASC",
      [id]
    );
    return result.rows;
  }

  static async createPlaceInspection(data) {
    const result = await db.query(
      `INSERT INTO place_inspection (
        id_inspection,
        id_place
      ) VALUES ($1, $2) RETURNING *`,
      [data.id_inspection, data.id_place]
    );
    return result.rows[0];
  }

  static async updatePlaceInspection(id, data) {
    const result = await db.query(
      `UPDATE place_inspection
       SET id_inspection = $1, id_place = $2
       WHERE id_place_inspection = $3
       RETURNING *`,
      [data.id_inspection, data.id_place, id]
    );
    return result.rows[0];
  }

  static async deletePlaceInspectionById(id) {
    const result = await db.query(
      "DELETE FROM place_inspection WHERE id_place = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = PlaceInspection;
