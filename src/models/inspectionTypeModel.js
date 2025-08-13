const db = require("../config/database");

class inspectionType {
  static async getAllInspectionType() {
    const result = await db.query("SELECT * FROM inspection_type");
    return result.rows;
  }

  static async getInspectionTypeById(id) {
    const result = await db.query(
      "SELECT * FROM inspection_type WHERE id_inspection_type = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createInspectionType(data) {
    const result = await db.query(
      "INSERT INTO inspection_type (name_inspection_type) VALUES ($1) RETURNING *",
      [data.name_inspection_type]
    );
    return result.rows[0];
  }

  static async updateInspectionType(id, data) {
    const result = await db.query(
      "UPDATE inspection_type SET name_inspection_type = $1 WHERE id_inspection_type = $2 RETURNING *",
      [data.name_inspection_type, id]
    );
    return result.rows[0];
  }

  static async deleteInspectionTypeById(id) {
    const result = await db.query(
      "DELETE FROM inspection_type WHERE id_inspection_type = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = inspectionType;
