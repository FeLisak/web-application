const db = require("../config/database");

class inspectionStatus {
  static async getAllInspectionStatus() {
    const result = await db.query(
      "SELECT * FROM inspection_status ORDER BY id_inspection_status ASC"
    );
    return result.rows;
  }

  static async getInspectionStatusById(id) {
    const result = await db.query(
      "SELECT * FROM inspection_status WHERE id_inspection_status = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createInspectionStatus(data) {
    const result = await db.query(
      "INSERT INTO inspection_status (name_inspection_status) VALUES ($1) RETURNING *",
      [data.name_inspection_status]
    );
    return result.rows[0];
  }

  static async updateInspectionStatus(id, data) {
    const result = await db.query(
      "UPDATE inspection_status SET name_inspection_status = $1 WHERE id_inspection_status = $2 RETURNING *",
      [data.name_inspection_status, id]
    );
    return result.rows[0];
  }

  static async deleteInspectionStatusById(id) {
    const result = await db.query(
      "DELETE FROM inspection_status WHERE id_inspection_status = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = inspectionStatus;
