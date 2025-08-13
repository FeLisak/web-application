module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO room_inspection (id_place, id_room) VALUES
    (1, 1),
    (2, 2),
    (3, 3);
  `);
};
