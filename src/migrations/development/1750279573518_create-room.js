module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO room (name_room, observation_room) VALUES
    ('Sala de Servidores', 'Temperatura controlada'),
    ('Sala de Reuniões', 'Projetor funcional'),
    ('Banheiro', 'Sinalização de piso molhado presente');
  `);
};
