module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO inspection_type (name_inspection_type) VALUES
    ('Residencial'),
    ('Comercial');
  `);
};
