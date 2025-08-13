const db = require("../config/database");

class inspectionAddress {
  static async getAllInspectionAddress() {
    const result = await db.query("SELECT * FROM inspection_address");
    return result.rows;
  }

  static async getInspectionAddressById(id) {
    const result = await db.query(
      "SELECT * FROM inspection_address WHERE id_inspection_address = $1",
      [id]
    );
    return result.rows[0];
  }

  static async createInspectionAddress(data) {
    const result = await db.query(
      "INSERT INTO inspection_address VALUES (default, $1, $2, $3, $4, $5, $6) RETURNING *",
      [
        data.cep_inspection_address,
        data.state_inspection_address,
        data.neighborhood_inspection_address,
        data.street_inspection_address,
        data.number_inspection_address,
        data.refenrece_inspection_address,
      ]
    );
    return result.rows[0];
  }

  static async updateInspectionAddress(id, data) {
    const result = await db.query(
      "UPDATE inspection_address SET cep_inspection_address = $1, state_inspection_address = $2, neighborhood_inspection_address = $3, street_inspection_address = $4, number_inspection_address = $5 WHERE id_inspection_address = $6 RETURNING *",
      [
        data.cep_inspection_address,
        data.state_inspection_address,
        data.neighborhood_inspection_address,
        data.street_inspection_address,
        data.number_inspection_address,
        id,
      ]
    );
    return result.rows[0];
  }

  static async deleteInspectionAddressById(id) {
    const result = await db.query(
      "DELETE FROM inspection_address WHERE id_inspection_address = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = inspectionAddress;
