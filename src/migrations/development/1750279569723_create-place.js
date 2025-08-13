module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO place (name_place, observation_place) VALUES
    ('Bloco Administrativo', 'Prédio principal destinado à gestão e recepção de visitantes'),
    ('Galpão de Manutenção', 'Área com equipamentos e ferramentas — piso apresenta manchas de óleo'),
    ('Prédio de Treinamento', 'Espaço com salas de aula e auditório — iluminação requer ajustes');
  `);
};
