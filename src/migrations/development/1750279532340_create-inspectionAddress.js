module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO inspection_address (
      cep_inspection_address, state_inspection_address, neighborhood_inspection_address,
      street_inspection_address, number_inspection_address, reference_inspection_address
    ) VALUES
    ('01001000', 'SP', 'Sé', 'Praça da Sé', 1, 'Ao lado da Catedral'),
    ('20040002', 'RJ', 'Centro', 'Av. Rio Branco', 156, 'Próximo ao Theatro Municipal'),
    ('30140071', 'MG', 'Savassi', 'Rua Pernambuco', 1280, 'Esquina com Av. Getúlio Vargas');
  `);
};
