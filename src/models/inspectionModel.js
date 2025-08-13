const db = require("../config/database");

class inspection {
  static async getAllInspections() {
    const result = await db.query("SELECT * FROM inspection");
    return result.rows;
  }

  static async getAllProjects() {
    const result = await db.query("SELECT * FROM project");
    return result.rows;
  }

  static async getInspectionById(id) {
    const result = await db.query(
      "SELECT * FROM inspection WHERE id_inspection = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createInspection(data) {
    const result = await db.query(
      "INSERT INTO inspection (title_inspection, name_building_inspection, start_date_inspection, conclusion_date_inspection, floor_plan_inspection, id_project, id_inspection_type, id_inspection_status, id_inspection_address) VALUES ($1, $2, $3, null, $4, $5, $6, $7, $8) RETURNING *",
      [
        data.title_inspection,
        data.name_building_inspection,
        data.start_date_inspection,
        data.floor_plan_inspection,
        data.id_project,
        data.id_inspection_type,
        data.id_inspection_status,
        data.id_inspection_address,
      ]
    );
    return result.rows[0];
  }

  static async updateInspection(id, data) {
    const result = await db.query(
      "UPDATE inspection SET title_inspection = $1, name_building_inspection = $2, start_date_inspection = $3, conclusion_date_inspection = $4, floor_plan_inspection = $5, id_inspection_type = $6, id_inspection_status = $7, id_inspection_address = $8 WHERE id_inspection = $9 RETURNING *",
      [
        data.title_inspection,
        data.name_building_inspection,
        data.start_date_inspection,
        data.conclusion_date_inspection,
        data.floor_plan_inspection,
        data.id_inspection_type,
        data.id_inspection_status,
        data.id_inspection_address,
        id,
      ]
    );
    return result.rows[0];
  }

  static async deleteInspectionById(id) {
    const result = await db.query(
      "DELETE FROM inspection WHERE id_inspection = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = inspection;
