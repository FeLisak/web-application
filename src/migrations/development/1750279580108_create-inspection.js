module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO inspection (
      title_inspection, name_building_inspection, start_date_inspection, conclusion_date_inspection,
      id_inspection_type, id_inspection_status, id_inspection_address
    ) VALUES
    ('Inspeção Mensal - Janeiro', 'Prédio Central', '2025-01-10 08:00:00', '2025-01-12 17:30:00', 1, 3, 1),
    ('Inspeção Emergencial - Vazamento', 'Filial Zona Sul', '2025-02-05 14:15:00', '2025-02-07 11:45:00', 2, 2, 2),
    ('Reavaliação - Estrutura', 'Galpão Logístico', '2025-03-01 09:00:00', '2025-03-03 16:00:00', 1, 1, 3);
  `);
};
