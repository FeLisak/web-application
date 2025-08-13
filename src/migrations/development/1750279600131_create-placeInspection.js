module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO place_inspection (id_inspection, id_place) VALUES
    (1, 1),
    (2, 2),
    (3, 3);
  `);
};
