module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO app_user_inspection (id_inspection, id_app_user, id_position) VALUES
    (1, 1, 1),
    (2, 1, 2),
    (3, 2, 2);
  `);
};
