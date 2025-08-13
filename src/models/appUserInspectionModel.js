const db = require("../config/database");

class appUserInspection {
  static async getAllAppUserInspections() {
    const result = await db.query("SELECT * FROM app_user_inspection");
    return result.rows;
  }

  static async getAppUserInspectionById(id) {
    const result = await db.query(
      "SELECT * FROM app_user_inspection WHERE id_app_user = $1",
      [id]
    );
    return result.rows;
  }

  static async createAppUserInspection(data) {
    const result = await db.query(
      "INSERT INTO app_user_inspection (id_inspection, id_app_user, id_position) VALUES ($1, $2, $3) RETURNING *",
      [data.id_inspection, data.id_app_user, data.id_position]
    );
    return result.rows[0];
  }

  static async updateAppUserInspection(id, data) {
    const result = await db.query(
      "UPDATE app_user_inspection SET id_inspection = $1, id_app_user = $2, id_position = $3 WHERE id_app_user_inspection = $4 RETURNING *",
      [data.id_inspection, data.id_app_user, data.id_position, id]
    );
    return result.rows[0];
  }

  static async deleteAppUserInspectionById(id) {
    const result = await db.query(
      "DELETE FROM app_user_inspection WHERE id_app_user_inspection = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = appUserInspection;
