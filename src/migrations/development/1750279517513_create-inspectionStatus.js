module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO inspection_status (name_inspection_status) VALUES
    ('A Fazer'),
    ('Fazendo'),
    ('Concluído');
  `);
};
