module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO pathology_room (id_pathology, id_room) VALUES
    (1, 1),
    (2, 2),
    (3, 3);
  `);
};
