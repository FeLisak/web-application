const db = require("../config/database");

class User {
  static async getAllUser() {
    const result = await db.query("SELECT * FROM app_user");
    return result.rows;
  }

  static async getUserById(id) {
    const result = await db.query(
      "SELECT * FROM app_user WHERE id_app_user = $1",
      [id]
    );
    return result.rows[0];
  }

  static async verifyUserCredentials(email, password) {
    const result = await db.query(
      "SELECT * FROM app_user WHERE email_app_user = $1 AND password_app_user = $2",
      [email, password]
    );
    return result.rows[0];
  }

  static async getUserByEmail(data) {
    const result = await db.query(
      "SELECT * FROM app_user WHERE email_app_user = $1",
      [data.email]
    );
    return result.rows[0];
  }

  static async createUser(data) {
    const result = await db.query(
      "INSERT INTO app_user (name_app_user, surname_app_user, email_app_user, admin_app_user) VALUES ($1, $2, $3, $4) RETURNING *",
      [data.name, data.surname, data.email, data.admin]
    );
    return result.rows[0];
  }

  static async createPassword(password, id) {
    const result = await db.query(
      "UPDATE app_user SET password_app_user = $1 WHERE id_app_user = $2 RETURNING *",
      [password, id]
    );
    return result.rows[0];
  }

  static async updateUser(id, data) {
    const result = await db.query(
      "UPDATE app_user SET name_app_user = $1, surname_app_user = $2, email_app_user = $3, password_app_user = $4, admin_app_user = $5 WHERE id_app_user = $6 RETURNING *",
      [
        data.name_app_user,
        data.surname_app_user,
        data.email_app_user,
        data.password_app_user,
        data.admin_app_user,
        id,
      ]
    );
    return result.rows[0];
  }

  static async deleteUserById(id) {
    const result = await db.query(
      "DELETE FROM app_user WHERE id_app_user = $1 RETURNING *",
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = User;
