<img src="../assets/logointeli.png">

# WAD - Web Application Document - Módulo 2 - Inteli
## Nome do projeto

<div align="center">

**Prefix** - A tecnologia que seu prédio procurava.

</div>
<div style="display: flex; gap: 16px; justify-content: center;">
  <img src="../assets/prefixPreto.png" alt="Imagem 1" width="300"/>
  <img src="..\assets/prefixbranco.png" alt="Imagem 2" width="300"/>
</div>

## Nome do Grupo
<div align="center">

**!404**

</div>
<div style="display: flex; gap: 16px; justify-content: center;">
  <img src="../assets/!404.png" alt="Imagem 1" width="200"/>
</div>

### Nomes dos integrantes do grupo

- <a href="https://www.linkedin.com/in/alicedevens/">Alice Devens Carvalho</a>
- <a href="https://www.linkedin.com/in/felipelisak/">Felipe Karpovas Lisak</a>
- <a href="https://www.linkedin.com/in/gabriel-brand-goldsztajn-a5b12535a?trk=contact-info">Gabriel Brand Goldsztajn</a>
- <a href="https://www.linkedin.com/in/henrique-da-r%C3%B3s/">Henrique de Lima da Rós</a>
- <a href="https://www.linkedin.com/in/joseph-mansur-723728346">Joseph Mansur</a>
- <a href="https://www.linkedin.com/in/lorenzo-ferrari-aggio/">Lorenzo Ferrari Aggio</a>
- <a href="https://www.linkedin.com/in/lu%C3%ADsa-mangini/">Luisa Mangini</a>

## Sumário

