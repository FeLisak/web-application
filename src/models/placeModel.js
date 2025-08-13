const db = require("../config/database");

class Place {
  static async getAllPlace() {
    const result = await db.query("SELECT * FROM place");
    return result.rows;
  }

  static async getPlaceById(id) {
    const result = await db.query("SELECT * FROM place WHERE id_place = $1", [
      id,
    ]);
    return result.rows[0];
  }

  static async createPlace(data) {
    const result = await db.query(
      `INSERT INTO place (
        name_place,
        observation_place
      ) VALUES ($1, $2) RETURNING *`,
      [data.name_place, data.observation_place]
    );
    return result.rows[0];
  }

  static async updatePlace(id, data) {
    const result = await db.query(
      `UPDATE place SET name_place = $1, observation_place = $2 WHERE id_place = $3 RETURNING *`,
      [data.name_place, data.observation_place, id]
    );
    return result.rows[0];
  }

  static async deletePlaceById(id) {
    const result = await db.query(
      "DELETE FROM place WHERE id_place = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = Place;
