module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO system (name_system) VALUES
    ('Teto/Cobertura'),
    ('Parede'),
    ('Piso');
  `);
};