[1. Introdução](#c1)

[2. Visão Geral da Aplicação Web](#c2)

[3. Projeto Técnico da Aplicação Web](#c3)

[4. Desenvolvimento da Aplicação Web](#c4)

[5. Testes da Aplicação Web](#c5)

[6. Estudo de Mercado e Plano de Marketing](#c6)

[7. Conclusões e trabalhos futuros](#c7)

[8. Referências](c#8)
<br>

# <a name="c1"></a>1. Introdução

&emsp; Este Web Application Document (WAD) tem como foco registrar de maneira completa o processo de desenvolvimento de uma aplicação web que tem como objetivo apoiar e otimizar o processo de inspeções prediais feita por especialistas. O projeto surge da necessidade de tornar mais eficiente, padronizado e seguro o registro das informações coletadas durante essas inspeções, as quais são essenciais para a manutenção preventiva e corretiva de edificações.<br><br>&emsp; A iniciativa é resultado de uma parceria com o Instituto de Pesquisas Tecnológicas do Estado de São Paulo (IPT), uma instituição de referência nacional em soluções tecnológicas para diversos setores, incluindo a construção civil. O IPT, com sua ampla experiência em consultorias técnicas e monitoramento de edificações, identificou a oportunidade de aliar tecnologia e conhecimento técnico para aprimorar a forma como os dados de uma inspeção são coletados, organizados e reportados. Uma vez que o procedimento atual é feito com base em anotações físicas e fotos com o celular do inspetor, gerando desorganização e possibilidade de perda de informações.<br><br>&emsp; O principal objetivo da aplicação web é permitir o registro estruturado de informações e imagens das inspeções, a fim de gerar relatórios técnicos completos e confiáveis. A plataforma foi pensada para ser acessível via dispositivos móveis e desktops, adaptando-se à rotina dos profissionais da área e proporcionando maior mobilidade, agilidade e precisão no acompanhamento das condições das edificações.<br><br>&emsp; Este documento visa fornecer uma visão clara e objetiva do escopo, das funcionalidades e das diretrizes técnicas da aplicação, servindo como guia para desenvolvedores, colaboradores e demais partes interessadas no projeto.

# <a name="c2"></a>2. Visão Geral da Aplicação Web

## 2.1. Escopo do Projeto

### 2.1.1. Modelo de 5 Forças de Porter

&emsp; A Análise das 5 Forças de Porter é um framework utilizado para compreender a competitividade de uma marca no mercado diante de agentes externos: a ameaça de novos entrantes, o poder de barganha dos fornecedores, o poder de barganha dos clientes, a ameaça de produtos substitutos e a rivalidade com os concorrentes.([[1]](#ref1))<br><br>&emsp; Sob essa ótica, a figura 1 apresenta a análise realizada pelo grupo de maneira personalizada, com o objetivo de identificar possíveis adversidades no mercado, demonstrando preparo e atenção ao compreender as necessidades do parceiro.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 1 - Analise das 5 forças de Porter</strong></small><br>
    <img src="../assets/wad/secondSession/porterAnalysis.png"/><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; A aplicação do modelo das 5 Forças de Porter ao Instituto de Pesquisas Tecnológicas (IPT) destaca sua posição estratégica no setor de pesquisa e desenvolvimento no Brasil. A ameaça de novos entrantes é baixa, pois o domínio de grandes instituições como INMETRO, Embrapa e SENAI CIMATEC, aliado à necessidade de infraestrutura especializada e alta capacitação profissional, cria barreiras significativas. Além disso, a dificuldade em conquistar contratos e o baixo investimento nacional em pesquisa, cerca de 1% do PIB, reforçam a consolidação do setor.([[2]](#ref2))<br><br>&emsp; O poder de barganha dos fornecedores é moderado, devido a dependência de insumos tecnológicos especializados e a oferta limitada elevam o poder dos fornecedores, enquanto processos licitatórios limitam a flexibilidade do IPT. Em resposta, o instituto investe em infraestrutura própria e adota estratégias de desenvolvimento tecnológico cooperativo.([[3]](#ref3))<br><br>&emsp; Já o poder de barganha dos clientes varia de moderado a alto, tendo em vista o portifólio diversificado que inclui órgãos públicos e grandes empresas, muitos clientes possuem influência para negociar condições mais vantajosas. Além disso, a existência de alternativas no mercado e a necessidade de projetos personalizados também aumentam a pressão sobre o IPT.<br><br>&emsp; A ameaça de produtos ou serviços substitutos é moderada, uma vez que universidades, centros privados e startups oferecem serviços concorrentes, enquanto tecnologias como inteligência artificial vêm substituindo ensaios físicos tradicionais. Apesar disso, o IPT mantém um diferencial de qualidade e garantia em seus serviços.<br><br>&emsp; A rivalidade entre concorrentes é de moderada a alta, com instituições como INMETRO, SENAI CIMATEC e Embrapii disputando recursos e contratos. A redução de verbas públicas intensifica essa competição, exigindo do IPT uma postura de inovação constante, por meio de programas como o IPT Open.([[4]](#ref4)) Sua tradição centenária e reputação sólida permanecem como ativos estratégicos, embora a necessidade por soluções práticas e de alto valor agregado imponham novos desafios.

### 2.1.2. Análise SWOT da Instituição Parceira

&emsp; A Matriz SWOT é uma ferramenta que proporciona uma análise detalhada das atividades de uma empresa ou projeto, que visa avaliar sua posição no mercado. Essa matriz, torna possível a identificação das Forças e Fraquezas (fatores internos) e Oportunidades e Ameaças (externos) que influenciam o desempenho do elemento analisado.<br><br>&emsp; Na Figura a seguir, está presente a matriz SWOT do IPT, dando ênfase para os fatores internos e externos da organização.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 2 - Analise SWOT</strong></small><br>
    <img src="../assets/wad/secondSession/swotAnalysis.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<br>**Forças (Strengths)**

- Infraestrutura de ponta: Possui laboratórios altamente especializados e equipamentos de última geração.
- Corpo técnico qualificado: Engenheiros, pesquisadores e especialistas com vasta experiência e conhecimento técnico.

**Fraquezas (Weaknesses)**

- Burocracia e lentidão administrativa: Como instituição pública, pode enfrentar entraves administrativos que dificultam agilidade em projetos.
- Dependência de recursos públicos: Sofre com a oscilação de investimentos estatais, o que pode comprometer sua capacidade operacional.

**Oportunidades (Opportunities)**

- Parcerias com startups e empresas privadas: Expansão do relacionamento com o setor produtivo para projetos de inovação aberta.
- Projetos estratégicos com governos: Participação em políticas públicas e programas de desenvolvimento tecnológico.

**Ameaças (Threats)**

- Concorrência com institutos privados e internacionais: Pode perder espaço para instituições mais ágeis ou com maior capacidade de investimento.
- Fuga de talentos: Dificuldade de reter profissionais altamente qualificados diante de ofertas mais atrativas no setor privado.

&emsp; Com base nesta análise SWOT do IPT, destacamos que a instituição pode utilizar sua infraestrutura e seu poder técnico (pontos fortes do IPT) como meio para estabelecer parcerias com empresas privadas, além de se envolver em projetos de inovação aberta.<br><br>&emsp; Essas ações podem impulsionar a capacidade do IPT de atuar de forma mais ágil e inovadora, minimizando as limitações impostas pela burocracia administrativa, características típicas de uma instituição pública. Ao expandir essas parcerias, o IPT poderia mitigar os impactos da dependência de recursos públicos, além de melhorar sua posição competitiva no cenário tecnológico nacional e internacional.<br><br>&emsp; Por outro lado, a volatilidade de recursos estatais e a dependência de investimentos públicos ainda representam fraquezas significativas, que podem comprometer sua capacidade de avançar de forma consistente.<br><br>&emsp; A busca por novos projetos estratégicos com governos e sua participação em políticas públicas e programas de desenvolvimento tecnológico são oportunidades para diversificar fontes de financiamento e ampliar sua relevância no setor.<br><br>&emsp; Entretanto, o IPT enfrenta ameaças externas, como a crescente concorrência com institutos privados e internacionais, que possuem maior agilidade e capacidade de investimento. Além disso, a dificuldade em reter talentos altamente qualificados, dada a atração do setor privado, pode ser um obstáculo para manter sua competitividade e inovação.<br><br>&emsp; Desta maneira, ao focar na ampliação de parcerias e estratégias de inovação, o IPT pode transformar suas fraquezas em oportunidades, enquanto enfrenta de forma mais eficaz as ameaças que surgem em seu ambiente competitivo.

### 2.1.3. Solução

**1. Problema a ser resolvido**

&emsp; Os problemas das inspeções prediais se devem à diversidade e complexidade dos prédios. Cada prédio tem suas especificidades, como tamanho e idade, o que atrapalha na padronização dos relatórios de inspeção. Além disso, a coleta de dados feita em papel acaba sendo desorganizada e cansativa.

**2. Dados disponíveis**

&emsp; Os dados que serão disponibilizados são de casos reais feitos pelo IPT, como relatórios com texto e imagens. Esses dados servirão de suporte para o desenvolvimento da aplicação web, mas não serão compartilhados, visto que contêm informações confidenciais.

**3. Solução proposta**

&emsp; A solução proposta é criar uma aplicação web que possa ser usada tanto no celular quanto no computador. O sistema contará com um banco de dados para armazenar e organizar os dados coletados durante as inspeções. Além disso, a aplicação vai padronizar os relatórios e auxiliar na coleta de dados durante as inspeções, reduzindo o tempo gasto com organização das informações.

**4. Forma de utilização da solução**

&emsp; O sistema será utilizado para realizar inspeções prediais. A administradora do projeto poderá acessar o sistema pelo computador, com a opção de criar equipes de inspeção e editar os relatórios. Já o inspetor poderá acessar a aplicação web pelo celular, com a possibilidade de anotar e tirar fotos durante a inspeção no local, tornando o processo mais eficiente.

**5. Benefícios esperados**

&emsp; Entre os benefícios esperados está a redução do tempo gasto pelos inspetores na organização das evidências coletadas durante as inspeções prediais. Um problema relatado pelo cliente foi a dificuldade de associar corretamente as fotos aos respectivos relatórios. Nosso sistema visa reunir todas as informações em um só lugar, tornando o processo mais produtivo e confiável.

**6. Critério de sucesso e como será avaliado**

&emsp; O sucesso do nosso produto será validado pela satisfação do cliente e pela funcionalidade do sistema. A validação poderá ser feita com feedback de engenheiros, administradores e inspetores durante testes reais. Além disso, será necessário garantir que o sistema funcione corretamente, que consiga gerar documentos técnicos e que os dados possam ser exportados.

### 2.1.4. Value Proposition Canvas

&emsp; Ao utilizar o framework visual Canva de Proposta de Valor, são explorados os valores do produto e se garante que eles atendam e estejam alinhados com as necessidades do cliente. Isso porque, o cliente é destrinchado pelas tarefas que realiza, pelas suas dores e pelos seus ganhos atuais, fazendo com que a visão sobre ele seja mais completa, e assim, o produto esteja realmente solucionando a dificuldade que aquele usuário possui. Entendendo a necessidade de se possuir uma proposta de valor que faça sentido para o IPT, utilizamos desse framework, como mostrado a seguir:

<div align="center">
    <small><strong style="font-size: 12px;">Figura 3 - Proposta de Valor</strong></small><br>
        <img src="../assets/wad/secondSession/valuesPropositionCanvas.jpg"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; O IPT realiza inspeções prediais com dados e fotos, para que, posteriormente, sejam feitos relatórios técnicos para seus clientes. Após o preenchimento do Canva de Proposta de Valor, ficou claro que para ajudar no processo complexo e cansativo de fazer os relatórios, mas ainda garantir a qualidade e acurácia seria necessário torná-lo mais padronizado e otimizado.<br><br>&emsp; Sendo assim, o nosso sistema busca ajudar os engenheiros e analistas padronizando os relatórios prediais. Assim os profissionais podem fazer os diagnósticos de forma mais organizada e otimizado.<br><br>&emsp; Em resumo, a proposta de valor apresenta uma solução que atende as necessidades do nosso cliente para as inspeções prediais. É possivel observar que os critérios do produto que são Criadores de ganhos, Produtos e Serviços e Analgésicos garantem com que o produto atenda as necessidades do cliente. Além disso, com os critérios do cliente que são Tarefas, Dores e Ganhos garantimos que o sistema trate dos desafios de fazer os relatórios. Tudo isso torna o Canvas de Proposta de Valor essencial para que o desenvolvimento da solução esteja de acordo com as expectativas do IPT.

### 2.1.5. Matriz de Riscos do Projeto

&emsp; A matriz de riscos é um instrumento fundamental para a identificação, avaliação e priorização de possíveis ameaças e oportunidades que possam impactar o desenvolvimento do projeto.([[6]](#ref6)) No contexto da criação da aplicação web para inspeção predial, sua utilização se mostra essencial para antecipar eventuais problemas, potencializar aspectos positivos e planejar ações eficazes de mitigação e aproveitamento.<br><br>&emsp; Considerando que os riscos e as oportunidades podem evoluir ao longo do tempo, a matriz será revisada periodicamente para refletir eventuais mudanças nas circunstâncias do projeto. Novos riscos podem surgir, novas oportunidades podem ser identificadas, e alterações na probabilidade ou impacto dos fatores já mapeados poderão exigir ajustes nas estratégias definidas.<br><br>&emsp; Ao estruturar a análise de forma contínua e sistemática, a equipe poderá agir de maneira preventiva e estratégica, minimizando atrasos, falhas técnicas, dificuldades de usabilidade e, ao mesmo tempo, potencializando ganhos que favoreçam o sucesso do projeto. Dessa forma, a matriz de riscos e oportunidades será um apoio essencial para orientar a tomada de decisões, a definição de prioridades e o alinhamento entre todos os envolvidos.<br><br>&emsp; A partir da análise realizada, foram identificadas e classificadas as principais ameaças e oportunidades do projeto, de acordo com suas probabilidades de ocorrência e impactos potenciais.<br><br>&emsp; Abaixo, há uma representação gráfica dos principais riscos e oportunidades do projeto, classificados conforme sua probabilidade de ocorrência e potencial impacto.

<div align="center">
<small><strong style="font-size: 12px;">Figura 4 – Matriz de Riscos e Oportunidades</strong></small><br>
    <img src= "../assets/wad/secondSession/updatedRisksMatrix.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Traçamos um plano para minimizar cada risco:

- Mudanças nos requisitos do parceiro ➝ poderia ser resolvido com um plano detalhado utilizando por exemplo as metas SMART, além de fazer perguntas de validação a cada encontro com o parceiro (de duas em duas semanas)Add commentMore actions
- Quebrar o código do backend ➝ utilizar diferentes branchs para cada implementação de código e sempre revisar essas tasks
- Atraso no desenvolvimento ➝ quebrar tarefas grandes em pequenas
- Falhas de segurança de dados ➝ fazer testes de segurança
- Dificuldade na integração futura com front-end ou dispositivos móveis ➝ fazer a prototipagem antes e fazer o model e controller com base nisso
- Interface pouco intuitiva ➝ realizar testes de usabilidade
- Atingir o limite de espaço da nuvem ➝ fazer limpeza de dados que não sejam relevantes peridiocamente
- Wireframe não estar como o esperado ➝ permitir ajustes ágeis através de componentes reutilizáveis
- A conexão com o banco de dados falhar ➝ realizar testes automatizados<br><br>Desta forma, a Matriz de Riscos ajudou a identificar e priorizar possíveis ameaças ao projeto, permitindo a definição de estratégias para preveni-las ou mitigá-las ao longo de seu desenvolvimento. Essa abordagem aumenta a segurança nas decisões e contribui para o cumprimento dos objetivos com maior controle e previsibilidade.

## 2.2. Personas

&emsp; As personas servem para representar nosso cliente ou público alvo. Com ela podemos representar o nosso cliente e entender mais sobre suas necessidades, comportamentos e objetivos; isso acaba ajudando no desenvolvimento de produtos e serviços.<br><br>&emsp; Criamos três personas pensando nas três pessoas que usariam nosso produto, um inspetor um coordenador e um desenvolvedor conforme a figura a baixo:

<div align="center">
    <small><strong style="font-size: 12px;">Figura 5 - Persona 1</strong></small><br>
        <img src="../assets/wad/secondSession/firstPersona.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 6 - Persona 2</strong></small><br>
        <img src="../assets/wad/secondSession/secondPersona.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 7 - Persona 3</strong></small><br>
        <img src="../assets/wad/secondSession/thirdPersona.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; A definição das personas permitiu compreender de forma mais profunda os perfis de usuários que interagirão com o sistema, suas motivações, necessidades e desafios. Essa compreensão será essencial para orientar decisões de design, priorizar funcionalidades e garantir que a experiência oferecida esteja alinhada com as expectativas do público-alvo. Com base nessas personas, o projeto seguirá com uma abordagem centrada no usuário, promovendo soluções mais eficazes e relevantes para cada tipo de interação prevista.

## 2.3. User Stories

&emsp; As User Stories são representações curtas e objetivas que expressam uma demanda ou expectativa de um usuário em relação ao sistema. Na metodologia ágil, uma User Story eficaz identifica quem é o usuário, qual ação ele pretende realizar e qual a motivação por trás dessa ação. Essa abordagem contribui para direcionar o desenvolvimento com base nas reais necessidades dos usuários.([[5]](#ref5))

&emsp; Para garantir a qualidade das User Stories, foi adotado o modelo INVEST, desenvolvido por Mike Cohn, o qual define seis critérios fundamentais que uma boa história deve cumprir:

- I (Independente): Pode ser implementada de forma independente, sem a necessidade de outras User Stories para sua realização.

- N (Negociável): Não representa um acordo rígido, portanto, pode ser ajustada conforme o projeto evolui.

- V (Valiosa): Precisa oferecer algum benefício ou valor perceptível ao usuário ou cliente.

- E (Estimável): Deve possuir um escopo bem definido, permitindo estimar com precisão o esforço necessário para sua implementação.

- S (Small): Deve ser suficientemente enxuta para que possa ser desenvolvida em um curto período de tempo.

- T (Testável): Deve permitir a verificação clara de que foi implementada conforme o esperado.

&emsp; As User Stories a seguir, listadas em ordem de prioridade, representam funcionalidades essenciais do projeto, com foco em atender às necessidades dos usuários, garantindo facilidade de uso, eficiência nas operações e suporte à tomada de decisões. Cada história foi elaborada para gerar valor direto ao usuário e facilitar a implementação de soluções práticas no ambiente do IPT.<br><br>&emsp; As User Stories abaixo representam as que foram consideradas cruciais para a realização do projeto.

<small><strong style="font-size: 12px;">Quadro 1 - User Story 01</strong></small><br>

| Identificação        | US01                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Persona              | Juliana                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| User Story           | Como administrador, eu quero poder cadastrar, editar e deletar a conta dos meus inspetores, para que eu possa gerenciar o acesso dos inspetores.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Critério de aceite 1 | A função de cadastrar usuário deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critério de aceite 2 | A função de editar informações de um usuário específico deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critério de aceite 3 | A função de deletar usuários deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Critérios INVEST     | - Independente: esta User Story pode ser desenvolvida independentemente de outras funcionalidades do sistema, desde que o sistema de autenticação já exista.<br>- Negociável: os detalhes de como cada função (cadastrar, editar, deletar) será implementada podem ser discutidos com o time.<br>- Valorosa: oferece valor claro ao permitir ao administrador controlar o acesso de usuários, essencial para segurança e gerenciamento.<br>- Estimável: cada funcionalidade é objetiva e mensurável, sendo possível estimar o esforço de desenvolvimento.<br>- Pequena: Está em um bom tamanho para uma User Story, pois apresenta três funções que são interligadas.<br>- Testável: é possível testar se cada função está funcionando corretamente com casos positivos e negativos. |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>

<small><strong style="font-size: 12px;">Quadro 2 - User Story 02</strong></small><br>

| Identificação        | US02                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | João                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| User Story           | Como engenheiro, eu quero poder fazer upload de fotos e escrever descrições, para documentar a avaliação realizada.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 1 | A função de fazer upload de fotos deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Critério de aceite 2 | A função de adicionar uma descrição para a inspeção deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Critérios INVEST     | - Independente: Esta US pode ser desenvolvida independentemente de outras funcionalidades do sistema, desde que o sistema de autenticação já exista.<br>- Negociável: Os detalhes de como cada função (fazer upload de fotos, salvar descrições) será implementada podem ser discutidos com o time.<br>- Valorosa: oferece valor claro ao permitir que os usuários possam fazer seus registros, essencial para organização e padronização.<br>- Estimável: cada funcionalidade é objetiva e mensurável, sendo possível estimar o esforço de desenvolvimento.<br>- Pequena: Apresenta apenas uma duas funções do projeto, desta maneira, se torna uma US pequena. |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>

<small><strong style="font-size: 12px;">Quadro 3 - User Story 03</strong></small><br>

| Identificação        | US03                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Persona              | João                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| User Story           | Como engenheiro, eu quero poder acessar e baixar os registros dos inspetores, para transformar em um relatório.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Critério de aceite 1 | A função de acessar os registros de inspeção deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Critério de aceite 2 | A função de baixar um arquivo com os registros salvos deve estar funcionando.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Critérios INVEST     | - Independente: É uma US que não depende das outras, desde que esteja com registros no Banco de Dados da aplicação.<br>- Negociável: Os detalhes como extensão de arquivo são negociáveis para que o engenheiro possa fazer o download do relatório.<br>- Valorosa: Oferece valor claro ao permitir que o usuário gerencie os relatórios, essencial para a organização e padronização.<br>- Estimável: As funcionalidades são objetivas e mensuráveis, desta maneira é possível considerar o esforço necessário para tais realizações.<br>- Pequena: Por se tratarem de duas funções que se conectam, quando se diz respeito aos dados que utilizam, se torna uma US pequena.<br>- Testável: é possível testar se cada função está funcionando corretamente com casos positivos e negativos. |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>

</div>

&emsp; Essas User Stories são fundamentais para o sucesso do projeto, pois garantem que o sistema atenda às necessidades reais dos usuários de maneira prática e eficiente. Com foco na simplicidade e agilidade, cada funcionalidade foi pensada para otimizar o uso dos espaços e aumentar a produtividade nas empresas.

# <a name="c3"></a>3. Projeto da Aplicação Web

## 3.1. Arquitetura

Para estruturar a arquitetura da aplicação web desenvolvida em nosso projeto, adotamos o padrão arquitetural MVC. Esse padrão é amplamente utilizado no desenvolvimento de software por sua capacidade de organizar o código de forma modular e separada por responsabilidades, o que torna o sistema mais claro, escalável e fácil de manter. O MVC divide a aplicação em três componentes principais, cada um com uma função bem definida

<div align="center">
    <small><strong style="font-size: 12px;">Figura 8 - Arquitetura do modelo MVC</strong></small><br>
        <img src="../assets/wad/thirdSection/mvcDiagram.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

Model: O Model representa a lógica de negócios e os dados da aplicação. Ele é responsável por lidar com as informações do sistema, incluindo o acesso, armazenamento, validação e manipulação dos dados. É nessa camada que são definidos os atributos e comportamentos das entidades da aplicação, bem como a comunicação com o banco de dados. Por exemplo, em uma aplicação de cadastro de usuários, o Model seria responsável por definir os campos como nome, preço e descrição do usuário, além de realizar operações como salvar, atualizar ou excluir registros.

View: A View é responsável pela apresentação dos dados ao usuário. É a interface gráfica ou a estrutura visual que o usuário vê e interage. Essa camada recebe os dados do Controller e os exibe de forma compreensível e interativa. A View não contém lógica de negócio, pois sua função é apenas mostrar a informação e permitir a interação do usuário com a aplicação. Usando o exemplo do cadastro de usuário, a View seria a página web que exibe o formulário para inserir um novo usuário ou a tabela que lista todos os usuários já cadastrados.

Controller: O Controller atua como o intermediário entre o Model e a View. Ele é responsável por receber as ações do usuário (como cliques ou envios de formulários), processá-las, e decidir qual Model acessar e qual View exibir como resposta. Ele interpreta as requisições do usuário, interage com os dados através do Model e atualiza a interface (View) de acordo com o resultado. No caso do cadastro de usuário, o Controller seria o responsável por receber os dados enviados pelo formulário da View, validá-los, mandar o Model salvá-los no banco de dados, e então redirecionar o usuário para uma página de confirmação ou de listagem.

Por fim, o uso do padrão MVC em nossa aplicação permite uma separação clara das responsabilidades, melhora a organização do código e facilita tanto o desenvolvimento colaborativo quanto a manutenção futura do sistema.

## 3.2. Wireframes

&emsp; Os wireframes são representações visuais simplificadas de uma interface. Este planeja o layout, estrutura e os elementos principais antes do desenvolvimento ou do design detalhado. Eles funcionam como um esboço do que será a interface final.<br><br>&emsp; Para o nosso projeto, desenvolvemos wireframes de baixa e média fidelidade, que são definidos da seguinte maneira:

- Wireframes de baixa fidelidade: São wireframes feitos de maneira simplificada e abstrata, focados na estrutura e organização do conteúdo, sem detalhes visuais. Eles geralmente utilizam formas geométricas básicas, como retângulos e linhas, e texto genérico, como "Lorem Ipsum". O objetivo desse tipo de wireframe é testar a disposição e a navegação do conteúdo.

- Wireframes de média fidelidade: São wireframes que oferecem um nível intermediário de detalhes (maior em relação ao de baixa fidelidade), aproximando-se mais da aparência final da interface, mesmo não possuindo um design completo. Esse tipo de wireframe é usado para validar fluxos de usuário e a experiência de navegação com maior precisão, mas sem os detalhes de cores ou imagens.

&emsp; Assim, seguir essa abordagem permitiu evitar o uso excessivo de recursos antes de obter uma validação da empresa, garantindo decisões mais seguras e alinhadas às expectativas.<br><br>&emsp; Segue abaixo o nosso wireframe de baixa fidelidade.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 9 - WireFrame de baixa fidelidade</strong></small><br>
        <img src="../assets/wad/thirdSection/wireFrame_firstVersion.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Após entrarmos em consenso a respeito dos wireframes de baixa fidelidade, começamos o processo de desenvolver os de média fidelidade, que se mostram a seguir, com suas respectivas descrições:

<div align="center">
    <small><strong style="font-size: 12px;">Figura 10 - Tela de login</strong></small><br>
        <img src="../assets/wad/thirdSection/emailVerification.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de login: Essa é a tela inicial de acesso. Nela, há o logotipo do IPT centralizado na parte superior, um campo de entrada para o e-mail e um botão com o texto "entrar". Essa tela serve como o ponto de partida para o login do usuário, solicitando apenas o e-mail inicialmente.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 11 - Tela de login e senha</strong></small><br>
        <img src="../assets/wad/thirdSection/logIn.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de login com senha: Essa tela amplia o processo de autenticação. Nela, além do logotipo, aparecem o campo de e-mail (já preenchido), um campo adicional para a senha e um novo botão de "entrar". Esta é a tela de login completo, onde o usuário fornece suas credenciais para acessar o sistema. A partir desta tela, há duas possibilidades de navegação: se o login for bem-sucedido, o usuário é direcionado para a tela de “dashboard", que representa a interface principal da aplicação; caso o usuário precise redefinir sua senha, ele pode seguir para a tela de recuperação de senha.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 12 - Tela de recuperação de senha</strong></small><br>
        <img src="../assets/wad/thirdSection/forgotPassword.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de recuperação de senha: Nesta tela, é solicitado novamente apenas o e-mail do usuário, junto a um botão "enviar", iniciando o processo de recuperação de senha. Essa tela é acessada a partir da tela de login com senha.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 13 - Tela de cadastro</strong></small><br>
        <img src="../assets/wad/thirdSection/setPassword.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de cadastro: Essa tela representa o cadastro de um novo usuário. Ela contém o logotipo do IPT, campo para e-mail, campo para a criação de senha, campo para confirmação da senha criada e um botão "enviar", que conclui o cadastro. A seta partindo desta tela retorna à tela de login, sugerindo que, após o envio do formulário de cadastro, o usuário volte à tela inicial para realizar o login.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 14 - Tela de dashboard</strong></small><br>
        <img src="../assets/wad/thirdSection/dashboardAdm.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de dashboard: A tela de dashboard apresenta a interface principal da aplicação, com múltiplos blocos de conteúdo representados por caixas contendo as abas acessíveis da aplicação. Essas abas estão organizadas em coluna, sugerindo uma área de dashboard ou visualização de dados. Essa tela é acessada após o login bem-sucedido.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 15 - página de inspeções gerais</strong></small><br>
        <img src="../assets/wad/thirdSection/inspectionsList.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Página de inspeções gerais: Essa tela contém o gerenciamento de todas as inspeções prediais registradas no sistema. Nessa área, o usuário pode visualizar a lista de inspeções e aplicar filtros para classificar os registros por data, tipo de edificação, status da inspeção ou responsável técnico. As inspeções são apresentadas em formato de formulário, contendo informações como o ID da inspeção, nome do imóvel, tipo de inspeção (rotina, estrutural ou emergencial), data de realização e status (em andamento, concluída ou pendente). Cada item listado tem um botão de ações que permite visualizar os detalhes, editar os dados ou exportar as informações em formato PDF.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 16 - página de registro de inspeções</strong></small><br>
        <img src="../assets/wad/thirdSection/registrationInsp.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 17 - página de registro de inspeções 2</strong></small><br>
        <img src="../assets/wad/thirdSection/registrationInsp_2.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Registro de inspeções: o sistema permite cadastrar uma nova inspeção de maneira estruturada. O processo inclui a seleção do imóvel através de um campo com busca por dropdown, a definição do responsável técnico e o tipo de inspeção. Também é necessário informar a data programada para a visita e preencher um campo destinado a observações iniciais. Há ainda uma funcionalidade para upload de arquivos relacionados, como plantas, checklists e fotos prévias. Após o preenchimento dos dados, o usuário pode salvar o novo registro por meio de um botão dedicado.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 18 - página de detalhes de inspeções</strong></small><br>
        <img src="../assets/wad/thirdSection/detailsInsp_3.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 19 - página de detalhes das inspeções 2 </strong></small><br>
        <img src="../assets/wad/thirdSection/detailsInsp_2.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 20 - página de detalhes das inspeções 3 </strong></small><br>
        <img src="../assets/wad/thirdSection/detailsInsp.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Detalhes da inspeção: Nessa tela é possível visualizar e editar todas as informações vinculadas à origem de uma inspeção específica. O cabeçalho da página traz um resumo com os dados principais, como o nome do imóvel, o técnico responsável e o tipo de inspeção. A navegação dentro da página é feita por abas, que organizam o conteúdo em seções distintas: checklist de verificação (com itens marcáveis e campo para observações), fotos e documentos associados, cronologia das visitas e revisões realizadas, e um espaço reservado para comentários internos da equipe. Além disso, o usuário pode utilizar os botões disponíveis para editar o conteúdo, gerar um PDF com o relatório da inspeção ou finalizar a inspeção após a conclusão.

<br>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 21 - página de equipes</strong></small><br>
        <img src="../assets/wad/thirdSection/teams.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Página de Equipes: Essa tela serve para gerenciar os profissionais envolvidos e suas respectivas atribuições. A lista de membros exibe o nome, cargo, telefone e as vistorias que foram atribuídas a cada pessoa. Existe também um botão para adicionar novos membros à equipe, e funcionalidades para editar as especializações e as permissões de acesso de cada um.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 22 - página de imóveis</strong></small><br>
        <img src="../assets/wad/thirdSection/property.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Cadastro e gerenciamento de imóveis: Essa tela garante que o banco de dados esteja sempre atualizado. Essa seção apresenta uma tabela com informações relevantes como nome do edifício, endereço, tipo (residencial, institucional ou industrial), data da última inspeção e status estrutural. O usuário pode adicionar um novo imóvel por meio de um botão específico, e aplicar filtros para refinar a visualização conforme tipo de edificação e localização geográfica.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 23 - página de relatórios</strong></small><br>
        <img src="../assets/wad/thirdSection/reports.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Relatórios: Essa tela permite a geração de documentos técnicos e administrativos. O usuário pode selecionar o período desejado e o tipo de relatório a ser gerado. Estão disponíveis relatórios por imóvel, relatórios de pendências críticas e relatórios de desempenho da equipe. Todos os relatórios podem ser exportados nos formatos PDF ou Excel, conforme a necessidade.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 24 - lista de usuários</strong></small><br>
        <img src="../assets/wad/thirdSection/userList.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Tela de usuários: Essa tela apresenta a listagem de todos os usuários cadastrados no sistema. A interface exibe uma disposição intuitiva, com uma tabela dividida em colunas com informações como “ID”, “Nome” e “E-mail”. Abaixo dessas colunas, aparece uma lista com todos os usuários registrados, cada um acompanhado de um ícone representando a imagem de perfil da pessoa. A interface é simples e direta, servindo como uma visão geral dos usuários cadastrados.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 25 - cadastro de usuários</strong></small><br>
        <img src="../assets/wad/thirdSection/createUser.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Cadastro: Esta tela permite o cadastro de um novo usuário no sistema. Assim como a tela anterior, ela trata de informações de usuários, desta vez de forma individual. A interface contém um ícone de foto de perfil e campos para preenchimento dos dados do novo usuário. Ao final da tela, encontra-se o botão “Adicionar”, que finaliza o processo de cadastro. Essa tela é acessada a partir da tela de usuários e, após o envio do formulário, espera-se que o sistema retorne para a listagem atualizada com o novo registro.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 26 - navegabilidade</strong></small><br>
        <img src="../assets/wad/thirdSection/screenFlow.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; A partir da definição e detalhamento das telas, foi possível estruturar a navegação e as funcionalidades principais da aplicação de forma clara e objetiva. Cada wireframe apresentado contribui para a construção de uma experiência fluida para o usuário, desde o login e cadastro até a gestão de inspeções, equipes e imóveis. As telas foram pensadas de maneira integrada, com foco na usabilidade, na organização das informações e na simplicidade visual, garantindo que tanto usuários técnicos quanto administrativos possam interagir com o sistema de forma intuitiva.<br><br>&emsp; Acima, temos a visualização conjunta dos wireframes desenvolvidos, permitindo uma compreensão global do fluxo da aplicação.

## 3.3. Guia de estilos

&emsp; Um guia de estilos é um conjunto de diretrizes que define padrões visuais e de usabilidade para um produto ou sistema. Ele orienta o uso correto de cores, tipografia, espaçamento, ícones, e outros elementos visuais para criar uma linguagem consistente e eficiente em toda a interface.([[10]](#ref10)) Em projetos de design e desenvolvimento, o guia de estilos é essencial para garantir a coesão entre diferentes equipes e entregas, além de facilitar a manutenção e escalabilidade do produto.<br><br>&emsp; Esta seção apresenta os principais componentes visuais do PREFIX, incluindo tipografia, espaçamento, arredondamento de bordas, paleta de cores, ícones e sombras. Os designs do IPT foram utilizados como base para a criação e adaptação do design visual do projeto, garantindo que a identidade gráfica siga padrões consistentes e reflita a proposta original do instituto. Cada item foi cuidadosamente documentado para servir como referência durante a criação e implementação das interfaces, assegurando consistência, legibilidade e acessibilidade para todos os usuários.

### 3.3.1 Cores

&emsp; Abaixo encontra-se a paleta de cores desenvolvida para o projeto com base no material recebido pelo parceiro.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 27 - Paleta de Cores no modo Light</strong></small><br>
        <img src="../assets/wad/thirdSection/stylesGuide/Colors/Light.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 28 - Paleta de Cores no modo Dark</strong></small><br>
        <img src="../assets/wad/thirdSection/stylesGuide/Colors/Dark.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Para que sejam alteradas facilmente através do código, a paleta inclui nomes iguais para cores diferentes, pois, ao alterar do modo Light para o modo Dark e vice-versa, é necessário que uma cor se torne outra.<br><br>&emsp; Além da Paleta de Cores do parceiro, uma paleta de cores neutras e outra para os botões foram criadas.<br><br>&emsp; Desta forma, torna-se possível a criação de uma interface padronizada e organizada que utiliza da Psicologia das Cores, dado que ela estuda como as cores influenciam nossas emoções, comportamentos e percepções.([[11]](#ref11))

### 3.3.2 Tipografia

&emsp; Além da Paleta de Cores, escolheu-se a Tipografia do Projeto, que conta com letras em diferentes tamanhos, espessuras e fontes para os mais diferentes usos que a aplicação virá a ter. Abaixo, uma figura que representa esta tipografia.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 29 - Tipografia</strong></small><br>
        <img src="../assets/wad/thirdSection/stylesGuide/Typography/Light.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Como pode-se observar na imagem acima, há duas familias de fonte, sendo uma a principal do projeto e outra a que destacará algumas informações importantes na tela do usuário, como por exemplo avisá-lo sobre a exclusão de um registro.

### 3.3.3 Iconografia

&emsp; Para que o usuário da aplicação consiga identificar facilmente o que ele deve fazer, foram selecionados alguns ícones que, junto aos textos, o guiam pela plataforma.<br><br>&emsp; Abaixo encontram-se a Iconografia deste projeto.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 30 - Iconografia no modo Light</strong></small><br>
        <img src="../assets/wad/thirdSection/stylesGuide/Icons/Light.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 31 - Iconografia no modo Dark</strong></small><br>
        <img src="../assets/wad/thirdSection/stylesGuide/Icons/Dark.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Desta maneira, ainda visando a padronização e a organização do projeto, a iconografia auxilia no desenvolvimento de telas e facilita a compreensão do usuário, tornando o sistema mais intuitivo.

## 3.4 Protótipo de alta fidelidade

&emsp; Com base no Guia de Estilos apresentado anteriormente, foram elaboradas as telas que compõem o protótipo de alta fidelidade do projeto. Esse protótipo busca representar de forma mais próxima possível a aparência e o funcionamento da aplicação final que será desenvolvida.<br><br>  A seguir, são apresentadas algumas das telas que integram este protótipo.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 32 - Página de Login</strong></small><br>
        <img src="../assets/wad/thirdSection/highFidelityPrototype/login.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 33 - Painel do Administrador</strong></small><br>
        <img src="../assets/wad/thirdSection/highFidelityPrototype/adminPanel.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 34 - Configurar manifestações</strong></small><br>
        <img src="../assets/wad/thirdSection/highFidelityPrototype/config.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 35 - Lista de Usuários</strong></small><br>
        <img src="../assets/wad/thirdSection/highFidelityPrototype/usersList.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 36 - Adicionar ou Editar usuário</strong></small><br>
        <img src="../assets/wad/thirdSection/highFidelityPrototype/editUser.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; O protótipo apresenta mais telas do que as apresentadas acima, por isso, optou-se por representar uma tela de cada espectro do projeto.<br><br>Caso tenha interesse em se aprofundar, abaixo há dois links:

- [Clique aqui](https://www.figma.com/proto/IrGDs5cGzRFxweoj9XdPyc/PREFIX---Design-Final?page-id=6:2&node-id=66-26&p=f&viewport=-261,-2088,0.78&t=AuhgApqJAodht9Ul-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=66:26) caso deseje abrir o Protótipo Mockado.
- [Clique aqui](https://www.figma.com/design/IrGDs5cGzRFxweoj9XdPyc/PREFIX---Design-Final?node-id=0-1&p=f&t=Bi4zIw7uDGuKEzbH-0) caso deseje abrir o Protótipo no Figma.

&emsp; Com o protótipo de alta fidelidade finalizado, tornou-se possível iniciar o desenvolvimento do Front-End do projeto que você verá mais sobre no decorrer deste documento.

## 3.5. Modelagem do banco de dados

### 3.5.1. Modelo relacional

&emsp; O modelo conceitual do banco de dados é a primeira etapa no processo de modelagem de dados, visando representar a estrutura do banco de dados, por meio das entidades e relacionamentos presentes, sem utilizar tecnologias para a sua realização. Assim, a principal ferramenta utilizada é o Diagrama Entidade-Relacionamento, que possui como principais componentes os/as:<br>

- Entidades: representam objetos ou conceitos do mundo real, que precisam ser armazenados no banco de dados;
- Atributos: são as características de uma entidade, representados nas colunas;
- Relacionamentos: é a representação visual de como as entidades interagem entre si no banco de dados.<br><br>&emsp; Para tornar isso possível, são utilizadas as chaves primárias, isto é, uma identificação única para cada registro da tabela, e as chaves estrangeiras, que permitem a conexão com a chave primária e dessa forma, com outras tabelas.
  <br><br>&emsp; No nosso projeto, desenvolvemos o seguinte modelo conceitual inicial do banco de dados:

<div align="center">
    <small><strong style="font-size: 12px;">Figura 37 - Modelo inicial banco de dados</strong></small><br>
        <img src="../assets/wad/thirdSection/sqlDiagram_firstVersion.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<div align="center">
    <small><strong style="font-size: 12px;">Figura 38 - Modelo final banco de dados</strong></small><br>
        <img src="../assets/wad/thirdSection/sqlDiagram_secondVersion.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

&emsp; Esse modelo de banco de dados foi feito para o gerenciamento de inspeções prediais e envolve usuários, ambientes, manifestações patológicas entre outros. A tabela a seguir mostra essas relações:

<div align="center">
    <small><strong style="font-size: 12px;">Quadro 4 - Modelo relacional</strong></small><br>

| Entidade              | Chave Primária           | Relações                                                                                                                                                        | Cardinalidade |
| --------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| position              | id_position              | Se relaciona com app_user_inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                             | 1:N           |
| app_user              | id_app_user              | Se relaciona com app_user_inspection e pathology uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                 | 1:N           |
| app_user_inspection   | id_app_user_inspection   | Se relaciona com inspection, app_user e position uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                 | N:1           |
| inspection            | id_inspection            | Se relaciona com app_user_inspection e place_inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                          | 1:N           |
| inspection_type       | id_inspection_type       | Se relaciona com inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                      | 1:N           |
| inspection_status     | id_inspection_status     | Se relaciona com inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                      | 1:N           |
| inspection_address    | id_inspection_address    | Se relaciona com inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                      | 1:N           |
| place_inspection      | id_place_inspection      | Se relaciona com inspection e place uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                              | N:1           |
| place                 | id_place                 | Se relaciona com place_inspection e room_inspection uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                              | 1:N           |
| room_inspection       | id_room_inspection       | Se relaciona com place e room uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                    | 1:N           |
| room                  | id_room                  | Se relaciona com room_inspection e pathology_room uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                | 1:N           |
| pathology             | id_pathology             | Se relaciona com app_user, manifestation, pathology_room e photography_pathology uma vez que sua chave primária atua como chave estrangeira nas outras tabelas. | 1:N           |
| pathology_room        | id_pathology_room        | Se relaciona com pathology e room uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                | N:1           |
| manifestation         | id_manifestation         | Se relaciona com system e pathology uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                              | 1:N           |
| system                | id_system                | Se relaciona com manifestation uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                                   | 1:N           |
| photography           | id_photography           | Se relaciona com photography_pathology uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                           | 1:N           |
| photography_pathology | id_photography_pathology | Se relaciona com photography e pathology uma vez que sua chave primária atua como chave estrangeira nas outras tabelas.                                         | N:1           |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>

</div>

### 3.5.2. Consultas SQL e lógica proposicional

&emsp; Uma Consulta SQL é um comando utilizado para interagir com um banco de dados, elas permitem filtrar e manipular dados com base em condições lógicas.([[7]](#ref7)) A lógica proposicional estuda a relação de proposições e como ela podem ser combinadas usando operadores lógicos como conjução e negação.([[8]](#ref8)) Isso torna a tomada de desições em relação a aplicação web mais precisa.<br><br>&emsp; Desta forma, abaixo estão representados os quadros referentes as consultas utilizadas neste projeto.

<div align="center">
    <small><strong style="font-size: 12px;">Quadro 5 - Consulta SQL 1</strong></small><br>

| #1                                 | ---                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Expressão SQL**                  | DELETE FROM inspection WHERE conclusion_date_inspection < TO_TIMESTAMP(1715859198) AND start_date_inspection < TO_TIMESTAMP(1684236798) AND id_inspection_status = 3;                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Proposições lógicas**            | $A$: A data de conclusão precisa ser anterior à 1 ano (conclusion_date_inspection < 1715859198) <br> $B$: O início da data de inspeção é anterior à 2 anos (start_date_inspection < 1684236798) <br> $C$: O status da inspeção é 3 (id_inspection_status = 3)                                                                                                                                                                                                                                                                                                                             |
| **Expressão lógica proposicional** | $A \land B \land C$                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$A \land B \land C$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table> |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025. </small>

</div>

<div align="center">
    <small><strong style="font-size: 12px;">Quadro 6 - Consulta SQL 2</strong></small><br>

| #2                                 | ---                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Expressão SQL**                  | SELECT \* FROM pathology WHERE (id_app_user = 2 AND date_pathology < TO_TIMESTAMP(1711929600)) OR (id_app_user = 2 AND id_manifestation = 1);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Proposições lógicas**            | $A$: O id_app_user é 2 (id_app_user = 2) <br> $B$: A date_pathology é anterior à abril de 2024 (date_pathology < 1711929600) <br> $C$: O ID da manifestacao é 1 (id_manifestation = 1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Expressão lógica proposicional** | $(A \land B) \lor (A \land C)$                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$A \land B$</th> <th>$A \land C$</th> <th>$(A \land B) \lor (A \land C)$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> <td>V</td> </tr> </tbody> </table> |

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025. </small>

</div>

<div align="center">
    <small><strong style="font-size: 12px;">Quadro 7 - Consulta SQL 3</strong></small><br>

| #3                                 | ---                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Expressão SQL**                  | UPDATE app_user SET password_app_user = 'senhaNova1234' WHERE NOT (email_app_user = 'lorenzo.aggio@ipt.com.br' OR id_app_user = 3 OR password_app_user = 'senha1234'                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Proposições lógicas**            | $A$: O email é 'lorenzo.aggio@ipt.com.br' (email_app_user = 'lorenzo.aggio@ipt.com.br') <br> $B$: O id do usuario é 3 (id_app_user = 3) <br> $C$: A senha é 'senha1234' (password_app_user <> 'senha1234')                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Expressão lógica proposicional** | $\neg(\neg A \lor \neg B \lor \neg C)$|                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Tabela Verdade**                 | <table> <thead> <tr> <th>$A$</th> <th>$B$</th> <th>$C$</th> <th>$\neg A$</th> <th>$\neg B$</th> <th>$\neg C$</th> <th>$\neg A \lor \neg B \lor \neg C$</th> <th>$\neg(\neg A \lor \neg B \lor \neg C)$</th> </tr> </thead> <tbody> <tr> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td><td>V</td><td>F</td> </tr> <tr> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td><td>V</td><td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td><td>V</td><td>F</td> </tr> <tr> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td><td>V</td><td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> <td>V</td> <td>F</td> </tr> <tr> <td>V</td> <td>V</td> <td>V</td> <td>F</td> <td>F</td> <td>F</td> <td>F</td> <td>V</td> </tr> </tbody> </table> |




<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025. </small>

</div>

&emsp; Desta forma o uso da lógica proposicional nas consultas SQL tornou o sistema mais preciso e otimizado. Na aplicação de inspeções prediais, essa abordagem garantiu uma tomada de decisões mais confiável. Sendo assim, a integração entre lógica e consultas melhora a eficiência do sistema.

### 3.5.3. Modelo físico

&emsp; O modelo físico de banco de dados é a representação detalhada da estrutura de um banco de dados, diretamente relacionada à implementação em um Sistema Gerenciador de Banco de Dados (SGBD) específico. Ele descreve com detalhes as tabelas, tipos de dados dos atributos, índices, chaves primárias e estrangeiras, restrições de integridade e relacionamentos, sendo o último passo do processo de modelagem antes da implementação. No livro Database System Design, Implementation And Management esse modelo é classificado como crucial para garantir que os requisitos de negócio definidos nas etapas anteriores sejam fielmente implementados. ([[9]](#ref9))

&emsp; Com base nessa lógica, nosso grupo desenvolveu o modelo físico de banco de dados com objetivo de estruturar uma aplicação voltada para a gestão de inspeções prediais, permitindo o controle eficiente de usuários, cargos, inspeções, ambientes e patologias identificadas. A estrutura foi projetada para garantir integridade dos dados, clareza nos relacionamentos e flexibilidade no uso do sistema.

&emsp; A tabela app_user é responsável por armazenar os dados básicos dos usuários, como nome, e-mail e senha. Além de um campo booleano chamado admin_usu adicionado para distinguir usuários comuns de administradores, permitindo o controle de acesso dentro da aplicação. A estrutura também contempla a tabela position, que define os possíveis cargos que um usuário pode exercer. A relação entre usuários e inspeções é feita por meio da tabela app_user_inspection, que, além de relacionar o usuário com determinada inspeção, também registra qual cargo aquele usuário possui especificamente naquela inspeção, permitindo, assim, que um mesmo usuário possa exercer diferentes funções em diferentes contextos.

&emsp; As inspeções são organizadas por meio da tabela inspection, que registra informações como o título da inspeção, o nome do edifício, o endereço, datas de início e conclusão, e a planta associada. Essa tabela está ligada a inspection_type e inspection_status, permitindo classificar e acompanhar o andamento de cada inspeção de forma detalhada. Além disso, também está ligada a inspection_address, que permite registrar o cep, estado, bairro, rua e número da localização que será realizada a inspeção.
Para representar a estrutura física dos locais inspecionados, o modelo conta com as tabelas place e room, além das tabelas associativas place_inspection e room_place, que fazem a ligação entre os ambientes e as inspeções, e entre os ambientes e seus respectivos cômodos. Isso garante uma organização hierárquica coerente dos espaços dentro do sistema.

&emsp; No contexto das falhas construtivas encontradas, o modelo contempla a tabela pathology que armazena informações sobre problemas identificados em um cômodo, incluindo título, descrição, data, autor e a manifestação correspondente. A manifestação está registrada na tabela manifestation, que, por sua vez, está vinculada a um sistema construtivo armazenado na tabela system. Assim, é possível saber, por exemplo, que uma determinada patologia está relacionada à manifestação de fissuras no sistema estrutural.

&emsp; Para complementar o registro técnico, o modelo permite associar imagens às patologias por meio das tabelas photography e photography_pathology. Permitindo que uma patologia tenha uma ou mais fotos vinculadas a si, sendo que cada fotografia tem seu caminho armazenado e está vinculada a uma patologia, fornecendo evidências visuais importantes para análise e documentação.

A modelagem física do banco de dados se encontra no seguinte caminho de arquivo `/src/scripts/init.sql`. Para acessar diretamente <a href="/src/scripts/init.sql">Clique aqui!</a>

## 3.6. WebAPI e endpoints

Uma Web API (Interface de Programação de Aplicação Web) é um conjunto de pontos de acesso, chamados endpoints, que permitem que diferentes sistemas e aplicações se comuniquem e troquem dados. Os endpoints são localizados em uma estrutura lógica e são utilizados para realizar operações como criar, ler, atualizar e deletar dados.

Métodos de Solicitação (Verbos HTTP)

Para interagir com os endpoints, as APIs utilizam métodos de solicitação HTTP. Esses métodos são padronizados e indicam a ação desejada sobre um recurso. Eles são a base para as operações de CRUD (Create, Read, Update, Delete - Criar, Ler, Atualizar, Deletar) de dados:

GET: Recupera dados existentes.
POST: Cria um novo registro ou recurso.
PUT: Atualiza um registro ou recurso existente (geralmente de forma completa).
PATCH: Atualiza um registro ou recurso existente (geralmente de forma parcial).
DELETE: Remove um registro ou recurso.
A seguir, serão apresentados os endpoints da API, detalhando os métodos de solicitação, a finalidade e os formatos de requisição e resposta:

<a href="/documents/others/endpoints.md">Clique aqui</a> para ir para consultar os endpoints

# <a name="c4"></a>4. Desenvolvimento da Aplicação Web

## 4.1. Primeira versão da aplicação web

Nesta primeira versão do sistema web, desenvolvemos a base do fluxo de autenticação do usuário. Foram implementadas três telas de login com HTML e CSS, cada uma com uma função específica no processo de entrada e cadastro de usuários. Todas as telas estão conectadas entre si e seguem uma identidade visual consistente.

A comunicação com o banco de dados foi realizada por meio do Supabase, utilizando PostgreSQL como sistema gerenciador. Todas as tabelas necessárias já foram modeladas e criadas na plataforma, permitindo testes reais de autenticação e persistência de dados.

Além disso, foram utilizados endpoints para teste da conexão com o banco, garantindo que o backend está funcional para futuras integrações com lógica de autenticação e cadastro real.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 39 - Login Apenas E-mail</strong></small><br>
    <img src="../assets/wad/thirdSection/forgotPassword.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

Essa Primeira tela de Login , contém apenas o espaço de E-mail, para garantir a maior segurança da aplicaçao web.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 40 - Login E-mail e senha</strong></small><br>
       <img src="../assets/wad/thirdSection/logIn.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

Nessa tela é possível ver o acesso para o úsuario colocar uma senha caso ele já tenha cadastro.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 41 - Login de primeiro acesso</strong></small><br>
        <img src="../assets/wad/thirdSection/setPassword.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

Nessa tela é possível ver diferentes seções a serem preenchidas por ser o primeiro cadastro, é bom ressaltar que as telas mudam de acordo com o E-mail registrado.

Código Implementado
A entrega contempla os seguintes componentes:

_Frontend:_

- Quatro telas em HTML e CSS com navegação entre elas.

- Campos de formulário para login, senha, esqueci minha senha e cadastro.

_Banco de dados (Supabase/PostgreSQL):_

- Criação de Login para usuários, sessões e autenticações.

_Dificuldades Encontradas_

- Integração entre frontend e banco de dados: Foi necessário entender a estrutura do Supabase e como utilizar suas APIs REST para testes de persistência.

- Navegação entre telas: Criar a lógica de passagem entre as páginas de login e cadastro exigiu atenção para garantir uma boa experiência do usuário.

Próximos Passos
Para a próxima etapa do projeto, estão planejadas as seguintes atividades:

Implementação da autenticação de usuários com Supabase, além do HTML e CSS feito em pelo menos 3 telas a mais.

Estilização aprimorada das telas com responsividade.

Considerações Finais
A base estrutural do sistema web está pronta, com as telas principais de login e cadastro funcionais e conectadas ao banco de dados. A partir desta fundação, as próximas funcionalidades poderão ser implementadas com mais fluidez.

## 4.2. Segunda versão da aplicação web

Durante o desenvolvimento da segunda versão do sistema web, o foco principal foi a construção efetiva das páginas previstas no projeto, bem como o desenvolvimento completo da lógica de backend, incluindo cobertura total de testes automatizados.

### Funcionalidades e Componentes Entregues

Nesta etapa, foram implementadas todas as páginas essenciais do sistema, com destaque para:

- **Páginas de Inspeções, Formulários e Atributos**: Todas as páginas que compõem o fluxo do sistema foram desenvolvidas, incluindo visualizações de inspeções, criação de formulários, edição de componentes e gerenciamento de atributos dinâmicos.

- **Componentes Reutilizáveis**: A arquitetura do frontend foi estruturada com componentes modulares como `input-components`, `table-attribute-component`, `forms`, `boolean-button` e `dropdown`. Esses componentes garantem flexibilidade e reutilização em diferentes partes do sistema.

- **Integração com o Backend**: As páginas foram conectadas ao backend por meio de chamadas a APIs RESTful, com controle completo das ações de criação, listagem e atualização de registros.

- **Cobertura Completa de Testes Automatizados**: Foram escritos e entregues testes automatizados abrangentes para o backend, validando a lógica dos controladores, rotas e modelos de dados. Esses testes garantem robustez ao sistema e facilidade de manutenção.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 42 - Formulário para criação de inspeções</strong></small><br>
        <img src="../assets/wad/fourthSection/registerInspection.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 43 - Lista de inspeções</strong></small><br>
        <img src="../assets/wad/fourthSection/inspectionsList.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

### Dificuldades Encontradas

Alguns dos principais desafios enfrentados nesta etapa foram:

- **Padronização dos Componentes**: Houve a necessidade de reestruturar trechos legados para adotar os novos padrões dos componentes reutilizáveis.

- **Complexidade na Criação dos Testes**: A lógica condicional presente em alguns controladores e rotas exigiu a escrita de testes mais detalhados e personalizados, aumentando a complexidade da fase de testes.

### Conclusão

A segunda versão do sistema representa um avanço significativo na consolidação da arquitetura proposta. Todas as páginas do projeto foram implementadas com sucesso, conectadas à lógica de backend e amparadas por uma cobertura completa de testes automatizados. Essa entrega torna o sistema mais robusto, confiável e preparado para futuras evoluções.

## 4.3. Versão final da aplicação web (sprint 5)

A última versão do sistema web teve como foco principal o aprimoramento da experiência do usuário por meio da adição de filtros, menus interativos, melhoria de formulários e estruturação de páginas com diferentes visões. Além disso, ajustes internos foram realizados para otimizar a organização do código e facilitar a manutenção.

### Funcionalidades e Melhorias Entregues

Dentre os principais avanços desta versão, destacam-se:

- **Sistema de Busca**: Foi implementado um sistema de busca funcional para facilitar a localização de informações nas tabelas do sistema, tornando a navegação mais eficiente.

- **Menus Interativos**: Foram adicionados menus com diferentes opções de navegação, permitindo uma experiência diferente para cada tipo de usuário e garantindo o gerenciamento fácil dos registros.

- **Filtros nas Listagens**: Implementações de filtros foram adicionadas à página de inspeções, facilitando a visualização segmentada de dados conforme critérios específicos.

- **Refatoração e Responsividade**: Formulários e páginas foram ajustados para suportar diferentes tamanhos de tela, e diversos componentes foram refatorados para garantir maior consistência visual e técnica.

- **Diversas Visões para Formulários**: As páginas `registerPathology.ejs`, `ambientForm.ejs`, `buildingForm.ejs` e `inspectionForm.ejs` passaram a contar com diferentes visualizações, adequadas aos seus contextos de uso.

- **Organização de Estrutura de Arquivos**: Pastas e arquivos foram reorganizados com a remoção de diretórios antigos, separação por responsabilidade e melhor nomeação, o que facilita a escalabilidade do sistema.

- **Adição do Preview das Imagens de Patologias**: As tabelas de patologias agora conseguem receber imagens da maneira correta, além de permitir acesso ao preview, facilitando a interação do usuário com a aplicação.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 44 - Lista de inspeções com filtro de pesquisa funcional</strong></small><br>
        <img src="/assets/wad/fourthSection/filterAndSearchBar.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small><br>
    <small><strong style="font-size: 12px;">Figura 45 - Página de formulário com nova estrutura</strong></small><br>
        <img src="/assets/wad/fourthSection/pageView.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

### Dificuldades Encontradas

As principais dificuldades desta versão incluíram:

- **Ajustes Específicos por Página**: A implementação de diferentes visões para os formulários exigiu lógica condicional personalizada, o que aumentou a complexidade da manutenção de código.

- **Compatibilização de Novos Menus com o Código Existente**: Foi necessário garantir que os novos menus funcionassem sem interferir nas rotas e permissões já configuradas.

### Conclusão

&emsp; A última versão do sistema consolidou melhorias visuais e estruturais importantes, aumentando a usabilidade e a qualidade técnica do projeto. A aplicação encontra-se agora mais clara, organizada e pronta para ser utilizada, em um contetxo de MVP, com maior eficiência em ambientes reais.


# <a name="c5"></a>5. Testes

## 5.1. Relatório de testes de integração de endpoints automatizados

Testes automatizados são procedimentos escritos em código que verificam automaticamente se partes específicas de um sistema funcionam conforme o esperado. Eles são essenciais para prevenir regressões, facilitar a manutenção e aumentar a confiabilidade do software ao longo de seu ciclo de vida.([[12]](#ref12)[[13]](#ref13))<br><br>&emsp; Os testes automatizados do sistema PREFIX têm como objetivo garantir a integridade e o correto funcionamento dos métodos CRUD (Create, Read, Update, Delete), bem como das consultas presentes nos controladores, modelos e rotas que interagem com o banco de dados da aplicação.<br><br>&emsp; Abaixo, apresentamos a imagem com os índices de cobertura de testes automatizados alcançados nesta versão do sistema.

<div align="center">
    <small><strong style="font-size: 12px;">Figura 46 - Relatório de Testes Automatizados</strong></small><br>
        <img src="../assets/wad/fifthSection/testsCoverage.png"><br>
    <small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>
</div>

<br>Acesse as explicações detalhadas de cada teste clicando [aqui](/documents/other/testes.md).

&emsp; A implementação dos testes automatizados no PREFIX representa um passo fundamental para assegurar a qualidade e a estabilidade da aplicação. Com uma cobertura significativa dos principais componentes do sistema, esses testes reduzem o risco de falhas, facilitam futuras atualizações e contribuem para um desenvolvimento mais confiável e eficiente. À medida que o sistema evolui, a manutenção e expansão dessa suíte de testes continuará sendo uma prioridade para garantir a robustez da plataforma.


## 5.2. Testes de Usabilidade (Sprint 5)

### Introdução e Contexto

&emsp;Os testes de usabilidade da Sprint 5 foram conduzidos com o objetivo de avaliar a intuitividade, eficiência e satisfação do usuário ao interagir com as principais funcionalidades da aplicação web. Foram aplicadas tarefas estratégicas que abrangem as funcionalidades essenciais para diferentes perfis de usuário (inspetores e administradores), permitindo identificar possíveis pontos de melhoria na experiência do usuário.<br><br>&emsp;Os testes foram realizados em um ambiente controlado, simulando o uso cotidiano da aplicação por parte dos usuários. O público que realizou os testes foi composto por estudantes e professores da faculdade Inteli.
Contamos com a participação de mais de 5 alunos; os testes foram conduzidos em computadores individuais. Não houve elementos ou situações do ambiente que afetaram ou os resultados, os testes foram conduzidos imparcialmente.

---

### 5.2.1 Enunciados de Tarefas

&emsp;Os enunciados das tarefas foram elaborados para serem claros, objetivos e com um **critério de aceite** bem definido, visando direcionar o participante e facilitar a identificação de problemas de usabilidade.

**Critério de Aceite Geral:** A conclusão da tarefa de forma eficiente e sem a necessidade de assistência externa.

**Tarefas Aplicadas:**

* **Tarefa 1: Acessar Tela de Login**
    * **Enunciado:** Suponha que você é um inspetor e precisa acessar a aplicação web para iniciar seu trabalho. Seu objetivo é realizar o login com sucesso.
    * **Critério de Aceite:** Estar logado e visualizar a tela inicial da aplicação (Dashboard ou página de navegação principal).

* **Tarefa 2: Visualizar Dashboard**
    * **Enunciado:** Suponha que você é um administrador e deseja ter uma visão geral do status atual da aplicação. Seu objetivo é visualizar o Dashboard, verificando as informações disponíveis sobre usuários, inspeções e configurações.
    * **Critério de Aceite:** Acessar o Dashboard e conseguir identificar visualmente os cards/seções de usuários e inspeções.

* **Tarefa 3: Gerenciar Usuários (Visualizar e Inserir)**
    * **Enunciado:** Suponha que você é um administrador e precisa gerenciar os usuários do sistema. Seu objetivo é visualizar a lista de usuários existentes e, em seguida, inserir um novo usuário.
    * **Critério de Aceite:** Conseguir visualizar a lista de usuários e realizar a inserção de um novo usuário com sucesso.

* **Tarefa 4: Criar Nova Inspeção**
    * **Enunciado:** Suponha que você é um inspetor e precisa registrar uma nova inspeção no sistema. Seu objetivo é criar uma nova inspeção preenchendo todos os campos obrigatórios do formulário.
    * **Critério de Aceite:** Preenchimento completo e submissão bem-sucedida do formulário de nova inspeção.

* **Tarefa 5: Gerenciar Edifícios (Visualizar e Inserir)**
    * **Enunciado:** Suponha que você é um inspetor e precisa gerenciar os edifícios no sistema. Seu objetivo é visualizar os edifícios existentes e, em seguida, inserir um novo edifício.
    * **Critério de Aceite:** Conseguir visualizar a lista de edifícios e realizar a inserção de um novo edifício com sucesso.

* **Tarefa 6: Gerenciar Ambientes (Visualizar e Inserir)**
    * **Enunciado:** Suponha que você é um inspetor e precisa gerenciar os ambientes dentro dos edifícios. Seu objetivo é visualizar os ambientes existentes e, em seguida, inserir um novo ambiente.
    * **Critério de Aceite:** Conseguir visualizar a lista de ambientes e realizar a inserção de um novo ambiente com sucesso.

* **Tarefa 7: Criar Registro de Patologia**
    * **Enunciado:** Suponha que você seja um inspetor que quer criar um novo registro de patologias no sistema. Seu objetivo é criar um novo registro de patologia, associando-o a um edifício e ambiente existentes, e inserindo os detalhes necessários, incluindo uma imagem.
    * **Critério de Aceite:** Concluir o processo de criação de um registro de patologia com todos os campos preenchidos e a imagem anexada, salvando-o no sistema.

---

### 5.2.2 Descrição das Etapas de Navegação

A seguir, são detalhadas as etapas esperadas para a conclusão de cada tarefa, guiando o participante através do fluxo de navegação da aplicação.

#### Tarefa 1: Acessar Tela de Login

**Fluxo de Navegação Esperado:**

1.  Conseguir colocar e-mail.
2.  Conseguir colocar senha.
3.  Confirmar a senha.

**Registro dos Processos de Teste:**

* **Sucessos:** Praticamente todos os participantes conseguiram realizar as etapas sem dificuldades.
* **Dificuldades/Fracassos:** Uma pessoa não conseguiu confirmar a senha por causa de um bug que estava dando no banco de dados.

#### Tarefa 2: Visualizar Dashboard

**Fluxo de Navegação Esperado:**

1.  Conseguir ver os usuários.
2.  Conseguir acessar a tela de inspeções.
3.  Conseguir acessar a tela de configurações.

**Registro dos Processos de Teste:**

* **Sucessos:** Os participantes conseguiram acessar as telas de usuários e inspeções sem dificuldades.
* **Dificuldades/Fracassos:** A tela de configurações ainda não estava pronta.

#### Tarefa 3: Gerenciar Usuários (Visualizar e Inserir)

**Fluxo de Navegação Esperado:**

1.  Visualização de usuários.
2.  Inserção de usuários.

**Registro dos Processos de Teste:**

* **Sucessos:** Os participantes conseguiram visualizar e inserir os usuários sem problemas e rapidamente.
* **Dificuldades/Fracassos:** Não houve problemas ou fracassos.

#### Tarefa 4: Criar Nova Inspeção

**Fluxo de Navegação Esperado:**

1.  Preencher campo do Título da inspeção.
2.  Preencher campo do Tipo de inspeção.
3.  Preencher campo Status.
4.  Preencher campo CEP.
5.  Preencher campo Logradouro.
6.  Preencher campo Bairro.
7.  Preencher campo Complemento.
8.  Preencher campo Cidade.
9.  Preencher campo Número.
10. Preencher campo UF.

**Registro dos Processos de Teste:**

* **Sucessos:** Os participantes conseguiram preencher os campos sem dificuldades. Os campos só permitiam uma certa entrada de dados, como data só permitindo números e CEP preenchendo outros campos, o que facilitou.
* **Dificuldades/Fracassos:** Não houve problemas ou fracassos.

#### Tarefa 5: Gerenciar Edifícios (Visualizar e Inserir)

**Fluxo de Navegação Esperado:**

1.  Inserir Título do edifício.
2.  Inserir Descrição.

**Registro dos Processos de Teste:**

* **Sucessos:** Os participantes conseguiram inserir os títulos e descrições.
* **Dificuldades/Fracassos:** Deu erro para uma pessoa quando ela tentou voltar uma página.

#### Tarefa 6: Gerenciar Ambientes (Visualizar e Inserir)

**Fluxo de Navegação Esperado:**

1.  Inserir Título do ambiente.
2.  Inserir Descrição.

**Registro dos Processos de Teste:**

* **Sucessos:** Os participantes conseguiram inserir título do ambiente e descrição nos ambientes sem dificuldades.
* **Dificuldades/Fracassos:** Não houve problemas ou fracassos.

#### Tarefa 7: Criar Registro de Patologia

**Fluxo de Navegação Esperado:**

1.  Puxar nome do edifício do banco de dados.
2.  Puxar nome do ambiente do banco de dados.
3.  Inserir nome torre/bloco.
4.  Conseguir selecionar sistema.
5.  Conseguir selecionar nome da manifestação.
6.  Conseguir inserir uma descrição.
7.  Conseguir inserir uma imagem.

**Registro dos Processos de Teste:**

* **Sucessos:** O banco de dados puxou corretamente o nome do edifício e nome do ambiente. Além disso, os participantes conseguiram inserir os dados e imagens sem problemas no registro de patologias no sistema.
* **Dificuldades/Fracassos:** Não houve problemas ou fracassos.

---

### 5.2.3 Registro Detalhado dos Testes

Para acessar o registro detalhado e individualizado dos testes de cada participante, incluindo tempos de tarefa, comentários adicionais e observações específicas feitos em aula, **[Clique Aqui](https://docs.google.com/spreadsheets/d/1OzLELnTTygqH7IXThCe4iuznhBjvwLiraxtDnyyceSY/edit?usp=sharing)**.

---

### 5.2.4 Listagem de Pontos de Melhoria

A seguir, apresentamos uma lista coerente e priorizada dos pontos de melhoria identificados durante os testes de usabilidade.

| Criticidade    | Descrição do Ponto de Melhoria                | Observações                                                                       |
| :------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Crítica** | Bug no banco de dados que impede a confirmação de senha na tela de login. | Afeta a capacidade de um usuário acessar o sistema. Requer correção imediata.     |
| **Alta** | Erro ao tentar retornar à página anterior após inserir um edifício. | Causa frustração e interrupção no fluxo de trabalho. Requer atenção prioritária. |
| **Média** | Ordenações não estão funcionando, de maneira geral. | Dificulta a organização e a busca de informações para o usuário.                   |
| **Baixa** | Falta melhorar a interface do usuário.        | Sugere melhorias no design e na experiência visual para tornar a aplicação mais agradável e intuitiva. |
| **Muito Baixa** | Em criar inspeção, o ícone do calendário está errado. | Um ajuste cosmético que não interfere na funcionalidade, mas pode causar estranhamento. |


# <a name="c6"></a>6. Estudo de Mercado e Plano de Marketing

**Produto/Serviço**

- Funcionalidades:
  Registro detalhado de cada local inspecionado; Registro fotográfico com comentários e marcações; Painel de controle para gestão de inspeções com status, alertas de pendências e organização por data/local; acesso multiusuário com níveis de permissão: Separando funções de Administrador, inspetor e coordenador; interface responsiva, utilizável em smartphones, tablets e computadores, ideal para o uso em campo.
- Benefícios:
  Inspeções mais rápidas e relatórios prontos em minutos; Relatórios consistentes, sem variações de etiquetas de patologias; Fotos e comentários são organizados automaticamente por ambiente; Histórico completo de inspeções.

  **Como isso se traduz em valor para o IPT:**
A solução permite ao IPT reduzir significativamente o tempo de consolidação dos dados de campo, eliminando retrabalho e minimizando erros de transcrição. A padronização dos relatórios facilita auditorias e o atendimento a normas técnicas, enquanto o controle de acesso garante rastreabilidade e segurança das informações sensíveis. O histórico centralizado de inspeções permite análises comparativas e acompanhamento evolutivo dos ativos, agregando valor estratégico à gestão predial do IPT e fortalecendo sua posição como referência em inovação tecnológica no setor.

## 6.1 Resumo Executivo

O projeto propõe o desenvolvimento de uma aplicação web voltada ao apoio das inspeções prediais realizadas pelo IPT, com foco na digitalização, padronização e organização das informações técnicas coletadas. Inserido no setor estratégico de Pesquisa, Desenvolvimento e Inovação (PD&I), o projeto atende a uma demanda crescente do mercado, respondendo a uma lacuna existente: a falta de ferramentas digitais adequadas à complexidade das vistorias prediais.Add commentMore actions

Entre os principais diferenciais da aplicação estão a estruturação inteligente dos dados, personalização conforme o tipo de edificação, controle de acesso com diferentes perfis de usuários (administrador, inspetor e coordenador) e geração automatizada de relatórios técnicos. A solução é responsiva e multiplataforma, podendo ser utilizada tanto em campo, via dispositivos móveis, quanto na etapa de análise, via desktop, o que proporciona maior flexibilidade e eficiência.

As funcionalidades incluem registro detalhado por ambiente, fotos com comentários e marcações, painel de controle com status das inspeções, alertas de pendências e histórico completo das vistorias. Isso permite inspeções mais rápidas, com relatórios prontos em minutos, consistentes e sem variações terminológicas, além de ganho de agilidade e confiabilidade nos processos.

A entrega será via navegador, como um aplicativo web progressivo (PWA), com acesso por login e onboarding automático, eliminando a necessidade de instalação via app stores.

A estratégia de promoção inclui ações digitais segmentadas. No Instagram, vídeos curtos demonstrarão o uso da ferramenta. No LinkedIn, conteúdos técnicos atrairão empresas e profissionais do setor. As campanhas pagas (Google Ads, LinkedIn Ads e Meta Ads) serão direcionadas com base em termos estratégicos e públicos-alvo específicos.

Como objetivo estratégico, o projeto visa melhorar a eficiência operacional do IPT, reforçar seu compromisso com a inovação e possibilitar a expansão futura da solução para outros setores regulados.

## 6.2 Análise de Mercado

a) O projeto de criação de uma aplicação web para inspeções do IPT está inserido no setor de serviços tecnológicos, serviços metrológicos, educação em tecnologia e pesquisa, desenvolvimento & inovação. O setor de pesquisas, tecnologia e inovação é um dos pilares estratégicos para o desenvolvimento econômico e social de um país.

Economicamente, ele impulsiona a competitividade industrial, atrai investimentos e impulsiona novos mercados, especialmente em áreas como energia, mobilidade, saúde, meio ambiente e transformação digital. No Brasil, esse setor está diretamente ligado ao crescimento sustentável, à geração de empregos qualificados e à redução de dependências tecnológicas externas.

Sob a ótica tecnológica, o setor é caracterizado pela rápida evolução de ferramentas e metodologias, como inteligência artificial, computação em nuvem, internet das coisas, ciência de dados e manufatura avançada. Instituições como o IPT atuam como pontes entre o conhecimento científico e a aplicação prática, promovendo soluções inovadoras para desafios industriais, urbanos e ambientais.

Normalmente, o setor é influenciado por políticas públicas de fomento à inovação, além de normas de propriedade intelectual, segurança cibernética e proteção de dados. A atuação institucional deve garantir conformidade com esses marcos legais, além de seguir diretrizes éticas e de sustentabilidade.

Nesse contexto, a modernização de processos por meio de plataformas digitais fortalece a capacidade de pesquisa aplicada e inovação aberta, ampliando o impacto das instituições de ciência e tecnologia na sociedade.

b) Tamanho e Crescimento do Mercado
O mercado de Pesquisa e Desenvolvimento (P&D) segue em crescimento acelerado, refletindo sua relevância estratégica para a inovação global. Em 2024, segundo a R&D World, estimava-se que os investimentos mundiais em P&D atingiriam US$ 2,53 trilhões, representando um aumento de 8,3% em relação à previsão de 2022. Esse crescimento demonstra o compromisso contínuo de governos e empresas com a geração de conhecimento e desenvolvimento tecnológico.

No Brasil, o cenário também é expressivo. Em 2022, segundo o IBGE, empresas industriais inovadoras com 100 ou mais empregados investiram R$ 38,3 bilhões em atividades internas de P&D. Esse dado reforça o papel do setor produtivo na promoção de inovação, mesmo diante de desafios econômicos.

A nível corporativo, empresas de tecnologia lideram os investimentos no setor. A Amazon, por exemplo, destinou US$ 42,7 bilhões a P&D em 2020, sendo a companhia que mais investiu mundialmente naquele ano, de acordo com a AEVO. Esse tipo de investimento massivo impulsiona avanços em áreas como inteligência artificial, logística, saúde e serviços digitais.

Diante desses dados, fica evidente que o mercado de P&D é estratégico para o crescimento sustentável e competitivo de diversos setores e empresas, por movimentar muito dinheiro e por estar crescendo, quando considerando o aspecto mundial.

c) A IA está se tornando central na automação de processos, manutenção preditiva e controle de qualidade. A IA generativa, permite a criação de conteúdos e soluções de forma autônoma, ampliando a capacidade de inovação das empresas. Com a capacidade de processar grandes volumes de dados, a IA pode identificar padrões ocultos, prever falhas e sugerir melhorias, tanto em ambientes laboratoriais quanto industriais. Os sistemas baseados em IA podem prever os resultados de experimentos antes que eles sejam realizados fisicamente, economizando tempo e recursos. Além disso, os robôs colaborativos estão sendo integrados às linhas de produção, trabalhando lado a lado com humanos para aumentar a eficiência e a segurança operacional. Esses, estão sendo usados em laboratórios para automatizar experimentos, coletar amostras, controlar variáveis e registrar dados com precisão inatingível por humanos. Robôs com impressoras 3D, controladas por IA, podem criar protótipos físicos com base em designs digitais de forma ágil e precisa. Alguns já são capazes de aprender com o ambiente e ajustar suas ações de forma autônoma, permitindo que realizem tarefas cada vez mais complexas sem reprogramação constante. Essas tecnologias estão não só aumentando a produtividade em P&D, como também abrindo portas para descobertas antes inviáveis devido a limitações humanas ou de recursos.

## 6.3 Análise da Concorrência

a) Principais Concorrentes
O mercado de soluções tecnológicas voltadas especificamente para inspeções prediais ainda apresenta lacunas importantes. Apesar de já existirem plataformas com funcionalidades voltadas ao setor da construção civil, poucas delas atendem de forma completa à complexidade e diversidade das demandas encontradas nas inspeções prediais.
Entre os concorrentes diretos, destacam-se plataformas como o Sienge Plataforma ([[14]](#ref14)), que oferece soluções para gestão de obras e manutenção, e alguns sistemas de engenharia que incluem recursos de inspeção, embora de forma limitada e pouco adaptada à realidade de cada edificação. Essas ferramentas geralmente não consideram variáveis importantes como idade da construção, sistemas instalados ou particularidades regionais.
Já os concorrentes indiretos incluem aplicativos genéricos de coleta de dados, como o Fulcrum ([[15]](#ref15)) e o GoCanvas ([[16]](#ref16)), que permitem registrar informações e imagens por meio de checklists customizáveis. No entanto, esses sistemas não são voltados especificamente para inspeções prediais, e não contemplam etapas fundamentais do processo, como associação com projetos técnicos, padronização de relatórios ou categorização detalhada por ambiente e tipo de manifestação.

Outro ponto comum entre essas soluções é a ausência de controle adequado sobre os dados coletados, o que pode gerar insegurança quanto ao armazenamento e à privacidade das informações técnicas registradas.

b) Vantagens Competitivas da Aplicação Web
A aplicação desenvolvida pelo grupo se propõe a preencher justamente as lacunas identificadas nas soluções já existentes. Seu principal foco está na organização estruturada das informações levantadas durante a inspeção predial, garantindo que cada item inspecionado esteja vinculado ao ambiente correspondente, com suporte para imagens, anotações e geração automática de relatórios técnicos.
Diferente das plataformas genéricas, esta aplicação foi pensada desde o início para lidar com a diversidade das edificações e com as demandas técnicas do IPT. Ela permite adaptar o conteúdo conforme o tipo de edificação, oferece a possibilidade de personalizar campos e categorias, e estrutura os dados de maneira clara para facilitar a análise posterior.
Outro diferencial importante é o controle de acesso por meio de login individual, permitindo rastrear quem realizou ou participou de cada inspeção. Isso aumenta a segurança dos dados e contribui para a confiabilidade das informações registradas.
A aplicação pode ser usada tanto em dispositivos móveis, durante a coleta em campo, quanto em computadores, para organização e emissão dos relatórios. Essa flexibilidade operacional, aliada ao foco na padronização e clareza das informações, posiciona a ferramenta como uma alternativa prática, segura e eficiente para o registro e análise de inspeções prediais.

## 6.4 Público-Alvo

a) Segmentação de Mercado

A aplicação web desenvolvida pelo grupo atende diretamente à demanda do Instituto de Pesquisas Tecnológicas (IPT) por uma ferramenta que organize e sistematize os registros técnicos das inspeções prediais realizadas pela instituição.
O segmento principal é, portanto, institucional, voltado ao uso interno dos pesquisadores, engenheiros e técnicos do IPT que realizam vistorias e elaboram relatórios técnicos. Indiretamente, o sistema também pode beneficiar órgãos públicos, concessionárias e empresas contratantes que recebem os documentos técnicos gerados a partir dessas inspeções, ao garantir maior padronização, rastreabilidade e organização das informações.
A segmentação, portanto, não está voltada ao mercado amplo, mas ao aperfeiçoamento dos processos internos do IPT e à entrega mais clara e eficiente de seus produtos técnicos. O projeto contribui para melhorar a gestão das informações, reduzir retrabalho, facilitar o armazenamento e agilizar a emissão de relatórios.

b) Perfil do Público-Alvo

O público-alvo da aplicação pode ser caracterizado a partir de dados demográficos, psicográficos e comportamentais.

Nos dados demográficos, o foco está nos usuários diretos da aplicação: pesquisadores, engenheiros civis, técnicos e coordenadores de projetos do IPT. São profissionais com formação superior na área de engenharia, geralmente com idade entre 30 e 60 anos. Segundo o Conselho Federal de Engenharia e Agronomia (Confea), a maioria dos profissionais registrados em engenharias atua em áreas técnicas, com ampla experiência prática e formação consolidada. Já o Censo Demográfico de 2022, realizado pelo IBGE, confirma que a maior concentração de profissionais com ensino superior está nas regiões Sudeste e Sul, principalmente em áreas urbanas povoadas, onde o IPT está localizado. ([[18]](#ref18)) ([[17]](#ref17))  
No aspecto psicográfico, trata-se de um público que valoriza a precisão técnica, a segurança dos registros e a organização estruturado das informações. Profissionais deste perfil geralmente prezam por soluções que otimizem tempo, reduzam retrabalho e minimizem erros manuais, principalmente na consolidação dos dados em relatórios técnicos. Essa preocupação está presente em diretrizes de boas práticas de inspeção predial propostas pelo IBAPE Nacional, que destacam a necessidade de relatórios completos, objetivos e bem documentados.
Do ponto de vista comportamental, os usuários realizam inspeções em campo e precisam registrar dados com agilidade, segurança e clareza. A possibilidade de utilizar o sistema tanto em dispositivos móveis quanto em desktop contribui para um fluxo de trabalho mais eficiente, especialmente quando há necessidade de acessar plantas, imagens e anotações técnicas diretamente no local da vistoria. Ainda segundo o IBAPE, a rastreabilidade das informações e o atendimento às normas técnicas são requisitos fundamentais para garantir a qualidade dos laudos emitidos, o que reforça a importância de funcionalidades como controle de acesso e padronização de relatórios. ([[19]](#ref19))  
 

## 6.5 Posicionamento

a) Proposta de Valor Única
A aplicação desenvolvida pelo grupo oferece uma solução especializada para inspeções, análises e gestão de ativos, além de permitir a organização centralizada de todo o material gerado pelo IPT durante esses processos. Seu principal diferencial está na facilidade de acesso e organização das informações, por meio de uma interface digital intuitiva e segura. O sistema garante controle de acesso individualizado por profissional, assegurando rastreabilidade, integridade dos dados e conformidade com os padrões técnicos exigidos por setores que lidam com ativos críticos e ambientes regulados.

b) Estratégia de Diferenciação
A aplicação se destaca por estruturar digitalmente todos os dados técnicos e materiais de inspeção de forma clara e acessível, oferecendo uma visão ampla e detalhada dos processos. Além disso, permite a inclusão de descrições complementares e documentos de apoio, contribuindo para a padronização e agilidade na análise técnica. Ao reunir recursos organizacionais, controle de acesso e suporte normativo, a solução atende tanto projetos públicos quanto privados. Sua proposta reforça o compromisso com a precisão técnica, a flexibilidade operacional e a confiabilidade institucional, alinhando-se às necessidades específicas de ambientes altamente regulados.

## 6.6 Estratégia de Marketing

**Produto/Serviço**

- Funcionalidades:
  Registro detalhado de cada local inspecionado; Registro fotográfico com comentários e marcações; Painel de controle para gestão de inspeções com status, alertas de pendências e organização por data/local; acesso multiusuário com níveis de permissão: Separando funções de Administrador, inspetor e coordenador; interface responsiva, utilizável em smartphones, tablets e computadores, ideal para o uso em campo.
- Benefícios:
  Inspeções mais rápidas e relatórios prontos em minutos; Relatórios consistentes, sem variações de etiquetas de patologias; Fotos e comentários são organizados automaticamente por ambiente; Histórico completo de inspeções.

**Como isso se traduz em valor para o IPT:**
A solução permite ao IPT reduzir significativamente o tempo de consolidação dos dados de campo, eliminando retrabalho e minimizando erros de transcrição. A padronização dos relatórios facilita auditorias e o atendimento a normas técnicas, enquanto o controle de acesso garante rastreabilidade e segurança das informações sensíveis. O histórico centralizado de inspeções permite análises comparativas e acompanhamento evolutivo dos ativos, agregando valor estratégico à gestão predial do IPT e fortalecendo sua posição como referência em inovação tecnológica no setor.

**6.2 Preço**

<div align="center">
    <small><strong style="font-size: 12px;">Quadro 8 - Modelo de Precificação Proposto para o IPT</strong></small><br>

<table>
    <tr>
        <th>#</th>
        <th>Detalhes</th>
    </tr>
    <tr>
        <td><strong>Plano</strong></td>
        <td>Enterprise – Licenciamento Anual Customizado</td>
    </tr>
    <tr>
        <td><strong>Preço Estimado</strong></td>
        <td>Sob consulta (R$ 3.000 – R$ 10.000/mês ou R$ 36.000 – R$ 120.000/ano)</td>
    </tr>
    <tr>
        <td><strong>Cobertura</strong></td>
        <td>Acesso ilimitado para supervisores, técnicos, auditores e engenheiros do IPT</td>
    </tr>
    <tr>
        <td><strong>Extras</strong></td>
        <td>
            <ul>
                <li>Suporte dedicado</li>
                <li>Implantação personalizada</li>
                <li>Integração com sistemas internos do IPT</li>
                <li>Relatórios auditáveis conforme normas técnicas</li>
            </ul>
        </td>
    </tr>
    <tr>
        <td><strong>Treinamento</strong></td>
        <td>Incluso: capacitação para uso do sistema com foco nos padrões do IPT</td>
    </tr>
</table>

<small style="margin-top: 4px; font-size: 10px;">Fonte: Material produzido pelos autores, 2025.</small>

</div>

**6.3 Praça (Distribuição)**

- Canais digitais utilizados:
  Aplicativo web progressivo (PWA): Não depende de app store, podendo ser instalado diretamente no navegador;
- Entrega do produto:
  Acesso via login em navegador.
  Cadastro com onboarding automático.

**Estratégia de distribuição:**
A escolha do PWA permite ao IPT rápida adoção e atualização do sistema sem dependência de lojas de aplicativos, reduzindo barreiras técnicas e custos de manutenção. O acesso centralizado via login facilita o controle de licenças e o monitoramento do uso, enquanto o onboarding automático acelera a capacitação dos usuários, garantindo rápida integração da solução ao fluxo de trabalho institucional. Essa abordagem estratégica assegura escalabilidade e flexibilidade para futuras expansões do sistema.

**6.4 Promoção**

- Estratégias Digitais Planejadas:
  Redes Sociais
  Instagram: vídeos curtos explicando funções e casos de uso.
  LinkedIn: conteúdo técnico para atrair empresas que necessitam dessa tecnologia.
  Marketing de Conteúdo
  Campanhas Pagas (Ads)
  Google Ads: com foco em termos como “sistema de inspeção predial”, “relatório técnico online”.
  LinkedIn Ads: segmentado para engenheiros civis, empresas, administradoras.
  Meta Ads (Facebook/Instagram): anúncios em carrossel com casos de sucesso e botão de teste grátis.

**Detalhamento de métricas e conteúdos:**
As campanhas digitais terão como meta alcançar pelo menos 10.000 impressões mensais e gerar 200 leads qualificados por trimestre. No Instagram, serão publicados vídeos de até 60 segundos demonstrando fluxos reais do sistema, depoimentos de engenheiros do IPT e dicas rápidas sobre inspeção predial digital. No LinkedIn, serão veiculados artigos técnicos, estudos de caso e webinars sobre digitalização de processos em P&D. As campanhas pagas serão monitoradas por taxa de conversão (meta: 5% de cliques para cadastro) e engajamento (meta: 8% de interação nas postagens). O conteúdo será ajustado periodicamente conforme análise de desempenho.

# <a name="c7"></a>7. Conclusões e trabalhos futuros

A solução desenvolvida atendeu de forma robusta aos objetivos definidos na seção 2, promovendo a digitalização, padronização e organização dos processos de inspeção predial do IPT. O sistema permitiu o registro estruturado de dados, fotos e relatórios, facilitando a rastreabilidade das informações e a geração de documentos técnicos completos, conforme esperado pelo parceiro.

**Pontos fortes:**
- Cobertura completa das principais funcionalidades previstas nas User Stories, como cadastro e gestão de usuários, inspeções, ambientes e patologias.
- Interface responsiva e intuitiva, adequada tanto para uso em campo (mobile) quanto em desktop.
- Padronização dos relatórios técnicos, reduzindo retrabalho e erros de transcrição.
- Controle de acesso individualizado, garantindo segurança e rastreabilidade.
- Modelagem de banco de dados bem estruturada, com relacionamentos claros e suporte a futuras expansões.
- Documentação detalhada dos endpoints, facilitando integrações e manutenção.

**Pontos a melhorar:**
- Padronização total das respostas das APIs (evitar respostas HTML misturadas com JSON).
- Implementação de validação de entrada mais rigorosa nos endpoints.
- Mapeamento explícito entre User Stories e endpoints na documentação.
- Ampliação dos testes automatizados para cobrir todos os cenários de erro (ex: 404, 500) e mensagens de erro mais informativas.
- Adoção de especificação OpenAPI/Swagger para contratos de API.

**Planos de ação para melhorias futuras:**
- Refatorar os controllers para garantir que todas as respostas sejam em JSON padronizado.
- Implementar middleware de validação de entrada para todos os endpoints, utilizando bibliotecas como Joi ou Zod.
- Criar uma tabela de rastreabilidade entre User Stories e endpoints, incluindo-a na documentação oficial do projeto.
- Expandir a suíte de testes automatizados, incluindo casos de erro HTTP e validação de mensagens de erro específicas.
- Gerar e publicar a documentação OpenAPI/Swagger para toda a WebAPI, facilitando futuras integrações e manutenção.

Essas ações visam garantir a evolução contínua da solução, elevando ainda mais a qualidade técnica e a aderência aos objetivos estratégicos do IPT.

# <a name="c8"></a>8. Referências

Optou-se pelo uso das normas da APA (American Psychological Association) no lugar das diretrizes da ABNT (Associação Brasileira de Normas Técnicas), com o objetivo de adequar o projeto a referências internacionais de citação e formatação, favorecendo sua aceitação e visibilidade em ambientes acadêmicos e profissionais fora do Brasil.<br>

<br><a name="ref1">[1]:</a> Júnior, H. (2015). As cinco forças de porter e os fatores críticos de sucesso: Uma análise da tomada de decisões estratégicas na empresa Total Eletro em Pau dos Ferros-RN. Universidade do Estado do Rio Grande do Norte. Disponível em: https://www.uern.br/controledepaginas/2015-/arquivos/5018helder_viana_marinho_de_oliveira_janior.pdf. Acesso em: 12 mar. 2025.
<br><a name="ref2">[2]:</a> Valor Econômico. (2022, setembro 26). Brasil investe em média 1% do PIB em ciência e tecnologia. https://valor.globo.com/patrocinado/dino/noticia/2022/09/26/brasil-investe-em-media-1-do-pib-em-ciencia-e-tecnologia.ghtml
<br><a name="ref3">[3]:</a> Instituto de Pesquisas Tecnológicas. (2011, agosto 15). Testes precisos. https://ipt.br/2011/08/15/testes-precisos/
<br><a name="ref4">[4]:</a> Instituto de Pesquisas Tecnológicas. (n.d.). IPT Open. https://ipt.br/iptopen/
<br><a name="ref5">[5]:</a> Cohn, M. (2004). User stories applied: For agile software development. Addison-Wesley. Disponível em https://www.mountaingoatsoftware.com/books/user-stories-applied
<br><a name="ref6">[6]:</a> Junior, F. L. B., de Oliveira, D. M., Ribeiro, S. E. C., Braga, R. P., Bremer, C. F., & Ribeiro, M. C. C. (2023). Elaboração e aplicação de matriz de riscos para a concepção e execução de obras públicas. Revista de Gestão e Secretariado, 14(6), 8897–8919. https://doi.org/10.7769/gesec.v14i6.2272&#8203;:contentReference[oaicite:3]{index=3}
<br><a name="ref7">[7]:</a> Amazon Web Services. O que é SQL? Amazon. https://aws.amazon.com/pt/what-is/sql/#:~:text=A%20Linguagem%20de%20consulta%20estruturada,performance%20do%20banco%20de%20dados.
<br><a name="ref8">[8]:</a> Pereira, S. L. Lógica proposicional [PDF]. Instituto de Matemática e Estatística, Universidade de São Paulo. https://www.ime.usp.br/~slago/IA-logicaProposicional.pdf
<br><a name="ref9">[9]:</a> Coronel, C., & Morris, S. (2016). Database systems: Design, implementation, & management (12ª ed.). Cengage Learning.
<br><a name="ref10">[10]:</a> Adobe. (2023). What is a style guide? https://www.adobe.com/creativecloud/design/discover/style-guide.html
<br><a name="ref11">[11]:</a> Cherry, K. (2024). Color Psychology: Does it affect how you feel? Verywell Mind. https://www.verywellmind.com/color-psychology-2795824
<br><a name="ref12">[12]:</a> Beizer, B. (1995). Software testing techniques (2nd ed.). Van Nostrand Reinhold.
<br><a name="ref13">[13]:</a> Meszaros, G. (2007). xUnit Test Patterns: Refactoring Test Code. Addison-Wesley.
<br><a name="ref14">[14]:</a>Sienge. (n.d.). *Plataforma Sienge – Software de gestão para a construção civil*. Recuperado de https://www.sienge.com.br/
<br><a name="ref15">[15]:</a>Fulcrum. (n.d.). *Fulcrum: Mobile Data Collection*. Recuperado de https://www.fulcrumapp.com/ 
<br><a name="ref16">[16]:</a> GoCanvas. (n.d.). *GoCanvas: Mobile Forms App*. Recuperado de https://www.gocanvas.com/
<br><a name="ref17">[17]:</a> Conselho Federal de Engenharia e Agronomia. (n.d.). *Confea*. Recuperado de https://www.confea.org.br/
<br><a name="ref18">[18]:</a> Instituto Brasileiro de Geografia e Estatística. (2022). *Censo Demográfico 2022*. Recuperado de https://censo2022.ibge.gov.br/
<br><a name="ref19">[19]:</a> Instituto Brasileiro de Avaliações e Perícias de Engenharia. (n.d.). *IBAPE Nacional*. Recuperado de https://ibape-nacional.com.br/
