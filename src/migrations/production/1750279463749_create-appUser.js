module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO app_user (name_app_user, surname_app_user, email_app_user, admin_app_user) VALUES
    ('Usuário', 'Administrador', 'admin@ipt.com', true);
  `);
};
