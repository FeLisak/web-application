module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO position (name_position) VALUES
    ('Coordenador'),
    ('Inspetor');
  `);
};
