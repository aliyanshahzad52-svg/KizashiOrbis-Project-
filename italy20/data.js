// The 20 universities from the reference poster, ordered by QS World University Rankings 2027 (published 18 June 2026).
// world: QS WUR 2027 position · europe: QS World University Rankings: Europe 2026 position (published 28 Jan 2026), null = no
// verified published position · est: founding year · fact: one short, verifiable fact.
// Sources: each university's official QS announcement / topuniversities.com profile, Il Sole 24 Ore, Virgilio Sapere, La Nazione.
window.RANK_YEAR = 2027;
window.EUROPE_YEAR = 2026;
window.UNIS = [
  { id: '01_polimi', name: 'Politecnico di Milano', city: 'Milan', region: 'Lombardy', world: '87', europe: '45', est: 1863, fact: "Italy's largest technical university" },
  { id: '02_sapienza', name: 'Sapienza Università di Roma', city: 'Rome', region: 'Lazio', world: '111', europe: '77', est: 1303, fact: "One of Europe's largest universities" },
  { id: '03_bologna', name: 'Alma Mater Studiorum – Università di Bologna', city: 'Bologna', region: 'Emilia-Romagna', world: '123', europe: '59', est: 1088, fact: 'Oldest university in continuous operation' },
  { id: '04_padova', name: 'Università degli Studi di Padova', city: 'Padua', region: 'Veneto', world: '204', europe: '92', est: 1222, fact: 'Galileo Galilei taught here for 18 years' },
  { id: '05_polito', name: 'Politecnico di Torino', city: 'Turin', region: 'Piedmont', world: '206', europe: '118', est: 1859, fact: 'Leading school of engineering & architecture' },
  { id: '06_unimi', name: 'Università degli Studi di Milano', city: 'Milan', region: 'Lombardy', world: '270', europe: '114', est: 1924, fact: 'Only Italian member of the LERU research league' },
  { id: '07_pisa', name: 'Università di Pisa', city: 'Pisa', region: 'Tuscany', world: '341', europe: '141', est: 1343, fact: 'Alma mater of Galileo Galilei' },
  { id: '08_torvergata', name: 'Università degli Studi di Roma Tor Vergata', city: 'Rome', region: 'Lazio', world: '342', europe: '150', est: 1982, fact: 'Modern campus university in Rome' },
  { id: '12_pavia', name: 'Università di Pavia', city: 'Pavia', region: 'Lombardy', world: '395', europe: '178', est: 1361, fact: 'Famous for its historic residential colleges' },
  { id: '09_federico2', name: 'Università degli Studi di Napoli Federico II', city: 'Naples', region: 'Campania', world: '401', europe: '153', est: 1224, fact: "World's oldest state-funded university" },
  { id: '11_unito', name: 'Università di Torino', city: 'Turin', region: 'Piedmont', world: '405', europe: '155', est: 1404, fact: "One of Italy's oldest and largest universities" },
  { id: '10_firenze', name: 'Università degli Studi di Firenze', city: 'Florence', region: 'Tuscany', world: '409', europe: '158', est: 1321, fact: 'Roots in the 1321 Florentine Studium' },
  { id: '13_trento', name: 'Università di Trento', city: 'Trento', region: 'Trentino-South Tyrol', world: '438', europe: '174', est: 1962, fact: "Home of Italy's first sociology faculty" },
  { id: '14_genova', name: 'Università di Genova', city: 'Genoa', region: 'Liguria', world: '502', europe: '=204', est: 1481, fact: 'Main seat in a 17th-century palace on Via Balbi' },
  { id: '20_bicocca', name: 'Università degli Studi di Milano-Bicocca', city: 'Milan', region: 'Lombardy', world: '544', europe: '=204', est: 1998, fact: 'Modern campus on a former Pirelli industrial site' },
  { id: '15_siena', name: 'Università di Siena', city: 'Siena', region: 'Tuscany', world: '572', europe: '262', est: 1240, fact: 'Among the oldest universities in Europe' },
  { id: '17_brescia', name: 'University of Brescia', city: 'Brescia', region: 'Lombardy', world: '581', europe: '362', est: 1982, fact: 'Top Italian public university for research impact (QS)' },
  { id: '18_cafoscari', name: "Ca' Foscari University of Venice", city: 'Venice', region: 'Veneto', world: '600', europe: '211', est: 1868, fact: "Began as Italy's first business school" },
  { id: '16_unibz', name: 'Free University of Bozen-Bolzano', city: 'Bolzano', region: 'Trentino-South Tyrol', world: '608', europe: null, est: 1997, fact: 'Trilingual: German, Italian & English' },
  { id: '19_messina', name: 'Università degli Studi di Messina', city: 'Messina', region: 'Sicily', world: '761–770', europe: null, est: 1548, fact: 'Highest QS-ranked university in Sicily & Calabria' },
];
