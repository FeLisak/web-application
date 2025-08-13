module.exports = async function (pool) {
  await pool.query(`
    INSERT INTO manifestation (name_manifestation, description_manifestation, id_system) VALUES
    ('Fissuração', 'Presença de fissuras no teto ou cobertura', 1),
    ('Fungos, algas ou manchas de umidade', 'Manchas ou presença de fungos ou algas devido à umidade no teto', 1),
    ('Destacamento de revestimentos (p. ex. pintura)', 'Revestimento solto ou descascando no teto', 1),
    ('Deformações excessivas em laje ou forro', 'Deformações perceptíveis em lajes ou forros', 1),
    ('Biodeterioração de componentes de madeira', 'Danos em componentes de madeira por agentes biológicos no teto', 1),
    ('Corrosão de armadura de aço ou de estruturas metálicas da cobertura', 'Oxidação das estruturas metálicas da cobertura', 1),
    ('Carbonatação do concreto', 'Carbonatação visível em elementos de concreto do teto', 1),
    ('Destacamento de revestimentos (pintura ou placas cerâmicas)', 'Revestimento solto ou descolado na parede', 2),
    ('Empolamento da pintura', 'Bolhas na pintura da parede', 2),
    ('Fissuração', 'Presença de fissuras na parede', 2),
    ('Carbonatação do concreto', 'Carbonatação visível em paredes de concreto', 2),
    ('Danos decorrentes de choques mecânicos e de demais sobrecargas', 'Danos causados por impactos ou cargas excessivas nas paredes', 2),
    ('Fungos, algas ou manchas de umidade', 'Manchas de umidade ou presença de fungos/algas na parede', 2),
    ('Biodeterioração de componentes de madeira', 'Degradação de partes de madeira nas paredes por agentes biológicos', 2),
    ('Eflorescência', 'Cristalização de sais na superfície das paredes', 2),
    ('Delaminação do revestimento do piso', 'Separação das camadas do revestimento do piso', 3),
    ('Destacamento do revestimento cerâmico', 'Placas cerâmicas soltas no piso', 3),
    ('Abrasão', 'Desgaste por atrito nas superfícies do piso', 3),
    ('Eflorescência em placas cerâmicas', 'Cristalização de sais em pisos cerâmicos', 3),
    ('Fissuração', 'Presença de fissuras no piso', 3),
    ('Recalque', 'Afundamento ou desnivelamento do piso', 3),
    ('Empenamento (piso de madeira, placas cerâmicas ou concreto)', 'Deformação ou arqueamento do piso', 3),
    ('Deterioração de juntas de assentamento', 'Desgaste ou falha nas juntas do piso', 3),
    ('Fungos, algas ou manchas de umidade', 'Manchas ou crescimento biológico causado por umidade no piso', 3),
    ('Corrosão de armadura de aço', 'Corrosão de elementos estruturais de aço presentes no piso', 3),
    ('Eflorescência', 'Cristalização de sais visível no piso', 3);
  `);
};
