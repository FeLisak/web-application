module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO pathology (tower_pathology, description_pathology, date_pathology, id_app_user, id_manifestation) VALUES
    ('Tomada queimada', 'Tomada apresenta marcas de queima e cheiro forte', '2025-01-11 10:20:00', 1, 1),
    ('Canalização quebrada', 'Água vazando próximo ao ralo', '2025-02-06 14:45:00', 2, 2),
    ('Trinca na viga', 'Trinca aparente em viga de sustentação', '2025-03-02 09:10:00', 3, 3);
  `);
};
