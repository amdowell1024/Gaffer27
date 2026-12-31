/* Clubs, squads and names. Squads follow the summer 2026 window. Player line:
   name|positions|age|overall|potential|PAC,SHO,PAS,DRI,DEF,PHY,STA,HEA|foot|weak foot|skill|height|nation|look (skin, hair, colour, beard, build) */
const CLUBS={
"ARS":{"name": "Arsenal", "sh": "Arsenal", "lg": "ENG", "tier": 1, "rep": 95, "budget": 100, "col": ["#ef0107", "#ffffff", "#ffffff"], "pat": "sleeves", "stadium": "Emirates Stadium", "cap": 60704, "manager": "Mikel Arteta", "tactic": ["4-3-3", 1, 1, 0, 0]},
"AVL":{"name": "Aston Villa", "sh": "Aston Villa", "lg": "ENG", "tier": 1, "rep": 83, "budget": 48, "col": ["#670e36", "#95bfe5", "#ffffff"], "pat": "sleeves", "stadium": "Villa Park", "cap": 42640, "manager": "Unai Emery", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"BOU":{"name": "Bournemouth", "sh": "Bournemouth", "lg": "ENG", "tier": 1, "rep": 74, "budget": 27, "col": ["#da291c", "#111111", "#111111"], "pat": "stripes", "stadium": "Vitality Stadium", "cap": 12357, "manager": "Marco Rose", "tactic": ["4-2-3-1", 1, 1, 1, 0]},
"BRE":{"name": "Brentford", "sh": "Brentford", "lg": "ENG", "tier": 1, "rep": 74, "budget": 27, "col": ["#e30613", "#ffffff", "#111111"], "pat": "stripes", "stadium": "Gtech Community Stadium", "cap": 17250, "manager": "Keith Andrews", "tactic": ["4-4-2", 0, 0, 1, 0]},
"BHA":{"name": "Brighton & Hove Albion", "sh": "Brighton", "lg": "ENG", "tier": 1, "rep": 78, "budget": 35, "col": ["#0057b8", "#ffffff", "#0057b8"], "pat": "stripes", "stadium": "American Express Stadium", "cap": 32176, "manager": "Fabian Hürzeler", "tactic": ["4-2-3-1", 1, 1, 0, 0]},
"CHE":{"name": "Chelsea", "sh": "Chelsea", "lg": "ENG", "tier": 1, "rep": 90, "budget": 73, "col": ["#034694", "#ffffff", "#034694"], "pat": "plain", "stadium": "Stamford Bridge", "cap": 40044, "manager": "Xabi Alonso", "tactic": ["3-4-3", 1, 1, 0, 1]},
"COV":{"name": "Coventry City", "sh": "Coventry", "lg": "ENG", "tier": 1, "rep": 65, "budget": 16, "col": ["#59cbe8", "#ffffff", "#59cbe8"], "pat": "plain", "stadium": "Coventry Building Society Arena", "cap": 32609, "manager": "Frank Lampard", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"CRY":{"name": "Crystal Palace", "sh": "Crystal Palace", "lg": "ENG", "tier": 1, "rep": 75, "budget": 29, "col": ["#1b458f", "#c4122e", "#1b458f"], "pat": "stripes", "stadium": "Selhurst Park", "cap": 25194, "manager": "Thomas Frank", "tactic": ["4-3-3", 0, 1, 1, 0]},
"EVE":{"name": "Everton", "sh": "Everton", "lg": "ENG", "tier": 1, "rep": 77, "budget": 33, "col": ["#003399", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Hill Dickinson Stadium", "cap": 52769, "manager": "David Moyes", "tactic": ["4-2-3-1", -1, 0, 0, 0]},
"FUL":{"name": "Fulham", "sh": "Fulham", "lg": "ENG", "tier": 1, "rep": 73, "budget": 26, "col": ["#ffffff", "#111111", "#111111"], "pat": "plain", "stadium": "Craven Cottage", "cap": 28107, "manager": "Álvaro Arbeloa", "tactic": ["4-3-3", 0, 0, 0, 0]},
"HUL":{"name": "Hull City", "sh": "Hull", "lg": "ENG", "tier": 1, "rep": 64, "budget": 15, "col": ["#f5a12d", "#111111", "#111111"], "pat": "stripes", "stadium": "MKM Stadium", "cap": 24983, "manager": "Sergej Jakirović", "tactic": ["4-2-3-1", 0, 0, 1, 0]},
"IPS":{"name": "Ipswich Town", "sh": "Ipswich", "lg": "ENG", "tier": 1, "rep": 65, "budget": 16, "col": ["#3a64a3", "#ffffff", "#ffffff"], "pat": "sleeves", "stadium": "Portman Road", "cap": 30056, "manager": "Sone Aluko", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"LEE":{"name": "Leeds United", "sh": "Leeds", "lg": "ENG", "tier": 1, "rep": 74, "budget": 27, "col": ["#ffffff", "#1d428a", "#ffffff"], "pat": "plain", "stadium": "Elland Road", "cap": 37633, "manager": "Daniel Farke", "tactic": ["4-3-3", 0, 1, 0, 0]},
"LIV":{"name": "Liverpool", "sh": "Liverpool", "lg": "ENG", "tier": 1, "rep": 94, "budget": 94, "col": ["#c8102e", "#f6eb61", "#c8102e"], "pat": "plain", "stadium": "Anfield", "cap": 61276, "manager": "Andoni Iraola", "tactic": ["4-2-3-1", 1, 1, 1, 0]},
"MCI":{"name": "Manchester City", "sh": "Man City", "lg": "ENG", "tier": 1, "rep": 95, "budget": 100, "col": ["#6cabdd", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Etihad Stadium", "cap": 61038, "manager": "Enzo Maresca", "tactic": ["4-2-3-1", 0, 0, -1, 0]},
"MUN":{"name": "Manchester United", "sh": "Man Utd", "lg": "ENG", "tier": 1, "rep": 90, "budget": 73, "col": ["#da291c", "#111111", "#ffffff"], "pat": "plain", "stadium": "Old Trafford", "cap": 74158, "manager": "Mauricio Pochettino", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"NEW":{"name": "Newcastle United", "sh": "Newcastle", "lg": "ENG", "tier": 1, "rep": 84, "budget": 51, "col": ["#ffffff", "#241f20", "#241f20"], "pat": "stripes", "stadium": "St James' Park", "cap": 52729, "manager": "Matthias Jaissle", "tactic": ["4-4-2", 1, 1, 1, 0]},
"NFO":{"name": "Nottingham Forest", "sh": "Nott'm Forest", "lg": "ENG", "tier": 1, "rep": 77, "budget": 33, "col": ["#dd0000", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "City Ground", "cap": 31212, "manager": "Oliver Glasner", "tactic": ["3-4-3", 0, 1, 1, 0]},
"SUN":{"name": "Sunderland", "sh": "Sunderland", "lg": "ENG", "tier": 1, "rep": 73, "budget": 26, "col": ["#eb172b", "#ffffff", "#111111"], "pat": "stripes", "stadium": "Stadium of Light", "cap": 48095, "manager": "Régis Le Bris", "tactic": ["4-3-3", -1, 0, 0, 0]},
"TOT":{"name": "Tottenham Hotspur", "sh": "Tottenham", "lg": "ENG", "tier": 1, "rep": 86, "budget": 57, "col": ["#ffffff", "#132257", "#132257"], "pat": "plain", "stadium": "Tottenham Hotspur Stadium", "cap": 62850, "manager": "Roberto De Zerbi", "tactic": ["4-2-3-1", 1, 1, -1, 0]},
"ALA":{"name": "Alavés", "sh": "Alavés", "lg": "ESP", "tier": 1, "rep": 70, "budget": 21, "col": ["#0761af", "#ffffff", "#0761af"], "pat": "stripes", "stadium": "Mendizorrotza", "cap": 19840, "manager": "Quique Sánchez Flores", "tactic": ["4-4-2", -1, 0, 1, 0]},
"ATH":{"name": "Athletic Bilbao", "sh": "Athletic", "lg": "ESP", "tier": 1, "rep": 82, "budget": 45, "col": ["#ee2523", "#ffffff", "#111111"], "pat": "stripes", "stadium": "San Mamés", "cap": 53289, "manager": "Edin Terzić", "tactic": ["4-2-3-1", 1, 1, 1, 1]},
"ATM":{"name": "Atlético Madrid", "sh": "Atlético", "lg": "ESP", "tier": 1, "rep": 90, "budget": 73, "col": ["#cb3524", "#ffffff", "#262e62"], "pat": "stripes", "stadium": "Riyadh Air Metropolitano", "cap": 70813, "manager": "Diego Simeone", "tactic": ["4-4-2", 0, 0, 0, 0]},
"BAR":{"name": "Barcelona", "sh": "Barcelona", "lg": "ESP", "tier": 1, "rep": 97, "budget": 113, "col": ["#a50044", "#004d98", "#004d98"], "pat": "stripes", "stadium": "Spotify Camp Nou", "cap": 62652, "manager": "Hansi Flick", "tactic": ["4-2-3-1", 1, 1, -1, 1]},
"BET":{"name": "Real Betis", "sh": "Betis", "lg": "ESP", "tier": 1, "rep": 81, "budget": 42, "col": ["#00954c", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "La Cartuja", "cap": 70000, "manager": "Manuel Pellegrini", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"CEL":{"name": "Celta Vigo", "sh": "Celta", "lg": "ESP", "tier": 1, "rep": 76, "budget": 31, "col": ["#8ac3ee", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Balaídos", "cap": 24870, "manager": "Claudio Giráldez", "tactic": ["3-4-3", 0, 1, -1, 0]},
"DEP":{"name": "Deportivo La Coruña", "sh": "Deportivo", "lg": "ESP", "tier": 1, "rep": 68, "budget": 19, "col": ["#0072ce", "#ffffff", "#0072ce"], "pat": "stripes", "stadium": "Riazor", "cap": 32660, "manager": "Antonio Hidalgo", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"ELC":{"name": "Elche", "sh": "Elche", "lg": "ESP", "tier": 1, "rep": 67, "budget": 18, "col": ["#ffffff", "#05642c", "#ffffff"], "pat": "hoop", "stadium": "Martínez Valero", "cap": 31388, "manager": "Eduardo Coudet", "tactic": ["3-5-2", 0, 0, -1, 0]},
"ESY":{"name": "Espanyol", "sh": "Espanyol", "lg": "ESP", "tier": 1, "rep": 72, "budget": 24, "col": ["#007fc8", "#ffffff", "#007fc8"], "pat": "stripes", "stadium": "Cornellà-El Prat", "cap": 37776, "manager": "Eder Sarabia", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"GET":{"name": "Getafe", "sh": "Getafe", "lg": "ESP", "tier": 1, "rep": 70, "budget": 21, "col": ["#005999", "#ffffff", "#005999"], "pat": "plain", "stadium": "Coliseum", "cap": 16500, "manager": "José Bordalás", "tactic": ["5-3-2", -1, 0, 1, 0]},
"LEV":{"name": "Levante", "sh": "Levante", "lg": "ESP", "tier": 1, "rep": 68, "budget": 19, "col": ["#b4053f", "#005ca5", "#005ca5"], "pat": "stripes", "stadium": "Ciutat de València", "cap": 26354, "manager": "Luís Castro", "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"MGA":{"name": "Málaga", "sh": "Málaga", "lg": "ESP", "tier": 1, "rep": 64, "budget": 15, "col": ["#6cace4", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "La Rosaleda", "cap": 30044, "manager": "Paco López", "tactic": ["4-4-2", 0, 0, 0, 0]},
"OSA":{"name": "Osasuna", "sh": "Osasuna", "lg": "ESP", "tier": 1, "rep": 72, "budget": 24, "col": ["#d91a21", "#0a346f", "#0a346f"], "pat": "plain", "stadium": "El Sadar", "cap": 23576, "manager": "Jagoba Arrasate", "tactic": ["4-3-3", 0, 0, 1, 0]},
"RAC":{"name": "Racing Santander", "sh": "Racing", "lg": "ESP", "tier": 1, "rep": 65, "budget": 16, "col": ["#ffffff", "#00863d", "#111111"], "pat": "plain", "stadium": "El Sardinero", "cap": 22308, "manager": "José Alberto", "tactic": ["4-2-3-1", 1, 1, 0, 0]},
"RAY":{"name": "Rayo Vallecano", "sh": "Rayo", "lg": "ESP", "tier": 1, "rep": 74, "budget": 27, "col": ["#ffffff", "#e53027", "#ffffff"], "pat": "sash", "stadium": "Vallecas", "cap": 14708, "manager": "Beñat San José", "tactic": ["4-2-3-1", 1, 1, 0, 0]},
"RMA":{"name": "Real Madrid", "sh": "Real Madrid", "lg": "ESP", "tier": 1, "rep": 98, "budget": 120, "col": ["#ffffff", "#febe10", "#ffffff"], "pat": "plain", "stadium": "Santiago Bernabéu", "cap": 83186, "manager": "José Mourinho", "tactic": ["4-2-3-1", 0, 0, 1, 0]},
"RSO":{"name": "Real Sociedad", "sh": "Real Sociedad", "lg": "ESP", "tier": 1, "rep": 80, "budget": 39, "col": ["#0067b1", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "Reale Arena", "cap": 39313, "manager": "Pellegrino Matarazzo", "tactic": ["4-3-3", 0, 1, 0, 0]},
"SEV":{"name": "Sevilla", "sh": "Sevilla", "lg": "ESP", "tier": 1, "rep": 79, "budget": 37, "col": ["#ffffff", "#d81022", "#ffffff"], "pat": "sleeves", "stadium": "Ramón Sánchez-Pizjuán", "cap": 43883, "manager": "Luis García", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"VAL":{"name": "Valencia", "sh": "Valencia", "lg": "ESP", "tier": 1, "rep": 77, "budget": 33, "col": ["#ffffff", "#f18e00", "#111111"], "pat": "plain", "stadium": "Mestalla", "cap": 49430, "manager": "Javier Aguirre", "tactic": ["4-4-2", -1, 0, 0, 0]},
"VIL":{"name": "Villarreal", "sh": "Villarreal", "lg": "ESP", "tier": 1, "rep": 82, "budget": 45, "col": ["#ffe667", "#005187", "#ffe667"], "pat": "plain", "stadium": "Estadio de la Cerámica", "cap": 23008, "manager": "Iñigo Pérez", "tactic": ["4-4-2", 1, 0, 0, 0]},
"ATA":{"name": "Atalanta", "sh": "Atalanta", "lg": "ITA", "tier": 1, "rep": 84, "budget": 51, "col": ["#1e71b8", "#111111", "#111111"], "pat": "stripes", "stadium": "New Balance Arena", "cap": 23439, "manager": "Maurizio Sarri", "tactic": ["4-3-3", 1, 0, -1, 0]},
"BOL":{"name": "Bologna", "sh": "Bologna", "lg": "ITA", "tier": 1, "rep": 80, "budget": 39, "col": ["#a21c26", "#1a2f48", "#ffffff"], "pat": "stripes", "stadium": "Renato Dall'Ara", "cap": 38279, "manager": "Raffaele Palladino", "tactic": ["3-4-2-1", 0, 1, 0, 0]},
"CAG":{"name": "Cagliari", "sh": "Cagliari", "lg": "ITA", "tier": 1, "rep": 70, "budget": 21, "col": ["#b01028", "#002350", "#002350"], "pat": "halves", "stadium": "Unipol Domus", "cap": 16416, "manager": "Fabio Pisacane", "tactic": ["3-5-2", -1, 0, 0, 0]},
"COM":{"name": "Como", "sh": "Como", "lg": "ITA", "tier": 1, "rep": 81, "budget": 42, "col": ["#003da5", "#ffffff", "#003da5"], "pat": "plain", "stadium": "Giuseppe Sinigaglia", "cap": 13602, "manager": "Cesc Fàbregas", "tactic": ["4-2-3-1", 1, 1, -1, 0]},
"FIO":{"name": "Fiorentina", "sh": "Fiorentina", "lg": "ITA", "tier": 1, "rep": 78, "budget": 35, "col": ["#482e92", "#ffffff", "#482e92"], "pat": "plain", "stadium": "Artemio Franchi", "cap": 43118, "manager": "Paolo Vanoli", "tactic": ["3-5-2", 0, 0, 0, 0]},
"FRO":{"name": "Frosinone", "sh": "Frosinone", "lg": "ITA", "tier": 1, "rep": 63, "budget": 14, "col": ["#ffde00", "#004292", "#004292"], "pat": "plain", "stadium": "Benito Stirpe", "cap": 16227, "manager": "Massimiliano Alvini", "tactic": ["4-3-3", 0, 1, 1, 0]},
"GEN":{"name": "Genoa", "sh": "Genoa", "lg": "ITA", "tier": 1, "rep": 72, "budget": 24, "col": ["#ad1919", "#00285e", "#00285e"], "pat": "halves", "stadium": "Luigi Ferraris", "cap": 33205, "manager": "Daniele De Rossi", "tactic": ["3-5-2", -1, 0, 0, 0]},
"INT":{"name": "Inter Milan", "sh": "Inter", "lg": "ITA", "tier": 1, "rep": 94, "budget": 94, "col": ["#0068a8", "#111111", "#111111"], "pat": "stripes", "stadium": "San Siro", "cap": 75710, "manager": "Cristian Chivu", "tactic": ["3-5-2", 1, 1, 0, 0]},
"JUV":{"name": "Juventus", "sh": "Juventus", "lg": "ITA", "tier": 1, "rep": 90, "budget": 73, "col": ["#ffffff", "#111111", "#ffffff"], "pat": "stripes", "stadium": "Allianz Stadium", "cap": 41507, "manager": "Luciano Spalletti", "tactic": ["3-4-2-1", 1, 1, 0, 0]},
"LAZ":{"name": "Lazio", "sh": "Lazio", "lg": "ITA", "tier": 1, "rep": 80, "budget": 39, "col": ["#87d8f7", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Stadio Olimpico", "cap": 70634, "manager": "Gennaro Gattuso", "tactic": ["4-3-3", 0, 1, 1, 0]},
"LEC":{"name": "Lecce", "sh": "Lecce", "lg": "ITA", "tier": 1, "rep": 66, "budget": 17, "col": ["#ffd400", "#db2b30", "#0058a3"], "pat": "stripes", "stadium": "Via del Mare", "cap": 30354, "manager": "Antonio Calabro", "tactic": ["4-3-3", -1, 0, 1, 0]},
"MIL":{"name": "AC Milan", "sh": "AC Milan", "lg": "ITA", "tier": 1, "rep": 90, "budget": 73, "col": ["#c8102e", "#111111", "#ffffff"], "pat": "stripes", "stadium": "San Siro", "cap": 75710, "manager": "Rúben Amorim", "tactic": ["3-4-2-1", 0, 1, 0, 0]},
"MZA":{"name": "Monza", "sh": "Monza", "lg": "ITA", "tier": 1, "rep": 66, "budget": 17, "col": ["#e4002b", "#ffffff", "#e4002b"], "pat": "plain", "stadium": "Brianteo", "cap": 17102, "manager": "Ivan Jurić", "tactic": ["3-4-2-1", 0, 1, 0, 0]},
"NAP":{"name": "Napoli", "sh": "Napoli", "lg": "ITA", "tier": 1, "rep": 90, "budget": 73, "col": ["#12a0d7", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Diego Armando Maradona", "cap": 54732, "manager": "Massimiliano Allegri", "tactic": ["4-3-3", -1, 0, 0, 0]},
"PAR":{"name": "Parma", "sh": "Parma", "lg": "ITA", "tier": 1, "rep": 69, "budget": 20, "col": ["#ffffff", "#1b4094", "#111111"], "pat": "cross", "stadium": "Ennio Tardini", "cap": 22352, "manager": "Alberto Gilardino", "tactic": ["3-5-2", -1, 0, 0, 0]},
"ROM":{"name": "Roma", "sh": "Roma", "lg": "ITA", "tier": 1, "rep": 85, "budget": 54, "col": ["#8e1f2f", "#f0bc42", "#8e1f2f"], "pat": "plain", "stadium": "Stadio Olimpico", "cap": 70634, "manager": "Gian Piero Gasperini", "tactic": ["3-4-2-1", 1, 1, 0, 0]},
"SAS":{"name": "Sassuolo", "sh": "Sassuolo", "lg": "ITA", "tier": 1, "rep": 72, "budget": 24, "col": ["#00a752", "#111111", "#111111"], "pat": "stripes", "stadium": "Mapei Stadium", "cap": 21515, "manager": "Roberto D'Aversa", "tactic": ["4-3-3", 0, 0, 0, 0]},
"TOR":{"name": "Torino", "sh": "Torino", "lg": "ITA", "tier": 1, "rep": 72, "budget": 24, "col": ["#8a1e03", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Olimpico Grande Torino", "cap": 28177, "manager": "Ignazio Abate", "tactic": ["3-5-2", 0, 0, 0, 0]},
"UDI":{"name": "Udinese", "sh": "Udinese", "lg": "ITA", "tier": 1, "rep": 72, "budget": 24, "col": ["#ffffff", "#111111", "#111111"], "pat": "halves", "stadium": "Bluenergy Stadium", "cap": 25132, "manager": "Paolo Zanetti", "tactic": ["3-5-2", -1, 0, 1, 0]},
"VEN":{"name": "Venezia", "sh": "Venezia", "lg": "ITA", "tier": 1, "rep": 67, "budget": 18, "col": ["#111111", "#f58220", "#111111"], "pat": "plain", "stadium": "Pier Luigi Penzo", "cap": 12048, "manager": "Davide Nicola", "tactic": ["3-5-2", 0, 0, 0, 0]},
"AUG":{"name": "FC Augsburg", "sh": "Augsburg", "lg": "GER", "tier": 1, "rep": 72, "budget": 24, "col": ["#ffffff", "#ba3733", "#ffffff"], "pat": "plain", "stadium": "WWK Arena", "cap": 30660, "manager": "Manuel Baum", "tactic": ["3-4-2-1", 0, 0, 0, 0]},
"UNB":{"name": "Union Berlin", "sh": "Union Berlin", "lg": "GER", "tier": 1, "rep": 72, "budget": 24, "col": ["#eb1923", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "An der Alten Försterei", "cap": 22012, "manager": "Jess Thorup", "tactic": ["3-4-2-1", -1, 0, 1, 0]},
"BRM":{"name": "Werder Bremen", "sh": "Bremen", "lg": "GER", "tier": 1, "rep": 74, "budget": 27, "col": ["#1d9053", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Weserstadion", "cap": 42100, "manager": "Daniel Thioune", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"BVB":{"name": "Borussia Dortmund", "sh": "Dortmund", "lg": "GER", "tier": 1, "rep": 89, "budget": 69, "col": ["#fde100", "#111111", "#111111"], "pat": "plain", "stadium": "Signal Iduna Park", "cap": 81365, "manager": "Niko Kovač", "tactic": ["3-4-2-1", 1, 1, 0, 0]},
"ELV":{"name": "SV Elversberg", "sh": "Elversberg", "lg": "GER", "tier": 1, "rep": 62, "budget": 13, "col": ["#ffffff", "#111111", "#111111"], "pat": "stripes", "stadium": "Waldstadion Kaiserlinde", "cap": 10000, "manager": "Vincent Wagner", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"SGE":{"name": "Eintracht Frankfurt", "sh": "Frankfurt", "lg": "GER", "tier": 1, "rep": 82, "budget": 45, "col": ["#111111", "#e1000f", "#111111"], "pat": "stripes", "stadium": "Deutsche Bank Park", "cap": 59500, "manager": "Adi Hütter", "tactic": ["4-2-3-1", 1, 1, 1, 0]},
"SCF":{"name": "SC Freiburg", "sh": "Freiburg", "lg": "GER", "tier": 1, "rep": 79, "budget": 37, "col": ["#e2001a", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Europa-Park Stadion", "cap": 34700, "manager": "Julian Schuster", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"HSV":{"name": "Hamburger SV", "sh": "Hamburg", "lg": "GER", "tier": 1, "rep": 73, "budget": 26, "col": ["#ffffff", "#0a3f86", "#da1e2d"], "pat": "plain", "stadium": "Volksparkstadion", "cap": 57000, "manager": "Merlin Polzin", "tactic": ["3-4-3", 0, 1, 0, 0]},
"TSG":{"name": "TSG Hoffenheim", "sh": "Hoffenheim", "lg": "GER", "tier": 1, "rep": 76, "budget": 31, "col": ["#1961b5", "#ffffff", "#1961b5"], "pat": "plain", "stadium": "PreZero Arena", "cap": 30150, "manager": "Christian Ilzer", "tactic": ["4-2-3-1", 1, 1, 1, 0]},
"KOE":{"name": "1. FC Köln", "sh": "Köln", "lg": "GER", "tier": 1, "rep": 72, "budget": 24, "col": ["#ffffff", "#ed1c24", "#ffffff"], "pat": "plain", "stadium": "RheinEnergieStadion", "cap": 49698, "manager": "René Wagner", "tactic": ["3-4-3", 0, 1, 0, 1]},
"RBL":{"name": "RB Leipzig", "sh": "Leipzig", "lg": "GER", "tier": 1, "rep": 85, "budget": 54, "col": ["#ffffff", "#dd0741", "#dd0741"], "pat": "plain", "stadium": "Red Bull Arena", "cap": 47800, "manager": "Martín Demichelis", "tactic": ["4-3-3", 1, 1, 1, 0]},
"B04":{"name": "Bayer Leverkusen", "sh": "Leverkusen", "lg": "GER", "tier": 1, "rep": 87, "budget": 61, "col": ["#e32221", "#111111", "#111111"], "pat": "plain", "stadium": "BayArena", "cap": 30210, "manager": "Carles Martínez Novell", "tactic": ["3-4-2-1", 1, 1, -1, 0]},
"M05":{"name": "Mainz 05", "sh": "Mainz", "lg": "GER", "tier": 1, "rep": 74, "budget": 27, "col": ["#c3141e", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "MEWA Arena", "cap": 33305, "manager": "Urs Fischer", "tactic": ["3-5-2", -1, 0, 1, 0]},
"BMG":{"name": "Mönchengladbach", "sh": "Gladbach", "lg": "GER", "tier": 1, "rep": 75, "budget": 29, "col": ["#ffffff", "#009a44", "#ffffff"], "pat": "plain", "stadium": "Borussia-Park", "cap": 54057, "manager": "Alexander Blessin", "tactic": ["3-4-2-1", 0, 0, 0, 0]},
"FCB":{"name": "Bayern Munich", "sh": "Bayern", "lg": "GER", "tier": 1, "rep": 97, "budget": 113, "col": ["#dc052d", "#ffffff", "#dc052d"], "pat": "plain", "stadium": "Allianz Arena", "cap": 75000, "manager": "Vincent Kompany", "tactic": ["4-2-3-1", 1, 1, 0, 1]},
"SCP":{"name": "SC Paderborn", "sh": "Paderborn", "lg": "GER", "tier": 1, "rep": 62, "budget": 13, "col": ["#005ca9", "#111111", "#111111"], "pat": "plain", "stadium": "Home Deluxe Arena", "cap": 15000, "manager": "Ralf Kettemann", "tactic": ["3-4-2-1", 1, 1, 0, 0]},
"S04":{"name": "Schalke 04", "sh": "Schalke", "lg": "GER", "tier": 1, "rep": 70, "budget": 21, "col": ["#004d9d", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Veltins-Arena", "cap": 62271, "manager": "Miron Muslić", "tactic": ["3-4-3", -1, 1, 1, 0]},
"VFB":{"name": "VfB Stuttgart", "sh": "Stuttgart", "lg": "GER", "tier": 1, "rep": 82, "budget": 45, "col": ["#ffffff", "#e32219", "#ffffff"], "pat": "hoop", "stadium": "MHPArena", "cap": 60058, "manager": "Sebastian Hoeneß", "tactic": ["4-2-3-1", 1, 1, -1, 0]},
"ANG":{"name": "Angers", "sh": "Angers", "lg": "FRA", "tier": 1, "rep": 64, "budget": 15, "col": ["#111111", "#ffffff", "#111111"], "pat": "stripes", "stadium": "Raymond Kopa", "cap": 19800, "manager": "Stéphane Gilli", "tactic": ["4-4-2", -1, 0, 0, 0]},
"AUX":{"name": "Auxerre", "sh": "Auxerre", "lg": "FRA", "tier": 1, "rep": 67, "budget": 18, "col": ["#ffffff", "#0055a4", "#ffffff"], "pat": "plain", "stadium": "Abbé-Deschamps", "cap": 17897, "manager": "Will Still", "tactic": ["3-4-2-1", -1, 0, 1, 0]},
"BRS":{"name": "Brest", "sh": "Brest", "lg": "FRA", "tier": 1, "rep": 72, "budget": 24, "col": ["#ed1c24", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Francis-Le Blé", "cap": 15220, "manager": "Julien Lachuer", "tactic": ["4-3-3", 0, 1, 1, 0]},
"HAC":{"name": "Le Havre", "sh": "Le Havre", "lg": "FRA", "tier": 1, "rep": 65, "budget": 16, "col": ["#87ceeb", "#00205b", "#00205b"], "pat": "plain", "stadium": "Stade Océane", "cap": 25181, "manager": "Didier Digard", "tactic": ["4-3-3", -1, 0, 0, 0]},
"LEM":{"name": "Le Mans", "sh": "Le Mans", "lg": "FRA", "tier": 1, "rep": 60, "budget": 11, "col": ["#e2001a", "#ffd500", "#e2001a"], "pat": "plain", "stadium": "Marie-Marvingt", "cap": 25064, "manager": "Patrick Videira", "tactic": ["3-5-2", 0, 0, 0, 0]},
"RCL":{"name": "Lens", "sh": "Lens", "lg": "FRA", "tier": 1, "rep": 79, "budget": 37, "col": ["#fff200", "#ed1c24", "#111111"], "pat": "stripes", "stadium": "Bollaert-Delelis", "cap": 38223, "manager": "Yannick Cahuzac", "tactic": ["3-4-2-1", 1, 1, 1, 0]},
"LIL":{"name": "Lille", "sh": "Lille", "lg": "FRA", "tier": 1, "rep": 81, "budget": 42, "col": ["#e01e13", "#20325f", "#20325f"], "pat": "plain", "stadium": "Pierre-Mauroy", "cap": 50186, "manager": "Davide Ancelotti", "tactic": ["4-2-3-1", 0, 1, 0, 0]},
"LOR":{"name": "Lorient", "sh": "Lorient", "lg": "FRA", "tier": 1, "rep": 68, "budget": 19, "col": ["#f58113", "#111111", "#111111"], "pat": "plain", "stadium": "Stade du Moustoir", "cap": 18110, "manager": "Alexandre Dujeux", "tactic": ["3-4-2-1", 0, 0, 1, 0]},
"OL":{"name": "Lyon", "sh": "Lyon", "lg": "FRA", "tier": 1, "rep": 82, "budget": 45, "col": ["#ffffff", "#14387f", "#ffffff"], "pat": "hoop", "stadium": "Groupama Stadium", "cap": 59186, "manager": "Paulo Fonseca", "tactic": ["4-2-3-1", 1, 1, -1, 0]},
"OM":{"name": "Marseille", "sh": "Marseille", "lg": "FRA", "tier": 1, "rep": 84, "budget": 51, "col": ["#ffffff", "#2faee0", "#ffffff"], "pat": "plain", "stadium": "Vélodrome", "cap": 67394, "manager": "Bruno Genesio", "tactic": ["4-2-3-1", 1, 1, 0, 0]},
"ASM":{"name": "Monaco", "sh": "Monaco", "lg": "FRA", "tier": 1, "rep": 82, "budget": 45, "col": ["#e51b22", "#ffffff", "#e51b22"], "pat": "halves", "stadium": "Louis II", "cap": 16360, "manager": "Filipe Luís", "tactic": ["4-2-3-1", 1, 1, 0, 0]},
"NIC":{"name": "Nice", "sh": "Nice", "lg": "FRA", "tier": 1, "rep": 75, "budget": 29, "col": ["#c8102e", "#111111", "#111111"], "pat": "stripes", "stadium": "Allianz Riviera", "cap": 36178, "manager": "Olivier Pantaloni", "tactic": ["3-4-3", 0, 0, 0, 0]},
"PFC":{"name": "Paris FC", "sh": "Paris FC", "lg": "FRA", "tier": 1, "rep": 74, "budget": 27, "col": ["#0f1f4b", "#6cc5e9", "#0f1f4b"], "pat": "plain", "stadium": "Jean-Bouin", "cap": 20000, "manager": "Liam Rosenior", "tactic": ["4-2-3-1", 0, 1, -1, 0]},
"PSG":{"name": "Paris Saint-Germain", "sh": "PSG", "lg": "FRA", "tier": 1, "rep": 97, "budget": 113, "col": ["#004170", "#da291c", "#004170"], "pat": "band", "stadium": "Parc des Princes", "cap": 47926, "manager": "Luis Enrique", "tactic": ["4-3-3", 1, 1, -1, 1]},
"REN":{"name": "Rennes", "sh": "Rennes", "lg": "FRA", "tier": 1, "rep": 79, "budget": 37, "col": ["#e23b2e", "#111111", "#111111"], "pat": "plain", "stadium": "Roazhon Park", "cap": 29778, "manager": "Franck Haise", "tactic": ["3-4-2-1", 0, 1, 0, 0]},
"STR":{"name": "Strasbourg", "sh": "Strasbourg", "lg": "FRA", "tier": 1, "rep": 78, "budget": 35, "col": ["#009fe3", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "La Meinau", "cap": 32000, "manager": "Hugo Oliveira", "tactic": ["3-4-2-1", 1, 1, -1, 0]},
"TFC":{"name": "Toulouse", "sh": "Toulouse", "lg": "FRA", "tier": 1, "rep": 73, "budget": 26, "col": ["#582c83", "#ffffff", "#582c83"], "pat": "plain", "stadium": "Stadium de Toulouse", "cap": 33150, "manager": "Jens Berthel Askou", "tactic": ["3-4-3", 0, 1, 1, 0]},
"TRO":{"name": "Troyes", "sh": "Troyes", "lg": "FRA", "tier": 1, "rep": 61, "budget": 12, "col": ["#0a5aa8", "#ffffff", "#0a5aa8"], "pat": "plain", "stadium": "Stade de l'Aube", "cap": 21877, "manager": "Stéphane Dumont", "tactic": ["4-3-3", 0, 0, 0, 0]},
"WHU":{"name": "West Ham United", "sh": "West Ham", "lg": "ENG", "tier": 2, "rep": 74, "budget": 27, "col": ["#7a263a", "#1bb1e7", "#ffffff"], "pat": "sleeves", "stadium": "London Stadium", "cap": 62500, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"WOL":{"name": "Wolverhampton Wanderers", "sh": "Wolves", "lg": "ENG", "tier": 2, "rep": 69, "budget": 20, "col": ["#fdb913", "#231f20", "#231f20"], "pat": "plain", "stadium": "Molineux", "cap": 31750, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"BUR":{"name": "Burnley", "sh": "Burnley", "lg": "ENG", "tier": 2, "rep": 65, "budget": 16, "col": ["#6c1d45", "#99d6ea", "#ffffff"], "pat": "sleeves", "stadium": "Turf Moor", "cap": 21944, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"SOU":{"name": "Southampton", "sh": "Southampton", "lg": "ENG", "tier": 2, "rep": 66, "budget": 17, "col": ["#d71920", "#ffffff", "#111111"], "pat": "stripes", "stadium": "St Mary's", "cap": 32384, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"MID":{"name": "Middlesbrough", "sh": "Middlesbrough", "lg": "ENG", "tier": 2, "rep": 63, "budget": 14, "col": ["#e11b22", "#ffffff", "#e11b22"], "pat": "plain", "stadium": "Riverside", "cap": 34742, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"SHU":{"name": "Sheffield United", "sh": "Sheff Utd", "lg": "ENG", "tier": 2, "rep": 63, "budget": 14, "col": ["#ee2737", "#ffffff", "#111111"], "pat": "stripes", "stadium": "Bramall Lane", "cap": 32050, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"GIR":{"name": "Girona", "sh": "Girona", "lg": "ESP", "tier": 2, "rep": 72, "budget": 24, "col": ["#cd2534", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "Montilivi", "cap": 14624, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"MLL":{"name": "Mallorca", "sh": "Mallorca", "lg": "ESP", "tier": 2, "rep": 70, "budget": 21, "col": ["#e20613", "#111111", "#111111"], "pat": "plain", "stadium": "Son Moix", "cap": 23142, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"OVI":{"name": "Real Oviedo", "sh": "Oviedo", "lg": "ESP", "tier": 2, "rep": 64, "budget": 15, "col": ["#0047ab", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Carlos Tartiere", "cap": 30500, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"ALM":{"name": "Almería", "sh": "Almería", "lg": "ESP", "tier": 2, "rep": 64, "budget": 15, "col": ["#ee1119", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "Mediterráneo", "cap": 17400, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"LPA":{"name": "Las Palmas", "sh": "Las Palmas", "lg": "ESP", "tier": 2, "rep": 65, "budget": 16, "col": ["#ffe400", "#0055a5", "#0055a5"], "pat": "plain", "stadium": "Gran Canaria", "cap": 32400, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"LEG":{"name": "Leganés", "sh": "Leganés", "lg": "ESP", "tier": 2, "rep": 63, "budget": 14, "col": ["#ffffff", "#0a5cab", "#ffffff"], "pat": "stripes", "stadium": "Butarque", "cap": 12450, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"WOB":{"name": "VfL Wolfsburg", "sh": "Wolfsburg", "lg": "GER", "tier": 2, "rep": 73, "budget": 26, "col": ["#65b32e", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Volkswagen Arena", "cap": 28917, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"HDH":{"name": "1. FC Heidenheim", "sh": "Heidenheim", "lg": "GER", "tier": 2, "rep": 66, "budget": 17, "col": ["#e2001a", "#004b9b", "#004b9b"], "pat": "plain", "stadium": "Voith-Arena", "cap": 15000, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"STP":{"name": "FC St. Pauli", "sh": "St. Pauli", "lg": "GER", "tier": 2, "rep": 67, "budget": 18, "col": ["#624839", "#ffffff", "#624839"], "pat": "plain", "stadium": "Millerntor", "cap": 29546, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"BSC":{"name": "Hertha BSC", "sh": "Hertha", "lg": "GER", "tier": 2, "rep": 66, "budget": 17, "col": ["#005ca9", "#ffffff", "#ffffff"], "pat": "stripes", "stadium": "Olympiastadion", "cap": 74475, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"H96":{"name": "Hannover 96", "sh": "Hannover", "lg": "GER", "tier": 2, "rep": 64, "budget": 15, "col": ["#c8102e", "#111111", "#111111"], "pat": "plain", "stadium": "Heinz von Heiden Arena", "cap": 49000, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"FCN":{"name": "Nantes", "sh": "Nantes", "lg": "FRA", "tier": 2, "rep": 70, "budget": 21, "col": ["#ffe600", "#00843d", "#ffe600"], "pat": "plain", "stadium": "La Beaujoire", "cap": 35322, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"MET":{"name": "Metz", "sh": "Metz", "lg": "FRA", "tier": 2, "rep": 65, "budget": 16, "col": ["#6e0f12", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Saint-Symphorien", "cap": 28786, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"STE":{"name": "Saint-Étienne", "sh": "St-Étienne", "lg": "FRA", "tier": 2, "rep": 67, "budget": 18, "col": ["#009639", "#ffffff", "#ffffff"], "pat": "plain", "stadium": "Geoffroy-Guichard", "cap": 41965, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"MHS":{"name": "Montpellier", "sh": "Montpellier", "lg": "FRA", "tier": 2, "rep": 64, "budget": 15, "col": ["#1b2c5b", "#f05a22", "#1b2c5b"], "pat": "band", "stadium": "La Mosson", "cap": 32900, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"SDR":{"name": "Reims", "sh": "Reims", "lg": "FRA", "tier": 2, "rep": 66, "budget": 17, "col": ["#ee2223", "#ffffff", "#ffffff"], "pat": "sleeves", "stadium": "Auguste-Delaune", "cap": 21029, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"PIS":{"name": "Pisa", "sh": "Pisa", "lg": "ITA", "tier": 2, "rep": 64, "budget": 15, "col": ["#1e3a78", "#111111", "#111111"], "pat": "stripes", "stadium": "Arena Garibaldi", "cap": 12508, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"CRE":{"name": "Cremonese", "sh": "Cremonese", "lg": "ITA", "tier": 2, "rep": 65, "budget": 16, "col": ["#e2001a", "#9d9d9c", "#9d9d9c"], "pat": "stripes", "stadium": "Giovanni Zini", "cap": 15191, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"VER":{"name": "Hellas Verona", "sh": "Verona", "lg": "ITA", "tier": 2, "rep": 67, "budget": 18, "col": ["#002d6c", "#ffd500", "#002d6c"], "pat": "plain", "stadium": "Bentegodi", "cap": 39211, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"PAL":{"name": "Palermo", "sh": "Palermo", "lg": "ITA", "tier": 2, "rep": 65, "budget": 16, "col": ["#f4a6c0", "#111111", "#111111"], "pat": "plain", "stadium": "Renzo Barbera", "cap": 36365, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"EMP":{"name": "Empoli", "sh": "Empoli", "lg": "ITA", "tier": 2, "rep": 64, "budget": 15, "col": ["#00579c", "#ffffff", "#00579c"], "pat": "plain", "stadium": "Carlo Castellani", "cap": 16800, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]},
"SAM":{"name": "Sampdoria", "sh": "Sampdoria", "lg": "ITA", "tier": 2, "rep": 65, "budget": 16, "col": ["#1b5497", "#ffffff", "#ffffff"], "pat": "band", "stadium": "Luigi Ferraris", "cap": 33205, "manager": null, "tactic": ["4-2-3-1", 0, 0, 0, 0]}
};
const SQUADS={
"ARS":`
Gabriel|CB|28|89|89|64,44,64,66,91,84,71,89|L|2|2|190|Brazil|51023
David Raya|GK|30|88|88|58,42,75,36,28,43,40,20|R|3|1|183|Spain|23034
Declan Rice|DM/CM|27|88|89|72,75,86,81,85,84,94,81|R|3|3|188|England|13112
William Saliba|CB|25|88|90|77,41,68,73,90,82,72,85|R|3|2|193|France|41014
Bukayo Saka|RW|24|87|89|80,82,85,87,60,73,83,49|L|4|3|178|England|51020
Martin Ødegaard|CM/AM|27|86|87|66,78,88,87,66,63,77,55|L|2|5|178|Norway|1a401
Viktor Gyökeres|ST|28|86|86|81,87,72,78,44,87,78,81|R|4|3|189|Sweden|02414
Bruno Guimarães|CM/DM|28|86|86|59,75,85,84,80,80,90,76|R|3|3|181|Brazil|31012
Ezri Konsa|CB|28|84|84|71,55,72,75,86,80,79,82|R|3|2|185|England|51012
Eberechi Eze|AM/LW/CM|28|84|84|74,80,82,87,57,68,76,56|R|4|4|178|England|59011
Zubimendi|DM/CM|27|84|85|65,71,82,80,80,75,85,74|R|4|3|180|Spain|22012
Jurriën Timber|RB/LB/CB|25|84|86|76,48,76,78,83,78,79,78|R|3|3|179|Holland|41013
Piero Hincapié|LB/CB|24|84|86|82,48,71,72,84,81,81,79|L|2|3|184|Ecuador|32012
Mikel Merino|CM/ST/AM|30|83|83|52,79,80,79,81,79,77,87|L|3|3|189|Spain|12012
Christos Tzolis|LW|24|82|83|82,80,79,83,38,71,85,68|R|4|4|179|Greece|2a302
Riccardo Calafiori|LB/CB/CM|24|82|84|72,68,76,77,80,78,80,80|L|5|3|188|Italy|13313
Benjamin White|RB/RW|28|81|81|68,49,75,75,81,77,71,78|R|4|2|185|England|2a111
Kai Havertz|ST/AM/CM|27|81|82|69,79,77,80,48,72,75,81|L|4|4|193|Germany|1a101
Noni Madueke|RW|24|80|82|88,75,74,83,45,69,73,55|L|3|4|181|England|51022
Kepa|GK|31|78|78|47,36,71,26,20,55,40,15|R|4|1|189|Spain|16004
Cristhian Mosquera|CB/RB|22|78|83|74,48,65,66,79,77,79,77|R|3|2|191|Spain|51011
Myles Lewis-Skelly|LB/DM/CM|19|78|92|71,60,75,77,76,77,72,73|L|3|3|178|England|41012
Illan Meslier|GK|26|71|72|38,31,59,28,22,51,40,15|L|3|1|196|France|13110
Tommy Setford|GK|20|63|71|40,27,49,12,9,49,40,13|R|2|1|185|England|02401`,
"AVL":`
Boubacar Kamara|DM/CM|26|84|85|64,56,78,78,83,78,78,72|R|3|3|184|France|41010
John McGinn|RW/LW/AM|31|83|83|69,80,81,82,78,84,92,57|L|2|3|178|Scotland|2a131
Matty Cash|RB/RW|28|81|81|70,67,75,76,78,76,86,72|R|3|2|185|Poland|13311
Pau Torres|CB|29|81|81|66,41,75,69,83,74,71,83|L|2|2|191|Spain|23101
Amadou Onana|DM/CM|24|81|82|72,68,74,74,81,82,76,81|R|4|3|195|Belgium|69000
Emiliano Buendía|LW/AM/CM|29|80|80|66,78,81,84,66,60,66,75|R|4|4|172|Argentina|22013
Johan Manzambi|CM/DM/AM|20|80|85|72,74,73,83,70,71,77,63|R|3|4|183|Switzerland|51002
Ian Maatsen|LB/LW|24|79|81|88,65,75,81,73,63,74,58|L|2|3|178|Holland|51011
Nicolas Jackson|ST|25|79|81|76,77,69,79,40,76,76,76|R|3|3|187|Senegal|61002
Aaron Wan-Bissaka|RB/RW|28|78|78|79,51,68,73,76,73,75,56|R|2|3|183|Congo DR|59011
Matteo Ruggeri|LB/LW|24|78|81|78,61,74,71,73,75,82,69|L|2|3|187|Italy|02110
João Gomes|DM/CM|25|78|80|54,66,74,75,76,76,83,68|R|3|3|176|Brazil|21013
Ross Barkley|CM/AM/DM|32|77|77|52,77,78,77,65,66,54,69|R|5|4|189|England|2a311
Marco Bizot|GK|35|77|77|44,34,50,22,11,63,40,16|R|2|1|193|Holland|1a403
Tyrone Mings|CB|33|77|77|56,44,67,61,76,77,55,77|L|2|2|196|England|49030
Victor Lindelöf|CB|32|77|77|50,51,71,68,77,71,55,76|R|4|2|187|Sweden|12312
Leon Bailey|RW|28|77|77|86,73,73,82,38,58,52,57|L|2|4|178|Jamaica|49013
Tammy Abraham|ST|28|77|77|72,76,65,72,36,72,60,78|R|3|3|194|England|54011
Alejandro Garnacho|LW|22|77|83|86,77,72,79,37,53,69,44|R|4|3|180|Argentina|13501
Ibrahim Mbaye|RW/LW|18|76|88|90,70,64,80,28,52,61,39|R|3|3|176|Senegal|54030
Zion Suzuki|GK|23|76|81|56,32,63,12,8,78,40,12|R|3|1|190|Japan|51104
Lamare Bogarde|DM/CM/RB|22|74|79|66,53,67,70,72,69,67,60|R|4|2|183|Holland|51010
Alysson|RW|20|70|80|76,65,65,73,34,60,63,49|L|3|4|184|Brazil|32020
Modou Kéba Cissé|CB|20|68|75|69,38,53,53,69,69,69,70|R|2|2|191|Senegal|51011
Jamaldeen Jimoh-Aloba|AM/LW/RW|19|65|80|82,60,61,67,40,57,53,46|R|3|3|185|England|51002
Triston Rowe|RB/RW|19|65|79|80,33,53,57,61,68,72,49|R|3|2|183|England|44010
Brian Madjo|ST|17|65|79|70,65,50,58,22,74,53,68|R|3|3|181|England|61001
Bradley Burrowes|RW/ST|18|65|76|84,63,58,66,35,51,54,51|R|3|3|175|England|24002
George Hemmings|DM/CM/AM|19|65|82|68,51,64,67,61,63,63,57|L|4|3|181|England|31022`,
"BOU":`
Alex Scott|CM/DM/AM|22|81|85|68,71,80,82,76,73,89,58|R|3|3|178|England|03201
Michele Di Gregorio|GK|29|80|80|56,34,68,32,21,68,40,11|R|3|1|187|Italy|12322
Adrien Truffert|LB/LW|24|80|81|83,57,73,75,76,73,92,60|L|3|3|176|France|02412
Eli Junior Kroupi|ST/AM|20|80|86|83,83,71,81,48,65,66,74|R|3|3|179|France|41011
Rayan|RW|19|79|87|86,78,74,80,35,74,73,73|L|2|3|185|Brazil|51022
Tyler Adams|DM/CM|27|79|80|77,60,73,76,79,75,79,65|R|3|3|175|United States|34003
Justin Kluivert|AM/LW|27|79|80|86,78,77,81,42,60,76,57|R|4|4|172|Holland|31012
Marcus Tavernier|LW/RW/AM|27|79|80|80,78,77,79,60,67,84,50|L|3|3|178|England|22113
Bafodé Diakité|CB|25|79|82|68,46,66,70,80,78,73,81|R|4|2|184|France|51003
Evanilson|ST|26|79|80|75,78,69,77,37,75,74,77|R|4|3|183|Brazil|23003
Đorđe Petrović|GK|26|79|80|49,33,60,32,20,73,40,13|R|2|1|194|Serbia|1a113
Ryan Christie|DM/CM|31|78|78|66,71,76,77,73,74,81,53|L|4|3|178|Scotland|13311
Lewis Cook|DM/RB/CM|29|78|78|68,63,76,77,75,70,77,50|R|4|3|175|England|0a112
James Hill|CB/RB|24|78|80|70,40,62,67,78,75,68,77|R|3|2|184|England|31011
Amine Adli|LW/ST/AM|26|77|78|78,75,72,81,46,69,64,74|L|3|4|174|Morocco|39013
António Silva|CB|22|77|81|77,37,64,69,77,80,83,76|R|2|2|187|Portugal|03102
David Brooks|RW|29|76|76|70,71,77,78,49,57,59,59|L|3|4|178|Wales|0a410
Juanlu Sánchez|RB/RW|22|76|81|80,68,73,75,71,73,77,64|R|3|3|186|Spain|22000
Álvaro Rodríguez|ST/AM|22|75|80|82,72,64,76,38,77,70,81|L|3|3|193|Uruguay|21021
Julián Araujo|RB/RW|24|74|77|83,35,64,70,71,72,73,66|R|2|2|176|Mexico|32512
Alex Tóth|CM/DM|20|73|83|68,68,74,72,70,63,65,61|R|3|2|181|Hungary|02101
Adam Smith|RB/RW|35|73|73|56,59,72,70,73,68,64,69|R|3|3|180|England|1a113
Veljko Milosavljević|CB|19|72|89|53,39,55,55,71,76,64,71|R|2|2|192|Serbia|13103
Fraser Forster|GK|38|71|71|28,32,48,24,11,80,40,13|R|5|1|201|England|1a112
Ben Gannon-Doak|RW|20|71|80|88,66,67,75,28,52,43,41|R|4|4|176|Scotland|02311
Max Aarons|RB/RW|26|70|71|76,42,64,71,65,70,75,53|R|3|3|171|England|22013
Daniel Jebbison|ST|23|68|73|85,65,51,62,30,76,70,65|R|2|2|190|Canada|31312
Julio Soler|LB/LW|21|68|79|73,47,60,67,67,58,53,59|L|3|2|175|Argentina|23000
Will Dennis|GK|26|66|67|39,27,40,12,10,61,40,11|R|3|1|188|England|12313`,
"BRE":`
Igor Thiago|ST|25|82|84|74,83,67,75,44,85,80,82|R|4|2|191|Brazil|51013
Mamadou Sangaré|CM/DM|24|81|83|80,67,76,81,78,72,85,56|L|4|3|181|Mali|54001
Michael Kayode|RB/RW|22|81|84|82,49,72,76,78,80,88,69|R|3|3|179|Italy|51011
Mathias Jensen|CM/DM/AM|30|80|80|64,72,82,78,70,72,76,50|R|4|3|180|Denmark|03410
Caoimhín Kelleher|GK|27|80|81|50,32,64,31,18,71,40,13|R|4|1|188|Republic of Ireland|06512
Mikkel Damsgaard|AM/CM/LW|26|80|80|66,73,82,81,66,65,78,52|R|3|4|180|Denmark|12311
Nathan Collins|CB|25|79|81|54,31,58,64,80,81,78,81|R|3|2|193|Republic of Ireland|12411
Kevin Schade|LW/ST|24|79|81|92,75,71,78,30,73,82,84|R|4|3|185|Germany|22111
Dango Ouattara|RW/LW/ST|24|79|82|85,74,73,80,54,66,70,74|L|3|4|177|Burkina Faso|51012
Vitaly Janelt|DM/CM|28|78|78|53,70,74,73,76,76,79,69|L|3|3|184|Germany|2a312
Sepp van den Berg|CB|24|78|81|72,38,64,67,79,76,71,83|R|3|2|192|Holland|0a313
Yehor Yarmoliuk|DM/CM|22|78|84|66,65,75,76,74,73,82,58|R|3|3|180|Ukraine|11401
Kristoffer Ajer|CB/RB/LB|28|77|77|66,56,65,68,76,79,69,75|R|3|3|196|Norway|13511
Keane Lewis-Potter|LB/LW/RW|25|77|79|78,70,74,78,72,64,79,70|R|4|3|170|England|03412
Callum Wilson|ST|34|76|76|66,78,66,75,42,62,37,77|R|3|3|180|England|41020
Rico Henry|LB/LW|29|76|76|80,45,66,75,74,62,64,54|L|2|3|170|Jamaica|51012
Jaidon Anthony|LW/RW|26|76|77|78,72,70,76,39,67,84,52|R|3|3|183|England|51011
Aaron Hickey|RB/LB/RW|24|75|77|69,56,70,74,74,64,60,69|R|5|2|185|Scotland|14110
Fábio Carvalho|AM/CM/DM|23|74|79|74,69,70,77,46,41,53,43|R|4|4|170|Portugal|31001
Antoni Milambo|CM/AM|21|73|84|70,68,70,75,62,59,65,57|R|3|4|179|Holland|31011
Josh Dasilva|CM/DM|27|71|72|64,71,72,74,64,61,35,50|L|3|3|184|England|51031
Hákon Valdimarsson|GK|24|69|73|40,32,55,16,12,50,40,10|R|3|1|195|Iceland|12102
Gustavo Nunes|LW/RW|20|67|75|82,61,61,69,31,48,59,51|R|3|3|173|Brazil|31011
Jannik Schuster|CB|20|67|75|59,40,51,50,68,68,57,70|R|2|2|190|Austria|03212
Kaye Furo|ST|19|65|82|67,65,54,62,29,67,50,67|R|4|2|190|Belgium|31021
Kim Ji Soo|CB|21|65|73|52,29,47,46,65,71,64,67|R|4|2|192|Korea Republic|2a002
Benjamin Fredrick|CB/RB|21|63|72|70,32,49,58,62,67,62,60|R|3|2|187|Nigeria|59012
Ellery Balcombe|GK|26|63|64|39,28,40,12,25,64,40,12|R|3|1|190|England|32014`,
"BHA":`
Kaoru Mitoma|LW|29|81|81|84,76,76,86,57,63,72,52|R|4|4|178|Japan|2a002
Bart Verbruggen|GK|23|81|84|50,34,68,31,20,72,40,15|R|4|1|193|Holland|13413
Luka Vušković|CB|19|81|88|54,62,62,65,83,82,77,87|R|3|2|193|Croatia|13312
Ferdi Kadıoğlu|LB/RB/CM|26|80|80|79,68,76,80,76,67,86,66|R|4|3|174|Turkey|13112
Yankuba Minteh|RW/LW|22|80|84|93,72,73,84,57,57,71,58|L|3|4|181|Gambia|64000
Carlos Baleba|DM/CM|22|80|85|74,70,76,79,78,78,76,67|L|3|3|183|Cameroon|61002
Pascal Groß|DM/CM|35|79|79|38,74,84,78,71,71,79,53|R|4|3|181|Germany|13113
Mats Wieffer|RB/DM/CM|26|79|80|67,67,76,75,78,76,77,76|R|3|3|188|Holland|03101
Yasin Ayari|DM/CM|22|79|85|69,76,77,80,74,64,79,46|R|3|3|172|Sweden|22012
Olivier Boscagli|CB|28|78|78|60,53,75,75,78,73,64,76|L|3|3|181|France|12210
Maxim De Cuyper|LB/LW|25|78|80|76,73,80,77,73,72,82,64|L|4|2|183|Belgium|04311
Diego Gómez|CM/AM/RW|23|78|82|70,76,76,77,73,76,80,65|R|3|3|183|Paraguay|2a002
Lewis Dunk|CB|34|77|77|36,52,66,64,78,79,67,79|R|2|2|192|England|11113
Matt O'Riley|AM/CM/DM|25|77|79|61,77,79,76,67,69,69,66|L|4|3|188|Denmark|33122
Georginio Rutter|AM/ST|24|77|79|75,75,75,79,61,71,69,72|L|5|5|181|France|41014
Jack Hinshelwood|DM/AM/RB|21|77|86|66,71,76,76,74,72,73,78|R|4|3|181|England|13312
Promise David|ST|25|76|78|71,79,60,67,29,85,76,78|R|3|2|195|Canada|59013
Pascal Struijk|CB|26|76|77|60,46,61,64,76,79,77,77|L|4|2|190|Holland|33031
Costinha|RB/RW|26|75|76|78,65,72,74,70,77,81,68|R|3|3|181|Portugal|1a502
Chema|DM/CM|21|74|80|62,47,67,69,73,69,68,73|R|3|3|190|Spain|23002
Evan Ferguson|ST/AM|21|74|81|68,75,60,71,21,72,66,75|R|3|3|188|Republic of Ireland|13401
Charalampos Kostoulas|ST|19|73|88|79,72,61,74,41,72,69,72|R|3|3|185|Greece|22111
Jason Steele|GK|35|73|73|38,37,69,28,10,55,40,28|R|2|1|188|England|13512
Stefanos Tzimas|ST|20|73|82|76,72,56,70,31,70,60,72|R|3|3|186|Greece|1a312
Michael Svoboda|CB|27|72|73|54,47,53,55,71,83,76,72|R|3|2|195|Austria|16312
Ibrahim Osman|LW/RW|21|72|83|92,64,63,76,28,57,65,52|R|2|3|178|Ghana|51010
Malick Yalcouyé|CM/RW/AM|20|70|81|81,61,67,72,65,67,87,58|R|2|3|169|Côte d'Ivoire|54003
Amario Cozier-Duberry|RW|21|69|76|82,65,62,72,37,53,76,38|L|2|4|170|England|54010
Zadok Yohanna|RW/AM/CM|19|67|85|84,63,58,70,40,58,57,46|L|3|4|181|Nigeria|51011`,
"CHE":`
Moisés Caicedo|DM/CM|24|86|88|70,68,77,81,84,82,91,70|R|3|3|178|Ecuador|61002
Emiliano Martínez|GK|33|85|85|50,39,72,34,25,78,40,26|R|4|1|195|Argentina|1a112
Cole Palmer|AM/RW/CM|24|85|86|76,83,85,85,50,64,79,60|L|3|4|185|England|1a402
Reece James|RB/DM/CM|26|84|85|76,71,83,78,83,82,68,77|R|4|3|180|England|31034
Morgan Rogers|AM/LW/CM|24|84|86|76,82,82,84,67,78,87,64|R|4|4|188|England|31012
João Pedro|ST/AM|24|83|85|77,83,74,84,38,74,75,81|R|4|4|186|Brazil|34023
Maxence Lacroix|CB|26|82|83|86,45,61,67,83,82,79,79|R|2|2|190|France|31013
Pedro Neto|RW/LW|26|81|82|92,76,77,82,40,70,81,50|L|4|4|174|Portugal|1a112
Estêvão|RW|19|80|88|89,76,75,84,33,57,67,52|L|3|4|178|Brazil|51002
Danny Welbeck|ST|35|80|80|54,82,73,77,45,77,68,80|R|4|3|185|England|64001
Levi Colwill|CB|23|80|83|68,43,71,71,81,78,69,79|L|3|2|187|England|31013
Wesley Fofana|CB|25|79|82|77,41,62,71,80,77,67,77|R|3|2|185|France|41013
Pep Chavarría|LB/LW|28|79|79|86,70,74,75,74,77,86,60|L|1|3|174|Spain|02313
Malo Gusto|RB/CM|23|79|83|82,55,75,79,75,73,81,62|R|3|3|178|France|33012
Valentín Barco|CM/DM|22|79|83|78,52,81,80,73,63,81,50|L|3|3|170|Argentina|02702
Jordan Henderson|DM/CM|36|78|78|54,71,80,74,75,71,70,63|R|3|3|181|England|1a433
Emanuel Emegha|ST|23|78|82|87,76,60,69,31,78,79,77|L|5|3|195|Holland|59011
Roméo Lavia|DM/CM|22|78|83|66,52,74,78,77,72,56,70|R|3|3|181|Belgium|54012
Mike Penders|GK|21|78|85|34,34,68,36,9,72,40,27|L|2|1|200|Belgium|13113
Jorrel Hato|LB/CB/DM|20|78|86|85,42,70,74,76,74,69,73|L|3|2|181|Holland|51022
Marco Palestra|RB/RW|21|78|86|90,65,69,80,70,81,85,67|R|4|3|186|Italy|0a102
Tosin Adarabioyo|CB|28|77|77|67,46,63,63,77,78,65,74|R|3|2|197|England|51030
Jamie Gittens|LW|21|77|84|92,72,66,82,27,55,65,42|R|3|4|179|England|51013
Geovany Quenda|RW/LW/AM|19|76|87|86,64,72,79,41,68,75,35|L|4|4|172|Portugal|59003
Josh Acheampong|CB/RB|20|75|82|75,50,67,69,75,73,67,71|R|3|2|190|England|51003
Mykhailo Mudryk|LW|25|75|77|92,71,71,78,38,57,54,47|R|4|4|175|Ukraine|12502
Kendry Páez|AM/RW/ST|19|74|88|78,69,71,78,47,57,63,46|L|3|5|178|Ecuador|33012
Aarón Anselmino|CB|21|72|80|72,45,62,63,73,70,60,70|R|4|3|186|Argentina|13103
Gabriel Slonina|GK|22|68|73|45,28,44,20,20,70,40,11|R|2|1|193|United States|13103`,
"COV":`
Matt Grimes|DM/CM|31|76|76|56,61,77,75,70,71,94,57|L|4|3|179|England|12131
Carl Rushworth|GK|25|76|78|55,31,60,27,16,58,40,14|L|2|1|191|England|1a413
Gustavo Hamer|LW/AM/CM|29|75|75|70,73,78,75,72,74,72,68|R|3|3|169|Holland|2a011
Ephron Mason-Clark|LW|26|75|76|86,71,69,76,36,78,75,69|R|4|4|177|Jamaica|54014
Ethan Pinnock|CB|33|75|75|52,36,55,59,77,69,45,77|L|3|2|194|Jamaica|51010
Frank Onyeka|DM/CM|28|75|75|74,66,68,74,73,79,85,65|R|3|3|183|Nigeria|51010
Milan van Ewijk|RB/RW|25|75|77|92,58,67,73,68,72,90,59|R|3|3|175|Holland|31012
Jack Rudoni|AM/CM/DM|25|75|78|70,71,74,77,64,74,84,74|L|4|3|185|England|03432
Taiwo Awoniyi|ST|28|74|74|66,73,60,69,32,73,38,75|R|2|3|183|Nigeria|61004
Haji Wright|ST/LW|28|74|74|83,73,61,71,33,75,73,73|R|4|3|191|United States|51014
Tatsuhiro Sakamoto|RW|29|74|74|75,66,71,78,62,64,87,61|L|4|3|170|Japan|2a101
Bobby Thomas|CB|25|74|77|63,51,51,57,73,83,72,79|R|3|2|193|England|2a100
Aurèle Amenda|CB/RB|23|74|80|68,28,53,54,73,77,44,76|R|3|2|197|Switzerland|51012
Caleb Yirenkyi|CM/CB/DM|20|73|83|76,65,67,73,70,89,92,62|R|4|3|181|Ghana|54113
Jay Dasilva|LB/LW|28|73|73|77,48,70,76,67,63,77,54|L|3|3|170|Wales|34021
Brandon Thomas-Asante|ST/AM/RW|27|73|74|84,71,64,72,45,80,84,68|R|4|3|180|Ghana|59014
Victor Torp|DM/CM/AM|27|73|74|61,73,75,73,68,67,73,59|R|4|3|178|Denmark|12401
Loum Tchaouna|RW/ST|22|73|80|86,73,66,72,37,63,62,54|L|3|3|180|France|64010
Luke Woolfenden|CB|27|72|73|63,34,61,62,72,75,66,70|R|3|2|193|England|1a411
Kaine Kesler-Hayden|RB/RW/LB|23|72|79|88,55,66,71,65,65,79,54|R|4|3|178|England|31130
Sidiki Chérif|ST|19|72|83|85,71,60,72,35,78,71,60|R|3|3|188|France|64013
Joel Latibeaudiere|CB/RB|26|71|72|53,38,57,61,71,76,74,69|R|3|2|180|Jamaica|34214
Ellis Simms|ST|25|71|73|71,72,56,65,34,78,74,73|R|4|3|191|England|44030
Josh Eccles|DM/CM/AM|26|71|72|69,65,69,69,69,71,79,62|R|3|2|181|England|12210
Daniel Bentley|GK|33|70|70|46,31,56,24,30,67,40,11|R|3|1|193|England|12520
Oliver Dovin|GK|24|70|74|48,28,58,28,8,50,40,11|R|2|1|187|Sweden|31001
Stephen Mfuni|CB/LB|18|69|81|74,37,57,66,68,69,58,68|L|2|2|188|England|59001
Jake Bidwell|LB/LW|33|68|68|56,47,63,61,67,73,72,65|L|2|2|183|England|12213
Ben Wilson|GK|33|68|68|41,33,47,20,18,55,40,15|R|3|1|190|England|13310`,
"CRY":`
Dean Henderson|GK|29|82|82|56,34,62,24,15,64,40,13|R|3|1|188|England|12403
Adam Wharton|CM/DM|22|82|85|54,63,85,80,77,69,70,64|L|3|3|181|England|02410
Ismaïla Sarr|RW|28|81|81|88,80,76,80,40,69,72,75|R|2|3|185|Senegal|51000
Jean-Philippe Mateta|ST|29|81|81|74,82,69,76,42,81,68,83|R|5|3|192|France|60023
Chris Richards|CB|26|80|81|64,27,60,66,81,78,72,78|R|3|2|188|United States|35033
Mingueza|RB/LW/RW|27|80|81|78,69,79,77,76,76,82,75|R|3|3|184|Spain|1a411
Daichi Kamada|CM/DM|29|79|79|68,75,79,80,67,66,73,56|R|3|3|184|Japan|23001
Tyrick Mitchell|LB/LW|26|79|80|74,54,69,74,77,73,92,58|L|3|2|175|England|61011
Yeremy Pino|LW/RW|23|79|84|76,74,80,81,38,51,69,46|R|4|3|172|Spain|31011
Anan Khalaili|RW/RB|21|78|86|84,72,71,80,66,72,83,59|R|4|4|183|Israel|22012
Walter Benítez|GK|33|78|78|40,34,50,20,17,80,40,13|R|2|1|191|Argentina|32014
Evann Guessand|RW/ST|25|78|80|78,76,73,78,36,72,68,76|R|3|3|188|Côte d'Ivoire|64032
Will Hughes|DM/CM|31|77|77|36,62,76,75,73,67,69,58|L|3|3|185|England|03521
Axel Disasi|CB/RB|28|77|77|52,48,60,58,77,78,58,80|R|2|2|190|France|69013
Ben Chilwell|LB/LW|29|77|77|68,60,77,74,76,69,64,68|L|3|3|180|England|1a113
Jørgen Strand Larsen|ST|26|77|78|72,79,62,70,32,80,78,78|R|3|3|194|Norway|13100
Jaydee Canvot|CB|20|76|84|74,32,62,68,76,76,65,71|R|3|2|188|France|51011
Jefferson Lerma|DM/CM/CB|31|76|76|66,70,69,73,76,76,76,78|R|3|3|179|Colombia|51011
Takehiro Tomiyasu|LB/RB/CB|27|76|77|67,33,67,71,78,76,68,74|R|5|2|188|Japan|2a003
Cheick Doucouré|DM/CM|26|76|77|54,55,72,74,74,70,54,58|R|3|3|180|Mali|51012
Dwight McNeil|RW/LW/AM|26|76|77|68,76,77,77,55,65,73,59|L|2|3|183|England|12010
Eddie Nketiah|ST|27|75|76|80,75,64,76,25,64,66,70|R|3|3|180|England|61012
Honest Ahanor|CB|18|74|88|66,43,58,66,76,67,59,69|L|3|2|184|Italy|51102
Chadi Riad|CB|23|74|78|61,32,63,63,74,73,61,73|L|3|2|190|Morocco|23011
Darío Osorio|RW/AM/ST|22|74|80|90,68,69,74,51,69,78,52|L|3|3|184|Chile|23000
Justin Devenny|CM/RW/LW|22|72|77|63,68,73,71,65,66,69,59|L|2|3|184|Northern Ireland|13203
Borna Sosa|LB/LW|28|72|72|68,53,75,73,70,66,60,66|L|3|3|187|Croatia|16512
Zavier Gozo|RW/AM/CM|19|71|82|88,65,59,74,48,65,77,47|R|3|4|180|United States|34000
Joe Whitworth|GK|22|66|71|46,29,57,24,6,54,40,12|R|3|1|179|England|03401`,
"EVE":`
Jordan Pickford|GK|32|85|85|58,43,74,31,21,72,40,18|L|4|1|185|England|1a512
Jack Grealish|LW|30|82|82|70,76,82,86,53,67,68,48|R|3|4|180|England|16414
James Garner|DM/RB/CM|25|82|84|64,71,82,77,80,77,88,68|R|3|3|181|England|03313
Kiernan Dewsbury-Hall|AM/CM/DM|27|81|82|68,77,82,81,70,71,75,65|L|3|3|176|England|12114
James Tarkowski|CB|33|80|80|41,47,64,59,81,84,68,82|R|4|2|188|England|12312
Christian Nørgaard|DM/CM|32|79|79|44,65,75,71,77,76,75,69|R|3|3|187|Denmark|13001
Jarrad Branthwaite|CB|24|79|82|70,40,62,59,80,76,65,80|L|5|2|195|England|03510
Brennan Johnson|RW/LW|25|78|81|86,76,73,77,43,58,74,58|R|4|3|186|Wales|31300
Ainsley Maitland-Niles|RB/RW/CM|28|77|77|78,65,74,76,72,74,77,55|R|3|3|180|England|51021
Vitaliy Mykolenko|LB/LW|27|77|78|73,55,70,71,75,72,84,65|L|2|2|180|Ukraine|12101
Hayden Hackney|CM/DM/AM|24|77|79|66,68,74,77,70,74,85,55|R|3|3|178|England|02131
Michael Keane|CB|33|76|76|42,58,62,59,77,76,63,78|R|3|2|191|England|02002
Jake O'Brien|RB/CB/RW|25|76|78|74,50,67,62,76,80,71,80|R|3|2|197|Republic of Ireland|0a311
Tim Iroegbunam|DM/CM|23|76|81|66,58,68,74,75,72,71,68|R|4|3|183|England|61030
Thierno Barry|ST|23|76|81|80,75,65,73,25,73,66,74|R|4|3|195|France|61001
Carlos Alcaraz|AM/CM/DM|23|75|81|71,71,73,78,46,63,69,65|R|3|4|176|Argentina|2a002
Merlin Röhl|AM/CM/DM|24|74|77|76,65,71,75,63,66,67,61|R|4|3|192|Germany|13101
Tyler Dibling|RW/AM|20|74|81|76,67,71,77,38,64,67,41|L|3|3|186|England|1a312
Harrison Armstrong|CM/DM/AM|19|73|83|66,64,72,72,69,71,71,60|R|3|2|185|England|14300
Tyrique George|LW/RW/ST|20|72|83|78,67,67,74,37,55,66,60|R|4|4|185|England|69002
Mark Travers|GK|27|72|73|40,33,60,16,14,60,40,15|R|2|1|191|Republic of Ireland|13312
Adam Aznou|LB|20|67|79|76,52,63,70,65,49,48,56|L|3|3|178|Morocco|33011
Tom King|GK|31|64|64|42,26,48,18,15,73,40,18|R|3|1|194|Wales|13031`,
"FUL":`
Alex Iwobi|LW/DM/CM|30|80|80|68,77,79,82,63,72,88,48|R|3|4|180|Nigeria|54112
Antonee Robinson|LB/LW|28|80|80|88,57,74,76,76,76,85,64|L|3|3|183|United States|21010
Bernd Leno|GK|34|79|79|46,32,62,26,27,70,44,13|R|3|1|189|Germany|02402
Joachim Andersen|CB|30|79|79|38,57,71,65,80,83,74,79|R|4|2|192|Denmark|02413
Sander Berge|DM/CM|28|79|79|55,64,75,70,75,84,81,76|R|3|2|195|Norway|1a414
Kenny Tete|RB/RW|30|78|78|74,48,69,73,78,75,74,72|R|2|2|180|Holland|31011
Calvin Bassey|CB|26|78|79|76,44,63,68,77,85,78,75|L|3|2|185|Nigeria|64004
Ryan Sessegnon|LB/LW|26|77|78|78,68,74,78,73,64,70,68|L|3|4|178|England|51011
Emile Smith Rowe|AM/LW/CM|26|77|78|67,73,76,80,53,60,64,65|R|4|4|181|England|23511
Hugo Larsson|CM/DM|22|77|80|71,72,71,77,71,76,81,61|R|3|3|187|Sweden|13302
Kevin|LW|23|76|81|82,70,70,82,33,58,67,46|R|3|4|176|Brazil|53001
Jorge Cuenca|CB|26|76|77|60,37,60,60,77,73,64,75|L|3|2|190|Spain|1a100
David Affengruber|CB|25|76|79|73,43,57,69,76,83,89,75|R|3|2|185|Austria|13402
Rodrigo Muniz|ST|25|76|79|67,77,60,73,42,76,69,78|R|3|3|185|Brazil|31112
Oscar Bobb|RW/LW|23|76|80|81,66,73,81,35,43,58,48|L|3|4|174|Norway|34112
Timothy Castagne|RB/RW|30|75|75|66,56,70,72,73,71,77,72|R|3|2|185|Belgium|13202
Gonzalo|ST|22|75|80|72,76,64,71,46,73,72,78|R|4|3|181|Spain|13303
Josh King|AM/CM/DM|19|74|84|70,66,73,78,61,52,67,43|R|4|3|173|England|31001
Tom Cairney|CM/DM|35|74|74|46,71,76,73,66,62,53,58|L|2|3|185|Scotland|12313
Benjamin Lecomte|GK|35|73|73|40,34,52,17,17,68,40,10|L|3|1|186|France|22312
Shea Charles|DM/CM|22|73|78|64,64,72,71,69,76,81,63|R|3|3|189|Northern Ireland|31001
Harrison Reed|DM/CM|31|72|72|52,62,71,68,71,61,36,53|R|3|2|176|England|0a723
César Palacios|AM/CM/ST|21|67|74|65,64,64,67,45,56,60,50|R|3|3|179|Spain|12402
Luc De Fougerolles|CB|20|66|75|63,32,45,52,67,67,68,63|R|4|2|178|Canada|13512
Manuel Ángel|CM/DM/AM|22|65|71|68,53,64,67,50,49,64,38|R|5|3|170|Spain|2a100
Jonah Kusi-Asare|ST|19|62|75|63,59,44,60,26,65,50,66|R|3|2|196|Sweden|51011`,
"HUL":`
Konstantinos Tzolakis|GK|23|79|85|54,34,62,34,8,68,43,11|R|3|1|193|Greece|1a101
Hidemasa Morita|CM/DM|31|78|78|68,71,75,78,72,78,83,47|R|5|3|177|Japan|2a313
Jack Butland|GK|33|75|75|49,35,61,28,15,75,40,12|R|4|1|196|England|12214
Oli McBurnie|ST|30|75|75|59,76,66,71,36,84,75,80|R|3|3|188|Scotland|02532
Nobel Mendy|CB/LB|21|75|83|80,46,58,62,73,82,65,72|L|3|2|187|Senegal|61013
Mohamed-Ali Cho|RW/ST|22|74|79|80,68,69,76,26,59,70,65|L|3|3|181|France|61010
Elliot Stroud|LB/LW|24|74|76|86,67,69,71,68,76,92,65|L|3|4|185|Sweden|12301
Charlie Hughes|CB|22|74|79|68,40,63,65,73,80,73,73|R|3|2|189|England|0a113
Christos Mouzakitis|CM/AM/DM|19|73|89|70,63,74,74,62,66,74,50|L|3|3|175|Greece|12101
Joe Gelhardt|AM/RW/CM|24|73|76|76,73,69,75,41,71,74,61|L|3|3|175|England|13413
Ilyas Ansah|ST/AM/LW|21|73|83|80,71,60,73,27,73,74,65|R|3|4|197|Germany|51011
Mohamed Belloumi|RW|24|73|77|80,72,71,76,37,59,61,40|L|3|4|180|Algeria|23010
John Egan|CB|33|72|72|50,46,52,59,73,76,65,73|R|3|2|185|Republic of Ireland|22001
Paddy McNair|CB|31|72|72|60,62,67,67,73,75,76,72|R|3|3|187|Northern Ireland|03310
Matt Targett|LB/LW/CB|30|72|72|60,51,70,69,72,68,70,66|L|2|3|183|England|0a410
Regan Slater|DM/CM|26|72|73|71,62,70,74,68,70,86,60|R|3|3|171|England|16412
Ryan Giles|LB/LW|26|72|73|86,60,71,73,62,67,82,55|L|2|3|184|England|22011
Matt Crooks|AM/CM/DM|32|71|71|54,69,68,69,67,85,82,73|R|2|3|192|England|13111
Semi Ajayi|CB|32|70|70|66,48,52,59,69,78,68,73|R|2|2|193|Nigeria|51031
Lewie Coyle|RB/LB/RW|30|70|70|70,53,66,67,67,75,81,61|R|3|2|177|England|11114
Lucas Gourna-Douath|DM/CM|22|70|76|75,56,64,70,69,72,71,69|R|3|2|185|France|61013
Eliot Matazo|DM/CM|24|70|73|68,60,67,73,67,72,63,55|R|3|3|170|Belgium|51003
Óscar Zambrano|DM/CM|22|70|74|69,59,68,70,67,69,69,58|R|3|2|175|Ecuador|51002
Abdülkadir Ömür|RW/AM/CM|27|69|70|78,63,68,71,53,56,75,50|L|3|4|168|Turkey|13012
Kieran Dowell|RW/AM/CM|28|68|68|60,67,71,71,45,55,61,53|L|3|3|185|England|0a410
Darko Gyabi|CM/DM/AM|22|68|72|69,60,65,70,65,73,76,63|R|3|2|191|England|61011
Jens Hjertø-Dahl|CM/DM|20|68|80|62,63,63,68,64,76,77,66|R|2|2|193|Norway|02301
David Akintola|RW/LW|30|67|67|86,62,59,67,40,70,72,57|R|4|3|180|Nigeria|69013
Lucas Herrington|CB|18|66|82|65,32,46,53,63,83,89,66|R|3|2|190|Australia|34001`,
"IPS":`
Saša Lukić|DM/CM|29|78|78|74,65,76,73,75,79,84,62|R|3|2|183|Serbia|22002
Daizen Maeda|LW/ST/AM|28|78|78|92,77,70,76,64,77,94,74|R|4|2|173|Japan|12912
Julio César Enciso|AM/ST|22|78|82|78,74,72,83,33,53,67,40|R|3|3|173|Paraguay|13611
Florentino|DM/CM|26|77|78|48,53,68,72,78,74,70,67|R|3|2|184|Portugal|51002
Zian Flemming|ST|28|76|76|66,79,71,72,55,82,77,80|R|4|3|185|Holland|13513
Kjell Scherpen|GK|26|76|77|42,31,48,14,14,68,40,10|R|4|1|206|Holland|23400
Jaden Philogene|LW/RW|24|76|78|84,73,71,79,41,66,70,44|R|5|4|179|England|54010
Issa Diop|CB|29|75|75|56,37,55,57,75,78,60,76|R|3|2|194|Morocco|51013
Dara O'Shea|CB|27|75|76|68,33,56,58,75,79,78,78|R|3|2|188|Republic of Ireland|12300
Azor Matusiwa|DM/CM|28|75|75|58,53,67,69,73,79,83,59|R|3|3|173|Holland|61013
Jack Clarke|LW|25|75|78|78,73,70,78,42,63,77,48|R|4|4|181|England|02412
Leif Davis|LB/LW|26|75|76|78,54,76,73,70,72,82,64|L|2|3|181|England|03310
Abdul Fatawu|RW|22|75|80|84,74,72,78,47,67,67,56|L|4|4|177|Ghana|61032
Emersonn|ST|22|74|78|81,72,61,76,30,73,71,68|R|3|3|186|Brazil|31011
Cédric Kipré|CB|29|74|74|68,36,50,55,72,87,77,72|R|2|2|193|Côte d'Ivoire|64013
Jacob Greaves|CB/LB|25|74|76|66,40,63,64,74,78,71,71|L|2|2|194|England|1a012
Abdoul Ouattara|RW/CM/RB|20|73|84|76,59,69,74,47,64,65,50|R|2|3|178|Côte d'Ivoire|64011
Christian Walton|GK|30|73|73|38,36,62,22,13,58,40,15|L|2|1|195|England|0a400
Darnell Furlong|RB/RW|30|73|73|72,45,61,70,69,78,85,73|R|3|3|183|England|31112
Marcelino Núñez|AM/DM/CM|26|73|74|62,71,74,74,64,70,81,52|R|4|3|173|Chile|22002
Jack Taylor|DM/CM/AM|28|72|72|68,68,68,70,69,74,78,69|R|4|3|185|Republic of Ireland|13210
Anis Mehmeti|AM/LW/CM|25|72|76|76,70,68,74,54,66,74,52|R|3|3|180|Albania|13120
Chuba Akpom|ST/AM|30|71|71|74,70,59,70,31,73,69,72|R|3|3|186|England|54012
Alex Palmer|GK|29|71|71|38,34,50,23,10,63,40,12|R|3|1|191|England|1a112
Kasey McAteer|RW/AM/CM|24|71|74|81,67,66,71,54,64,68,61|R|3|3|177|Republic of Ireland|23321
Sindre Walle Egeli|RW|20|70|82|84,62,62,71,25,64,73,28|L|3|3|182|Norway|02402
Ali Al Hamadi|ST|24|65|69|80,64,47,63,18,74,68,59|R|3|2|187|Iraq|3a011
David Button|GK|37|62|62|39,28,47,24,7,65,40,19|R|3|1|191|England|00213`,
"LEE":`
Harry Wilson|RW/AM|29|81|81|76,82,81,82,46,59,80,69|L|2|3|173|Wales|13302
Ethan Ampadu|DM/CM|25|80|82|68,55,75,73,78,79,85,71|R|4|2|183|Wales|22013
Anton Stach|CM/DM|27|80|81|66,72,81,76,78,79,82,76|R|4|3|194|Germany|12212
Dominic Calvert-Lewin|ST|29|79|79|73,77,65,73,39,83,80,86|R|2|3|189|England|33022
James Trafford|GK|23|79|84|48,34,67,28,21,55,40,15|R|3|1|192|England|12112
Nico Elvedi|CB|29|78|78|70,39,62,64,79,78,74,75|R|3|2|189|Switzerland|22413
Gabriel Gudmundsson|LB/LW|27|78|79|87,64,73,77,72,75,86,53|L|3|3|180|Sweden|13433
Joe Rodon|CB|28|77|77|76,40,58,59,77,79,77,76|R|3|2|193|Wales|1a313
Noah Okafor|LW/ST/AM|26|77|78|88,76,70,78,32,68,56,66|R|4|4|185|Switzerland|31014
Jaka Bijol|CB|27|77|78|62,59,64,62,78,81,79,83|R|3|2|190|Slovenia|13403
Lukas Nmecha|ST|27|76|77|77,76,66,73,40,74,68,74|R|4|3|185|Germany|31112
Lucas Perri|GK|28|76|76|42,32,54,16,10,80,40,13|R|2|1|197|Brazil|1a114
James Justin|RB/LB/CB|28|76|76|75,53,70,72,73,72,75,72|R|4|3|183|England|31013
Ao Tanaka|CM/DM|27|76|77|67,70,74,77,72,68,75,60|R|3|3|180|Japan|2a001
Sean Longstaff|CM/DM|28|76|76|54,69,77,73,72,67,70,53|R|4|2|187|England|12311
Largie Ramazani|LW/RW|25|76|79|92,70,69,79,41,65,75,61|R|4|3|167|Belgium|59011
Jayden Bogle|RB/RW|26|76|77|77,56,70,75,71,72,85,64|R|3|3|178|England|41131
Brenden Aaronson|RW/AM/CM|25|76|78|78,71,74,77,60,62,88,49|R|3|3|177|United States|03101
Jean-Mattéo Bahoya|LW/AM/CM|21|76|82|94,67,68,78,46,59,66,45|R|3|4|180|France|39012
Daniel James|RW|28|75|75|90,71,69,76,50,58,70,54|R|4|3|171|Wales|12101
Ilia Gruev|DM/CM|26|75|76|64,57,74,72,72,69,72,59|L|3|3|185|Bulgaria|13112
Tarik Muharemović|CB|23|75|80|56,23,54,61,76,78,72,70|L|3|2|187|Bosnia and Herzegovina|13111
Mateo Joseph|ST/RW/AM|22|72|77|82,73,59,70,45,72,73,69|R|3|2|185|Spain|3a011
Sam Chambers|AM/RW/CM|18|62|76|66,57,61,64,45,51,52,40|R|3|3|183|Scotland|03400
Alex Cairns|GK|33|62|62|48,28,48,14,21,39,40,11|L|3|1|183|England|12211
Rhys Chadwick|CM/DM|19|60|73|66,48,58,60,58,62,57,51|R|3|2|181|England|02301
Jayden Lienou|LB/LW|18|60|71|78,37,48,59,56,54,57,46|L|2|2|181|Wales|51001
Alfie Cresswell|CM/DM|19|60|77|68,49,60,62,55,62,59,47|R|3|2|181|England|02401
Callum Mills|AM/CM/LW|17|60|81|70,53,60,63,47,53,57,46|R|3|3|181|England|02301`,
"LIV":`
Virgil van Dijk|CB|35|88|88|70,60,72,70,89,85,73,91|R|3|2|195|Holland|37033
Alisson|GK|33|87|87|50,38,71,34,15,78,40,29|R|3|1|193|Brazil|1a133
Alexander Isak|ST|26|86|86|81,87,72,82,39,72,75,82|R|4|4|192|Sweden|51010
Dominik Szoboszlai|AM/RB/DM|25|86|88|82,83,86,84,74,77,93,65|R|4|4|186|Hungary|13111
Florian Wirtz|AM/LW/CM|23|86|89|78,79,86,88,54,61,85,43|R|4|4|177|Germany|02302
Ryan Gravenberch|DM/CM|24|85|87|78,76,81,83,80,80,85,67|R|4|4|190|Holland|59011
Hugo Ekitiké|ST/AM|24|85|87|86,83,72,84,33,73,78,79|R|3|4|189|France|34510
Bradley Barcola|LW/RW|23|85|88|92,76,78,84,39,67,75,69|R|4|4|188|France|34100
Alexis Mac Allister|CM/DM|27|84|85|61,81,83,82,77,74,81,65|R|3|3|176|Argentina|12332
Giorgi Mamardashvili|GK|25|83|85|46,32,60,24,15,74,45,14|L|3|1|199|Georgia|22031
Cody Gakpo|LW/ST|27|82|83|77,83,80,81,47,74,76,81|R|4|4|193|Holland|41010
Jeremie Frimpong|RB/RW|25|81|82|94,62,74,82,72,62,82,54|R|3|3|172|Holland|69001
Milos Kerkez|LB/LW|22|81|84|84,59,75,78,76,79,90,60|L|3|3|180|Hungary|22101
Federico Chiesa|RW/ST|28|80|80|87,79,75,83,44,68,63,53|R|4|4|175|Italy|13302
Ronald Araujo|CB/RB|27|80|81|78,54,64,59,78,81,69,81|R|3|2|188|Uruguay|31612
Víctor Muñoz|LW/RW|23|79|84|94,74,70,80,50,65,84,56|R|3|3|173|Spain|13202
Joe Gomez|CB/RB/LB|29|79|79|70,29,70,71,80,73,57,76|R|3|3|188|England|44031
Conor Bradley|RB/RW|23|79|84|79,62,71,75,76,73,80,65|R|3|3|181|Northern Ireland|13302
Wataru Endo|DM/CM|33|78|78|56,68,71,74,78,71,69,77|R|4|3|178|Japan|1a003
Jérémy Jacquet|CB|21|77|85|64,38,61,62,77,77,66,78|R|2|2|188|France|55221
Kostas Tsimikas|LB/LW|30|76|76|78,56,73,73,74,72,69,66|L|3|3|179|Greece|16413
Rio Ngumoha|LW|17|75|89|90,71,68,79,37,49,65,38|R|3|4|170|England|49013
Vítězslav Jaroš|GK|25|72|74|38,32,58,22,17,58,40,11|R|3|1|190|Czech Republic|13433
Giovanni Leoni|CB|19|71|86|56,30,54,58,72,68,53,71|R|4|2|196|Italy|13101
Freddie Woodman|GK|29|71|71|46,32,51,24,16,58,40,20|R|2|1|188|England|12112
Lewis Koumas|LW/RW|20|69|80|80,67,62,71,33,65,69,60|R|4|3|181|Wales|0a300
James McConnell|DM/CM|21|68|77|64,57,68,67,61,64,65,53|R|3|2|180|England|02300
Trey Nyoni|CM/AM/DM|19|67|82|67,57,66,70,60,58,62,53|R|3|3|185|England|51001
Luke Chambers|LB/CB/LW|22|66|71|66,45,62,63,62,63,71,57|L|2|2|185|England|06111`,
"MCI":`
Erling Haaland|ST|26|91|91|86,92,71,80,47,89,80,85|L|3|3|195|Norway|1b504
Gianluigi Donnarumma|GK|27|89|90|46,33,56,29,21,75,41,12|R|3|1|196|Italy|23132
Rúben Dias|CB|29|87|87|58,44,69,69,87,83,69,85|R|4|2|187|Portugal|13112
Enzo Fernández|CM/DM/AM|25|86|88|68,78,86,83,74,76,88,71|R|4|3|178|Argentina|12003
Rayan Cherki|RW/AM/CM|22|86|91|74,79,85,91,41,67,71,38|L|5|5|177|France|23032
Marc Guéhi|CB|26|85|85|69,46,70,72,85,82,76,82|R|5|2|181|England|51013
Antoine Semenyo|RW/LW|26|85|86|82,85,79,84,46,80,84,66|R|5|3|185|Ghana|59022
Joško Gvardiol|CB/LB|24|85|87|78,70,76,77,85,82,76,84|L|5|3|185|Croatia|12132
Phil Foden|AM/CM/RW|26|84|85|78,82,82,88,57,53,77,47|L|2|4|171|England|12103
Jérémy Doku|LW/RW|24|84|86|92,75,78,88,40,72,70,40|R|4|4|173|Belgium|69011
Elliot Anderson|DM/CM|23|84|87|68,71,83,82,81,78,90,76|R|4|3|179|England|03301
Matheus Nunes|RB/CM|27|83|84|87,70,80,79,78,75,83,66|R|3|3|184|Portugal|32032
Nico O'Reilly|LB/CM/DM|21|83|90|82,70,78,79,81,81,82,82|L|2|3|193|England|22010
Iliman Ndiaye|LW/RW|26|82|82|86,77,74,86,44,65,76,59|R|4|4|180|Senegal|31011
Abdukodir Khusanov|CB|22|82|86|88,39,64,68,83,80,74,78|R|3|2|186|Uzbekistan|11003
Mateo Kovačić|CM/DM/AM|32|81|81|58,74,80,81,73,68,63,42|R|4|3|178|Croatia|13113
Rayan Aït-Nouri|LB/LW|25|81|83|84,52,76,84,77,69,78,66|L|3|5|180|Algeria|22031
Gerónimo Rulli|GK|34|80|80|54,38,58,14,15,73,41,12|R|3|1|189|Argentina|23013
Ayyoub Bouaddi|DM/CM|18|80|90|75,56,74,79,75,76,81,66|R|3|3|186|Morocco|14010
Rico Lewis|RB/LB/CM|21|77|87|76,55,74,79,74,58,67,62|R|3|3|170|England|24001
Vitor Reis|CB|20|76|82|72,33,60,68,76,75,70,78|R|3|2|186|Brazil|32001
Juma Bah|CB|20|73|84|64,25,53,54,73,75,66,72|R|2|2|195|Sierra Leone|51011
Claudio Echeverri|AM/ST|20|73|83|86,67,70,79,38,49,60,40|R|3|3|170|Argentina|1a002
Issa Kaboré|RB/RW|25|72|76|86,44,64,72,66,74,72,64|R|3|2|180|Burkina Faso|65011
Marcus Bettinelli|GK|34|69|69|30,32,52,26,18,60,40,13|R|3|1|194|England|12331
Jeremy Monga|LW/RW|17|67|83|77,60,63,70,34,52,53,42|R|5|4|181|England|61001
Joshua Wilson-Esbrand|LB/LW|23|66|73|80,41,60,68,61,58,61,51|L|3|2|176|England|54032
Jaden Heskey|CM/AM/DM|20|65|72|70,60,61,66,59,69,68,57|R|2|3|180|England|51001`,
"MUN":`
Bruno Fernandes|AM/CM|31|89|89|67,85,92,85,68,75,95,69|R|4|4|179|Portugal|22031
Youri Tielemans|CM/DM/AM|29|85|85|52,79,85,80,76,70,78,70|R|4|4|176|Belgium|31012
Matheus Cunha|LW/AM/ST|27|84|85|78,86,79,84,44,73,82,68|R|4|4|183|Brazil|31132
Bryan Mbeumo|RW/ST|26|84|85|89,83,78,86,49,75,84,63|L|2|4|171|Cameroon|41034
Harry Maguire|CB|33|82|82|36,57,69,65,83,83,66,87|R|3|2|193|England|12114
Marcus Rashford|LW/ST|28|82|82|92,83,78,81,33,68,70,71|R|3|5|188|England|51012
Matthijs de Ligt|CB|26|82|83|60,59,66,67,82,81,60,85|R|3|2|189|Holland|12414
Lisandro Martínez|CB|28|82|82|66,59,76,75,82,75,55,77|L|3|3|178|Argentina|16003
Senne Lammens|GK|24|82|84|46,34,62,24,20,79,40,14|R|4|1|193|Belgium|12114
Benjamin Šeško|ST|23|82|85|84,82,67,78,46,77,75,83|R|4|4|195|Slovenia|12102
Kobbie Mainoo|DM/CM|21|81|86|66,70,77,83,78,75,78,68|R|3|3|181|England|61003
Noussair Mazraoui|RB/CB|28|80|80|74,64,76,78,78,71,73,73|R|3|3|183|Morocco|31030
Andrey Santos|CM/DM|22|80|83|69,70,76,79,80,78,83,81|R|3|3|180|Brazil|44013
Luke Shaw|LB/DM|31|79|79|66,58,78,75,79,80,80,75|L|2|3|181|England|12432
Amad|RW/RB|24|79|81|84,75,74,83,54,53,77,53|L|4|4|173|Côte d'Ivoire|51012
Mason Mount|AM/LW/CM|27|78|79|66,76,80,79,62,61,61,55|R|4|3|181|England|1a112
Diogo Dalot|RB/LB/RW|27|78|79|78,63,73,74,74,78,83,71|R|4|4|183|Portugal|2a112
Leny Yoro|CB|20|78|86|68,41,60,65,79,73,69,76|R|3|2|190|France|24000
Patrick Dorgu|LW/LB|21|78|84|86,73,72,77,72,73,77,67|L|2|3|185|Denmark|59000
Joshua Zirkzee|ST|25|77|79|68,76,73,80,42,75,69,73|R|3|4|193|Holland|35113
Manuel Ugarte|DM/CM|25|77|79|59,64,71,73,76,75,68,60|R|3|3|181|Uruguay|02302
Karl Darlow|GK|35|76|76|46,34,56,23,17,64,44,19|R|2|1|190|Wales|2a103
Ayden Heaven|CB|19|75|87|69,31,59,67,76,74,67,74|L|3|2|189|England|54013
Toby Collyer|DM/CM|22|70|76|67,50,69,68,67,69,67,56|R|5|2|183|England|13500
Harry Amass|LB/LW/CM|19|69|82|77,42,62,70,65,59,65,63|L|4|3|181|England|03102
Tom Heaton|GK|40|67|67|38,30,52,26,16,63,40,16|R|3|1|188|England|12313
Daniel Gore|CM/DM|21|66|73|72,52,64,70,61,65,81,40|R|3|3|173|England|04111
Chido Obi|ST|18|65|81|69,64,56,62,28,59,54,63|R|4|2|188|Denmark|51012
Tyler Fletcher|CM/DM|19|65|77|66,54,67,65,63,64,65,56|R|3|2|183|Scotland|13122`,
"NEW":`
Lewis Hall|LB|21|83|89|78,64,81,82,80,68,78,64|L|3|3|179|England|13501
Fabian Schär|CB|34|81|81|49,68,76,73,83,76,65,82|R|3|2|188|Switzerland|1a403
Sven Botman|CB|26|81|82|56,37,62,65,82,80,64,81|L|3|2|193|Holland|12311
Nico González|DM/CM|24|81|83|66,70,79,77,78,77,76,69|R|2|3|188|Spain|1a114
Malick Thiaw|CB|24|81|82|70,47,70,71,82,80,76,82|R|4|2|194|Germany|31013
Tino Livramento|RB/LB/RW|23|81|86|82,51,73,79,78,73,78,67|R|4|3|181|England|04101
Joelinton|CM/DM|29|80|80|68,72,76,79,82,90,89,82|R|3|3|186|Brazil|31532
Harvey Barnes|LW/RW|28|80|80|82,81,75,81,43,66,74,46|R|4|3|182|England|13401
Yoane Wissa|ST|29|80|80|80,81,70,78,31,70,77,81|R|3|3|176|Congo DR|60013
Dan Burn|CB/LB|34|79|79|42,36,66,63,79,84,71,79|L|3|2|201|England|12414
Jacob Murphy|RW|31|79|79|76,77,78,79,60,66,76,43|R|4|3|179|England|31012
Anthony Elanga|RW|24|79|81|94,70,74,80,39,65,75,67|R|5|3|178|Sweden|59011
Bazoumana Touré|LW/AM/CM|20|78|86|91,70,71,82,29,52,66,50|L|3|4|175|Côte d'Ivoire|54011
Nick Pope|GK|34|78|78|44,31,53,20,18,71,40,11|R|3|1|199|England|12102
Jacob Ramsey|CM/LW/AM|25|78|80|78,75,76,81,69,71,74,56|R|4|3|180|England|31111
Matias Fernandez-Pardo|ST/LW|21|78|84|91,77,70,82,43,76,83,58|R|3|3|182|Belgium|1a121
Lukáš Horníček|GK|24|77|79|28,32,44,12,8,64,40,11|R|2|1|194|Czech Republic|1a503
Lewis Miley|CM/RB/DM|20|77|83|68,66,76,75,76,69,74,71|R|4|3|193|England|13101
Joe Willock|CM/AM|26|76|77|74,72,74,78,72,68,70,70|R|3|3|186|England|51010
Amar Dedić|RB|23|76|81|84,62,72,80,68,78,88,60|R|4|3|180|Bosnia and Herzegovina|13312
William Osula|ST|22|75|79|88,73,60,76,25,71,70,71|R|4|3|192|Denmark|29011
Aladji Bamba|CM/DM|20|72|79|59,57,67,70,67,75,73,65|R|3|2|194|France|51011
Sean Steur|CM/DM/AM|18|72|83|71,53,71,75,64,67,73,46|R|4|3|183|Holland|12500
Ewen Jaouen|GK|20|70|77|33,30,47,10,9,75,40,11|R|2|1|197|France|12110
Park Seung Soo|LW|19|62|77|87,58,53,65,26,52,57,47|R|3|3|181|Korea Republic|1a001
Mark Gillespie|GK|34|62|62|32,30,47,22,12,61,40,11|R|3|1|192|England|02332
Leo Shahar|RB/RW|19|60|78|69,42,55,60,56,51,51,46|R|3|2|175|England|1a011
Sean Neave|ST/AM|19|59|74|64,60,53,60,22,50,53,54|R|3|2|184|England|13011
Aidan Harris|GK|19|59|72|25,26,39,12,11,47,40,13|L|3|1|181|England|02301`,
"NFO":`
Morgan Gibbs-White|AM/CM|26|83|84|76,78,83,85,63,74,86,80|R|3|4|179|England|44110
Daniel Muñoz|RB/RW|30|82|82|76,70,73,77,80,77,88,79|R|3|3|181|Colombia|3a011
Murillo|CB|24|82|84|80,55,67,71,82,83,70,79|L|3|2|180|Brazil|31022
Chris Wood|ST|34|81|81|54,82,67,71,40,80,69,87|R|3|2|191|New Zealand|1a314
Matz Sels|GK|34|81|81|44,38,63,26,14,65,40,14|R|2|1|188|Belgium|0a411
Ousmane Diomande|CB|22|81|84|80,26,52,70,80,88,80,79|R|3|2|190|Côte d'Ivoire|51014
Nikola Milenković|CB|28|80|80|54,46,62,60,81,84,74,83|R|3|2|195|Serbia|22003
Neco Williams|LB/RB|25|80|82|70,50,73,75,79,72,85,72|R|4|2|183|Wales|12131
Ola Aina|RB/LB|29|79|79|87,62,71,74,77,75,77,68|R|4|3|184|Nigeria|54013
Xaver Schlager|DM/CM|28|78|78|66,69,72,76,74,78,77,54|L|3|3|174|Austria|1a514
Ibrahim Sangaré|DM/CM|28|78|78|58,66,73,72,77,82,69,71|R|4|3|191|Côte d'Ivoire|51030
Nicolás Domínguez|DM/CM/LW|28|78|78|67,65,75,76,76,74,78,68|R|4|3|179|Argentina|13102
Callum Hudson-Odoi|LW|25|78|81|78,75,75,80,50,63,71,52|R|3|4|181|England|51012
Arnaud Kalimuendo|ST/LW/RW|24|78|81|80,79,65,79,34,72,73,72|R|4|3|178|France|61013
Igor Jesus|ST|25|77|79|68,77,65,72,36,76,72,79|R|3|3|179|Brazil|41102
Dan Ndoye|LW/RW|25|77|80|88,72,70,79,62,65,67,53|R|3|3|184|Switzerland|41012
Liam Delap|ST|23|77|82|76,77,60,75,30,79,66,73|R|5|3|186|England|13403
Dilane Bakwa|RW|23|76|80|87,72,72,77,30,64,66,44|L|2|4|180|France|64012
Nicolò Savona|RB/RW|23|75|79|68,53,69,69,74,71,67,71|R|4|2|192|Italy|13301
Jair Cunha|CB|21|75|82|66,38,59,58,74,79,66,75|R|4|2|198|Brazil|22011
Ryan Yates|DM/CM|28|75|75|48,61,67,67,75,75,66,72|R|3|2|190|England|1a203
Morato|CB/LB|25|75|78|53,37,57,60,75,80,62,76|L|2|2|192|Brazil|12113
Luca Netz|LB/LW|23|73|78|72,49,70,73,70,66,66,66|L|3|2|184|Germany|13313
James McAtee|RW/AM/CM|23|73|77|70,69,70,75,41,56,63,42|L|3|3|180|England|14211
John Victor|GK|30|71|71|38,30,42,14,11,69,40,11|R|1|1|196|Brazil|51013
Tyler Bindon|CB|21|70|78|54,46,59,64,69,73,65,70|R|3|2|190|New Zealand|13100
Steven Benda|GK|27|68|69|37,26,47,21,6,53,40,12|R|3|1|192|Germany|13313
Zach Abbott|CB/RB|20|63|75|63,34,52,54,63,66,55,60|R|3|2|186|England|13502
Eric da Silva Moreira|RB/RW|20|61|69|69,47,57,63,59,56,47,56|R|2|3|184|Germany|41013`,
"SUN":`
Granit Xhaka|DM/CM|33|85|85|44,75,85,74,78,81,84,72|L|3|3|186|Switzerland|22112
Nordi Mukiele|RB/CB/DM|28|81|81|71,50,71,73,81,80,80,78|R|3|3|187|France|51013
Omar Alderete|CB|29|81|81|58,61,63,70,81,80,71,80|L|3|2|188|Paraguay|23031
Robin Roefs|GK|23|81|85|54,32,49,13,8,64,40,14|L|3|1|192|Holland|13310
Reinildo|LB|32|80|80|78,57,69,74,79,77,80,76|L|3|3|180|Mozambique|41022
Enzo Le Fée|AM/LW/CM|26|80|81|64,72,81,82,69,64,85,45|R|3|4|173|France|16021
Noah Sadiki|DM/CM/AM|21|80|86|79,67,75,80,75,75,90,53|R|3|3|173|Congo DR|51014
Thomas Meunier|RB/RW|34|78|78|59,74,73,71,78,82,81,81|R|4|3|191|Belgium|13214
Daniel Ballard|CB|26|78|79|60,43,58,60,78,82,68,79|R|3|2|187|Northern Ireland|1a413
Brian Brobbey|ST|24|78|81|83,75,61,73,30,85,67,75|R|4|3|180|Holland|61013
Trai Hume|RB/LB/RW|24|78|80|76,52,67,70,76,76,83,70|R|3|2|180|Northern Ireland|02112
Malick Fofana|LW|21|77|83|86,69,70,83,40,46,65,32|R|5|4|170|Belgium|54010
Habib Diarra|CM/AM|22|77|82|70,70,75,77,71,71,77,58|R|2|2|178|Senegal|61003
Chemsdine Talbi|RW/LW|21|77|85|88,72,71,80,51,55,74,45|R|4|3|175|Morocco|12110
Simon Adingra|LW/RW|24|76|79|87,70,70,80,30,54,70,32|R|3|3|175|Côte d'Ivoire|61001
Dayann Methalie|LB/LW|20|75|82|88,50,65,71,71,78,77,59|L|3|3|186|France|51000
Wilson Isidor|ST|25|75|78|76,74,62,72,32,73,68,75|R|3|3|186|Haiti|41011
Chris Rigg|AM/RW/CM|19|74|84|68,68,74,76,60,56,68,47|L|3|3|177|England|1a101
Luke O'Nien|CB|31|73|73|66,58,65,67,72,74,68,68|R|4|2|179|England|1a002
Nilson Angulo|LW/RW|23|73|80|78,69,69,74,38,59,64,55|R|4|4|184|Ecuador|51600
Alan Browne|CM/DM/RW|31|72|72|70,69,70,72,69,78,90,69|R|3|3|179|Republic of Ireland|0a132
Romaine Mundle|LW|23|72|77|78,71,68,74,38,53,66,42|R|3|3|172|England|54000
Jocelin Ta Bi|RW|21|69|80|88,68,62,74,39,53,59,48|L|4|4|175|Côte d'Ivoire|61012
Melker Ellborg|GK|23|68|75|44,28,45,14,9,44,40,10|R|1|1|191|Sweden|13302
Ajibola Alese|LB/CB/LW|25|66|70|74,35,53,59,66,74,67,62|L|3|2|191|England|51011
Simon Moore|GK|36|65|65|46,31,55,24,15,57,40,20|R|3|1|191|England|3a502
Abdoullah Ba|RW/LW|23|65|72|72,58,62,68,56,55,36,50|R|3|3|174|France|54032
Timur Tutierov|ST/LW|21|63|74|74,63,51,64,20,59,57,58|R|2|3|183|Ukraine|12101`,
"TOT":`
Sandro Tonali|DM/CM|26|85|86|78,74,82,80,81,84,89,70|R|4|3|181|Italy|16113
Pedro Porro|RB/RW|26|83|84|76,73,82,79,78,75,91,71|R|3|3|173|Spain|2a002
James Maddison|CM/AM|29|82|82|66,81,86,84,57,53,55,35|R|4|4|175|England|23223
Marcos Senesi|CB|29|82|82|58,43,73,71,83,80,75,79|L|4|3|185|Argentina|2a012
Omar Marmoush|LW/ST/AM|27|82|83|87,83,76,83,34,69,73,69|R|3|4|183|Egypt|22013
Mohammed Kudus|RW/ST/AM|25|81|83|88,76,74,86,60,74,72,55|L|3|4|177|Ghana|51012
Xavi Simons|AM/LW/ST|23|81|86|75,76,79,84,61,66,79,60|R|3|4|179|Holland|39110
Dejan Kulusevski|CM/RW/AM|26|81|81|69,79,83,84,63,70,62,52|L|3|4|186|Sweden|0a212
Jan Paul van Hecke|CB|26|81|82|54,47,75,70,82,80,74,78|R|3|2|189|Holland|1a611
Micky van de Ven|CB/LB|25|81|83|90,60,65,72,80,81,71,79|L|3|3|193|Holland|1a512
Andrew Robertson|LB/LW|32|80|80|72,62,78,76,77,73,75,70|L|2|3|178|Scotland|02110
Savinho|RW/LW|22|80|85|87,72,76,84,34,52,67,45|L|2|4|176|Brazil|31012
Mateus Fernandes|CM/AM/DM|22|80|85|67,73,79,80,75,73,87,56|R|4|4|178|Portugal|32002
Dominic Solanke|ST|28|79|79|70,79,66,76,42,75,66,82|R|2|3|187|England|31012
Rodrigo Bentancur|DM/CM|29|79|79|60,68,77,76,78,72,73,64|R|4|3|187|Uruguay|22030
Kevin Danso|CB|27|79|80|69,32,57,62,78,81,66,81|R|3|2|190|Austria|51013
Destiny Udogie|LB/LW|23|79|85|88,64,73,77,75,75,75,68|L|3|3|186|Italy|59000
Richarlison|ST/LW|29|78|78|72,78,72,78,53,76,68,82|R|4|4|184|Brazil|31503
Conor Gallagher|CM/DM/AM|26|78|79|68,73,77,76,78,79,84,68|R|4|3|181|England|03302
Mathys Tel|LW/ST/AM|21|78|83|86,80,70,79,29,64,68,70|R|4|4|183|France|54022
Wilson Odobert|LW/RW|21|78|86|86,73,72,80,30,51,68,44|R|4|3|181|France|54112
Lucas Bergvall|CM/AM/DM|20|78|88|74,68,77,78,72,71,73,54|R|3|3|186|Sweden|06601
Antonín Kinský|GK|23|77|81|46,32,58,24,9,60,40,14|R|4|1|190|Czech Republic|02412
Martin Dúbravka|GK|37|77|77|49,34,62,26,19,60,40,12|R|2|1|190|Slovakia|13131
Archie Gray|DM/CB/RB|20|77|83|68,61,73,75,75,72,77,68|R|4|2|187|England|01000
Ben Davies|CB|33|74|74|52,58,70,70,75,67,52,72|L|3|3|181|Wales|13312
Brandon Austin|GK|27|67|68|42,28,47,19,17,54,40,13|R|2|1|188|England|41011
George Abbott|CM/DM/AM|20|66|77|72,62,64,66,60,63,82,52|R|3|2|175|England|2a012
Dane Scarlett|ST/LW|22|65|69|76,63,52,66,23,63,64,67|R|4|3|179|England|41012`,
"ALA":`
Toni Martínez|ST|29|78|78|75,80,62,72,31,79,75,79|R|3|3|187|Spain|02213
Antonio Blanco|DM/CM|26|78|79|50,59,74,73,76,68,76,49|R|3|3|176|Spain|1a112
Lucas Boyé|ST/AM|30|77|77|69,76,67,78,54,81,74,79|R|2|4|183|Argentina|32313
Sivera|GK|29|77|77|56,36,56,20,13,63,42,14|R|3|1|185|Spain|13121
Nahuel Tenaglia|CB/RB|30|77|77|68,44,65,74,78,79,80,73|R|3|3|181|Argentina|23102
Jonny|RB/LB/CB|32|76|76|72,53,72,74,76,69,71,66|R|4|3|170|Spain|23233
Denis Suárez|CM/LW/DM|32|74|74|63,70,77,75,64,57,59,49|R|3|3|176|Spain|13301
Aleñá|LW/CM/RW|28|74|74|66,69,74,74,58,64,68,31|L|2|4|180|Spain|23012
Ander Guevara|DM/CM|29|74|74|42,63,70,71,71,70,75,54|R|3|3|180|Spain|22012
Carlos Protesoni|DM/CM/CB|28|73|73|66,49,66,69,72,71,68,68|R|3|2|185|Uruguay|21011
Pablo Ibáñez|CM/DM|27|73|74|69,64,70,73,68,67,75,58|R|3|2|179|Spain|0a412
Nicolás Valentini|CB|25|73|76|68,35,59,62,75,73,72,72|L|3|2|185|Argentina|12512
Abde Rebbach|LW/LB|27|73|74|79,71,69,75,55,71,74,55|R|3|3|176|Algeria|3a012
Ángel Pérez|RW/RB/LW|23|72|76|88,63,63,72,67,71,83,66|R|3|3|183|Spain|22002
Miguel Rodríguez|RW|23|72|77|80,67,67,73,55,66,71,57|L|3|3|178|Spain|13302
Yusi|LB/LW|20|70|82|80,45,63,69,66,59,68,61|L|3|2|170|Morocco|26011
Ville Koski|CB/DM|24|68|71|60,28,48,48,69,69,69,67|R|3|2|185|Finland|16502
Adrián Rodríguez|GK|25|68|71|30,23,36,13,10,66,40,11|R|2|1|195|Argentina|13301
Mikel Rodríguez|CM/DM|24|67|69|70,62,67,70,53,64,73,48|R|4|2|175|Spain|14221
Mariano|ST|33|67|67|64,69,60,66,43,62,34,70|R|4|3|181|Dominican Republic|29012
Owono|GK|25|67|69|28,30,44,10,8,50,40,10|R|3|1|186|Equatorial Guinea|51020
Aitor Mañas|ST|23|64|70|56,64,47,61,30,57,54,70|L|3|2|185|Spain|14301
Hugo Novoa|RW/RB|23|64|70|78,60,59,67,50,54,54,64|R|2|3|181|Spain|13010
Selu Diallo|CM/DM/AM|22|64|70|76,61,61,68,59,78,74,32|R|3|2|187|Guinea|51011
Xanet Oláiz|CB/LB|21|63|70|64,35,44,48,64,63,62,58|L|2|2|181|Spain|13101
Tomás Mendes|CM/DM|21|62|69|62,54,54,63,50,64,66,41|R|4|2|188|Spain|61003
Carlos Ballestero|RB/LB/CB|22|61|67|75,36,46,58,59,68,68,51|R|4|2|178|Spain|13502`,
"ATH":`
Unai Simón|GK|29|85|85|49,36,57,14,11,76,44,18|R|3|1|190|Spain|12333
Aymeric Laporte|CB|32|84|84|53,52,76,70,85,79,69,84|L|3|2|189|Spain|12313
Nico Williams|LW|24|84|86|93,77,79,86,37,67,81,62|R|5|4|181|Spain|69500
Sancet|AM/CM/ST|26|82|83|74,80,80,84,69,81,83,79|R|4|4|188|Spain|13110
Vivian|CB/RB|27|82|83|76,50,61,68,82,83,79,78|R|2|2|183|Spain|13112
Iñaki Williams|RW/ST|32|80|80|92,79,74,77,47,83,84,76|R|3|4|186|Ghana|61032
Yeray|CB|31|80|80|64,49,73,66,82,75,67,75|R|3|2|181|Spain|12333
Yuri Berchiche|LB/LW|36|79|79|78,68,75,74,77,81,79,70|L|3|3|181|Spain|2a013
Ruiz de Galarreta|DM/CM|32|79|79|50,65,79,80,75,70,82,51|R|3|3|175|Spain|32102
Berenguer|RW/LW/AM|31|79|79|81,78,77,80,67,68,79,73|R|4|3|175|Spain|22113
Jauregizar|CM/DM|22|79|83|75,72,76,77,78,80,86,71|R|4|3|177|Spain|13303
Guruzeta|ST|29|78|78|71,78,73,78,52,79,79,81|R|4|3|188|Spain|2a011
Aitor Paredes|CB|26|78|79|64,42,53,57,79,77,73,79|R|3|2|186|Spain|12131
Beñat Prados|DM/CM/CB|25|77|80|67,62,71,75,76,75,78,70|R|3|2|180|Spain|12111
Areso|RB/RW|27|76|77|80,45,71,74,70,77,83,62|R|2|3|181|Spain|02113
Robert Navarro|RW/LW|24|76|79|84,71,70,78,45,66,73,49|R|3|4|178|Spain|1a410
Hugo Rincón|RB/RW|23|75|80|82,64,69,72,69,75,82,62|R|2|2|183|Spain|13312
Álvaro Djaló|RW/LW/ST|26|74|75|88,68,69,77,50,54,59,52|R|3|3|175|Spain|51002
Adama Boiro|LB/LW|24|73|77|78,59,66,70,70,74,76,65|L|3|3|183|Senegal|61012
Peio Canales|AM/CM|21|73|83|68,71,72,72,64,73,81,51|R|4|3|175|Spain|03111
Rego|DM/CM|23|73|78|60,55,65,67,73,75,71,64|R|3|2|192|Spain|12011
Maroan|ST|25|71|74|68,71,58,67,33,82,68,75|R|3|3|192|Morocco|31001
Nico Serrano|LW/RW|23|71|78|82,64,64,77,27,54,73,47|L|2|3|181|Spain|1a111
Gerenabarrena|CM/DM|23|70|75|70,57,67,70,63,69,82,54|R|3|2|173|Spain|02012
Egiluz|CB|24|70|73|53,40,46,45,71,73,62,67|R|3|2|186|Spain|13112
Álex Padilla|GK|22|69|74|33,26,42,12,6,62,40,8|R|3|1|190|Mexico|22012
Selton|AM/CM/DM|19|66|80|64,52,59,67,52,43,43,50|R|3|3|185|Spain|3a011
Mikel Santos|GK|21|63|71|33,26,41,12,9,57,40,11|L|2|1|181|Spain|1a101
Iker Monreal|CB/LB|21|63|74|65,28,47,48,63,63,52,65|L|2|2|185|Spain|23011`,
"ATM":`
Jan Oblak|GK|33|88|88|48,35,61,21,27,78,42,15|R|3|1|188|Slovenia|1a233
Julián Alvarez|ST/AM|26|86|87|86,86,82,87,58,77,82,77|R|4|4|170|Argentina|12113
Grimaldo|LW/LB/AM|30|85|85|74,77,87,85,72,65,86,44|L|2|4|171|Spain|12212
Marcos Llorente|RB/RW/CM|31|85|85|91,79,80,82,79,83,93,69|R|4|3|184|Spain|26411
Alexander Sørloth|ST/RW|30|83|83|74,83,71,74,37,83,77,86|L|4|3|195|Norway|07512
Ademola Lookman|ST/AM/LW|28|83|83|86,83,73,84,32,68,75,71|R|4|4|174|Nigeria|59522
Morten Hjulmand|DM/CM|27|83|84|70,76,78,77,80,84,91,68|R|4|3|185|Denmark|16632
Dávid Hancko|CB/LB|28|83|83|77,67,74,75,83,84,79,82|L|3|2|188|Slovakia|02132
Álex Baena|LW/CM/AM|25|83|85|78,75,83,82,66,68,78,58|R|4|3|175|Spain|22132
Pablo Barrios|CM/DM|23|83|87|80,71,78,83,75,78,87,55|R|3|3|183|Spain|13402
Juan Musso|GK|32|82|82|46,36,56,18,12,70,40,15|R|3|1|191|Argentina|2a014
Cristian Romero|CB|28|82|82|64,48,62,64,83,81,69,86|R|2|3|185|Argentina|33112
Giuliano|RW/LW|23|82|87|92,76,75,80,57,83,91,67|R|3|3|173|Argentina|1a104
Koke|CM/DM|34|81|81|50,72,84,77,76,77,81,61|R|4|3|176|Spain|22014
Robin Le Normand|CB|29|81|81|66,31,60,63,81,80,69,84|R|3|2|187|Spain|23302
Pubill|CB/RB|23|81|84|79,56,71,74,81,82,81,84|R|3|2|190|Spain|1a113
Lee Kang In|RW/AM/CM|25|80|82|72,76,81,83,52,63,72,65|L|3|4|173|Korea Republic|2a001
Johnny Cardoso|DM/CM|24|80|82|74,67,75,77,79,78,75,75|R|2|3|185|United States|12012
Obed Vargas|DM/CM/LW|20|72|82|74,54,67,72,67,64,78,48|R|3|3|175|Mexico|23001
Rodri Mendoza|CM/AM|21|71|80|68,64,71,73,66,66,66,48|R|3|3|181|Spain|1a111
Carlos Martín|LW/RW/ST|24|70|74|76,70,64,70,40,68,67,65|R|4|3|180|Spain|33011
Arnau Ortiz|LW|24|69|72|78,68,65,69,31,54,58,57|R|3|3|175|Spain|13102
Aleksa Purić|CB|23|67|71|64,41,53,50,66,73,54,68|R|3|2|196|Serbia|03321
Salvi Esquivel|GK|20|64|73|15,26,38,11,7,56,40,12|L|1|1|190|Spain|13113
Iker Luque|RW|21|64|72|76,61,59,64,36,50,52,41|R|3|3|168|Spain|23011
Rayane Belaid|AM/RW/CM|21|64|72|67,58,61,67,55,58,61,60|R|4|3|175|Spain|23100
Dani Martinez|CB/LB/DM|22|63|68|65,34,52,53,62,63,53,64|L|2|2|186|Spain|14101
Miguel Cubo|ST|18|63|76|66,63,53,61,26,60,52,61|R|3|3|184|Spain|1a101`,
"BAR":`
Rodri|DM/CM|30|90|90|62,78,86,81,85,81,81,79|R|4|3|190|Spain|22012
Pedri|CM/DM/AM|23|90|93|76,75,89,91,77,75,89,50|R|4|4|174|Spain|13010
Lamine Yamal|RW|19|90|95|86,84,87,93,38,61,76,33|L|3|5|180|Spain|44001
Raphinha|LW/RW/AM|29|88|88|90,86,85,87,54,76,91,74|L|4|4|176|Brazil|31021
Frenkie de Jong|CM/DM/AM|29|86|86|77,70,85,84,77,77,87,72|R|3|4|181|Holland|1a502
Joan García|GK|25|86|88|46,33,66,22,7,59,40,12|R|3|1|193|Spain|02112
Pau Cubarsí|CB|19|86|92|78,44,69,77,85,81,75,82|R|4|2|183|Spain|23103
Jules Koundé|RB/CB/RW|27|85|86|82,53,74,78,83,83,85,78|R|3|3|180|France|49014
Eric García|CB/RB/DM|25|85|87|79,58,77,76,86,82,80,78|R|3|2|183|Spain|2a012
Fermín|AM/CM/LW|23|85|88|80,84,80,84,63,72,88,76|R|4|3|174|Spain|12301
Dani Olmo|AM/CM/LW|28|84|84|74,79,82,85,51,59,68,43|R|4|4|179|Spain|1a212
João Cancelo|LB/RB/RW|32|83|83|84,72,84,85,77,72,80,72|R|4|4|181|Portugal|2a002
Gavi|CM/DM/LW|21|83|90|76,66,78,85,68,70,84,42|R|3|3|173|Spain|13102
Anthony Gordon|LW/ST|25|82|84|90,78,77,82,50,71,81,59|R|3|3|183|England|1a501
Karim Adeyemi|RW/LW/AM|24|82|84|96,80,72,82,36,69,77,75|L|3|3|180|Germany|45013
Balde|LB/LW|22|82|86|90,52,75,79,77,69,77,68|L|4|3|175|Spain|54002
Wojciech Szczęsny|GK|36|81|81|36,34,63,16,20,65,45,16|R|3|1|196|Poland|12113
Gerard Martín|CB/LB/LW|24|79|82|74,53,75,70,80,79,73,70|L|3|3|186|Spain|12011
Andreas Christensen|CB/CM/DM|30|79|79|72,32,67,69,81,71,58,78|R|3|2|189|Denmark|1a102
Gabriel Jesus|ST/AM|29|79|79|78,79,74,84,39,68,61,76|R|3|4|175|Brazil|31013
Marc Bernal|DM/CM|19|78|92|70,62,73,77,73,79,79,52|L|3|3|193|Spain|2a012
Roony Bardghji|RW|20|74|81|76,71,70,78,27,58,62,25|L|4|4|173|Sweden|13013
Héctor Fort|RB/LB/RW|19|72|85|84,60,66,70,67,66,65,64|R|3|3|185|Spain|13102
Xavi Espart|RB/DM/CM|19|67|79|76,46,64,66,64,56,55,62|R|4|3|175|Spain|1a001
Jesse Eugen Bisiwu|LW/RW/ST|18|67|82|86,62,59,72,32,59,63,60|R|4|4|181|Belgium|61001
Álvaro Cortés|CB|21|66|75|64,35,54,54,67,65,55,69|L|2|2|190|Spain|12001
Hamza Abdelkarim|ST|18|65|82|74,62,52,63,23,69,62,68|L|4|3|185|Egypt|22301
Guille Fernández|CM/AM|18|64|80|66,61,58,65,55,63,68,47|R|3|2|181|Spain|2a322`,
"BET":`
Isco|AM/CM/DM|34|83|83|57,78,85,86,59,60,67,55|R|4|5|176|Spain|12014
Fornals|CM/AM/DM|30|81|81|66,75,83,80,74,72,81,50|R|3|4|178|Spain|2a011
Antony|RW|26|81|81|86,81,79,82,48,71,76,45|L|2|5|172|Brazil|22111
Abde|LW|24|81|83|89,75,73,84,37,70,78,50|R|3|4|177|Morocco|23112
Giovani Lo Celso|AM/CM/DM|30|80|80|74,77,82,81,67,68,67,64|L|3|4|177|Argentina|13111
Bartra|CB|35|79|79|68,59,70,71,80,76,67,78|R|3|3|184|Spain|12011
Diego Llorente|CB|32|79|79|60,41,63,68,81,76,65,77|R|3|2|186|Spain|1a411
Cucho Hernández|ST/AM|27|79|80|81,78,75,81,45,78,80,77|R|4|4|176|Colombia|32413
Natan|CB|25|79|81|66,33,59,66,79,80,73,77|L|2|2|188|Brazil|41013
Marc Roca|DM/CM|29|78|78|54,66,75,74,76,73,68,69|L|3|3|184|Spain|2a013
Troy Parrott|ST/AM|24|78|80|74,78,66,77,45,74,77,71|R|4|3|185|Republic of Ireland|13112
Aitor Ruibal|RW/RB/LW|30|77|77|80,76,73,75,69,70,67,72|R|3|3|176|Spain|32013
Fran García|LB/LW|26|77|78|87,50,69,75,71,74,83,54|L|3|3|169|Spain|2a131
Fidalgo|CM/AM/DM|29|77|77|77,67,77,80,60,65,80,58|R|4|4|174|Mexico|12112
Álvaro Valles|GK|29|77|77|41,32,68,13,9,65,40,10|R|4|1|191|Spain|32032
Héctor Bellerín|RB/RW|31|76|76|78,54,70,74,72,65,69,60|R|2|3|178|Spain|2a022
Riquelme|LW/AM/RW|26|76|77|80,72,73,76,50,58,65,51|R|3|3|174|Spain|1a101
Diego Conde|GK|27|76|77|42,31,45,18,14,62,40,14|R|3|1|188|Spain|13121
Valentín Gómez|CB/LB|23|76|81|78,33,64,71,76,76,80,75|L|2|2|181|Argentina|13112
Nelson Deossa|DM/CM/AM|26|75|76|77,76,72,74,73,78,76,69|L|3|3|185|Colombia|22010
Junior Firpo|LB/LW|29|74|74|76,61,70,70,72,73,67,72|L|3|3|184|Dominican Republic|51012
Facundo Bernal|DM/CM|22|74|79|70,59,69,70,70,76,76,69|R|3|2|187|Uruguay|12102
Iker Losada|AM/LW/CM|25|72|74|70,71,70,73,40,58,55,64|R|3|3|175|Spain|13112
Pablo García|RW/LW|20|70|81|79,70,66,71,43,67,59,55|L|3|3|175|Spain|22411
Ángel Ortiz|RB|22|70|76|80,49,64,68,64,64,71,52|R|3|2|167|Spain|13411
Gonzalo Petit|ST|19|69|85|52,69,60,67,28,59,68,78|R|3|3|191|Uruguay|1a010
Manu González|GK|19|64|77|25,27,40,16,11,44,40,11|R|3|1|189|Spain|12102`,
"CEL":`
Iago Aspas|RW/ST/AM|39|81|81|72,84,81,83,37,62,49,77|L|4|3|176|Spain|12011
Borja Iglesias|ST|33|80|80|62,83,71,74,40,77,64,83|R|3|3|187|Spain|33133
Marcos Alonso|CB/LB|35|79|79|54,74,81,74,80,77,74,79|L|3|3|188|Spain|11313
Aleix Febas|CM/DM|30|79|79|74,68,78,82,70,71,84,36|R|3|3|172|Spain|13301
Carl Starfelt|CB|31|78|78|72,31,58,69,78,80,77,77|R|3|2|187|Sweden|13513
Ionuț Andrei Radu|GK|29|78|78|54,37,58,23,12,65,40,16|R|2|1|188|Romania|1a210
Ilaix Moriba|CM/DM|23|78|82|72,71,73,76,76,79,81,67|R|4|4|185|Guinea|65011
Javi Galán|LB/LW|31|77|77|78,57,75,77,74,72,76,70|L|2|4|170|Spain|1a313
Javi Rueda|RB/RW|24|76|78|88,64,71,74,70,67,72,56|R|2|2|177|Spain|13113
Matías Vecino|CM/DM/AM|34|76|76|52,73,74,76,77,73,56,83|R|3|3|187|Uruguay|12032
Carreira|RB/RW/LW|25|76|79|76,58,73,76,71,66,76,65|R|3|3|170|Spain|13332
Williot Swedberg|LW/CM/AM|22|76|82|74,71,75,78,61,62,78,60|R|4|3|187|Sweden|12211
Álvaro Núñez|RB/RW/CB|26|76|77|76,51,75,74,72,74,83,52|R|3|3|177|Spain|13313
Javi Rodríguez|CB/RB|23|76|80|72,50,68,71,76,76,78,72|R|3|3|178|Spain|22101
Ferran Jutglà|ST/RW/LW|27|75|76|76,76,66,77,29,77,74,67|R|4|3|175|Spain|12113
Altay Bayındır|GK|28|75|75|30,32,55,18,14,68,40,14|R|2|1|198|Turkey|12012
Hugo Álvarez|LW/RW|23|75|80|70,68,73,76,62,59,62,55|R|3|3|176|Spain|22002
Pablo Durán|ST/LW/AM|25|74|76|71,75,65,73,36,67,69,68|R|3|3|176|Spain|11112
Miguel Román|CM/DM|23|74|79|63,62,75,71,70,65,73,54|R|3|3|178|Spain|12011
Iván Villar|GK|29|72|72|32,32,46,19,10,52,40,16|R|2|1|186|Spain|12311
Carles Pérez|RW/LW|28|72|72|76,72,69,74,37,61,62,60|L|2|4|173|Spain|13102
Couhaib Driouech|LW|24|72|76|92,65,61,75,26,63,69,40|R|3|3|175|Morocco|22013
Jones El-Abdellaoui|RW/LW|20|72|80|86,66,64,72,30,60,63,54|R|2|3|184|Morocco|23011
Stefan Bajcetic|DM/CM/CB|21|72|80|68,52,67,73,71,62,42,54|R|3|3|185|Spain|2a002
Yoel Lago|CB|22|71|76|60,26,57,58,72,71,64,73|R|3|2|185|Spain|14010
Abdoulaye Faye|CB|21|71|82|76,34,52,64,71,72,65,70|L|3|2|191|Senegal|61000
Hugo González|RW/LW/RB|23|68|72|68,67,66,68,36,54,56,56|R|4|3|177|Spain|13112`,
"DEP":`
José María Giménez|CB|31|82|82|68,46,60,62,83,80,64,82|R|3|2|185|Uruguay|23011
Pierre-Emerick Aubameyang|ST|37|79|79|82,81,71,78,36,63,60,73|R|4|4|187|Gabon|3a012
Angeliño|LB/LW|29|78|78|70,70,79,80,74,65,77,67|L|3|4|171|Spain|12413
Marc Casadó|DM/CM|22|78|82|60,64,72,77,76,63,68,62|R|4|3|172|Spain|13101
Leo Román|GK|26|77|78|48,34,50,17,12,68,44,12|R|3|1|189|Spain|3a012
Yeremay|LW/ST/AM|23|77|82|86,74,73,80,22,55,73,32|R|3|4|170|Spain|22102
Mario Soriano|AM/CM/ST|24|75|77|81,72,72,77,54,72,72,42|R|3|3|163|Spain|22322
Álvaro Ferllo|GK|28|74|74|48,30,49,21,10,59,40,9|R|3|1|186|Spain|2a011
Luismi Cruz|RW/AM/LW|25|74|77|88,62,71,77,48,60,65,44|L|3|3|166|Spain|16102
Loureiro|CB/RB/DM|29|73|73|72,51,57,69,73,79,82,69|R|3|2|178|Spain|2a013
Giacomo Quagliata|LB/LW|26|73|74|82,53,66,69,66,72,90,54|L|3|2|180|Italy|23011
Villares|CM/DM|30|73|73|74,66,70,70,71,79,85,68|R|3|3|180|Spain|22012
Lucas Noubi|CB/RB/DM|21|73|81|74,26,55,65,71,79,70,65|R|3|2|184|Belgium|41013
Alti|RB/RW|25|73|77|76,66,71,73,68,68,80,63|R|3|3|170|Spain|23131
Mella|RW/RB/LW|21|73|81|92,67,64,74,25,56,79,48|L|4|4|171|Spain|2a131
Lorenzo Amatucci|CM/DM|22|73|77|72,55,72,74,74,72,86,52|R|3|2|172|Italy|13313
Ximo Navarro|RB/CB|36|72|72|72,58,63,69,71,77,78,68|R|3|3|176|Spain|13533
Riki|CM/DM|28|72|72|68,66,70,72,59,63,79,46|R|3|3|175|Spain|1a112
Zakaria Eddahchouri|ST|26|72|73|66,72,66,67,43,73,67,72|R|3|3|187|Holland|22021
Dani Barcia|CB|23|71|78|58,51,51,62,70,73,61,72|L|3|2|186|Spain|13111
Jonathan Asp-Jensen|LW/AM/CM|20|69|77|70,64,69,69,54,59,69,53|R|5|3|181|Denmark|0a302
Bil Nsongo|ST|21|69|79|72,68,56,68,29,76,64,66|R|3|3|185|Cameroon|54002
José Ángel|DM/CM|34|69|69|55,60,64,64,64,77,90,48|L|3|2|183|Spain|2a130
Germán Parreño|GK|33|68|68|36,30,52,16,17,65,40,19|R|3|1|189|Spain|22132
Arnau Comas|CB|26|68|69|64,35,57,54,68,73,63,66|R|3|2|191|Spain|13411
Charlie Patiño|CM/DM/AM|22|67|72|64,48,67,67,64,67,82,59|L|3|2|181|England|1a011
Bright Ede|CB|19|66|84|75,37,49,50,65,71,58,64|L|3|2|193|Poland|41012
Teun Gijselhart|CM/DM|21|64|73|70,59,60,66,51,56,68,47|R|2|2|181|Holland|02401
Jairo Noriega|AM/CM|22|64|70|68,58,63,65,54,59,51,56|L|3|3|181|Spain|22002`,
"ELC":`
Thomas Lemar|CM/AM/LW|30|77|77|72,74,78,79,67,61,65,54|L|3|4|171|France|51031
Bigas|CB|36|76|76|57,54,66,65,76,79,75,74|L|4|2|181|Spain|2a013
Matías Dituro|GK|39|76|76|40,36,70,28,18,72,42,12|R|3|1|191|Argentina|2a313
Valera|LW/LB/RW|24|76|79|88,67,72,76,66,62,79,52|L|3|3|170|Spain|1a303
Marc Aguado|DM/CM|26|74|75|64,54,72,71,69,69,79,52|R|3|2|178|Spain|12311
Víctor Chust|CB|26|74|75|68,36,61,62,76,71,60,70|R|5|2|182|Spain|2a132
Kevin Lomónaco|CB|24|74|76|72,49,67,71,74,75,74,73|R|3|2|192|Argentina|13031
Facundo Buonanotte|AM/RW/CM|21|74|81|74,70,73,75,30,45,44,50|L|3|3|174|Argentina|1a011
Ezequiel Ponce|ST|29|72|72|74,71,60,72,37,76,71,78|R|3|3|178|Argentina|23103
Josan|RW/RB|36|72|72|77,69,67,72,66,48,61,62|R|3|4|175|Spain|12111
Gonzalo Villar|CM/AM/DM|28|72|72|52,60,72,73,69,68,69,49|R|3|3|181|Spain|23102
Fer Niño|ST/AM|25|72|75|74,72,58,69,34,78,76,71|R|3|3|191|Spain|13131
Martim Neto|CM/DM/AM|23|72|77|76,69,70,75,60,69,77,49|R|3|3|184|Portugal|12103
Lucas Cepeda|LW/CM/AM|23|71|77|81,72,64,71,50,75,70,56|L|2|3|177|Chile|33012
Tete Morente|LW/RW/LB|29|71|71|77,67,69,70,45,65,70,67|R|3|3|184|Spain|23132
Rubén Sánchez|RB/RW|25|71|74|83,60,64,68,65,70,82,62|R|3|3|185|Spain|23011
Grady Diangana|AM/RW/CM|28|70|70|82,64,64,71,34,62,63,49|L|3|4|180|Congo DR|41012
Yago Santiago|LW/RW|23|70|75|86,61,65,71,33,54,57,45|R|3|3|178|Spain|13112
Federico Redondo|CM/DM|23|70|77|71,61,67,70,66,76,79,60|R|3|2|188|Argentina|1a111
Buba Sangaré|RB/CB/RW|18|69|82|83,44,61,67,66,64,68,65|R|3|2|183|Spain|51000
Matia Barzić|CB|22|68|74|60,36,47,45,66,77,71,65|R|3|2|190|Croatia|13212
Abiel Osorio|ST/AM|24|68|70|79,66,53,64,35,81,79,71|R|4|4|181|Argentina|24003
Bambo Diaby|CB|28|67|67|63,35,54,54,63,80,52,62|R|3|2|186|Senegal|61012
Iturbe|GK|22|66|71|49,30,49,16,8,56,40,12|R|3|1|186|Spain|03011
Ali Houary|AM/CM|20|65|75|70,57,62,69,41,54,56,45|R|3|3|178|Morocco|32012
Adam Boayar|ST|20|64|76|71,64,48,64,27,53,55,68|R|3|3|178|Morocco|22002
Álex Sánchez|RW/LW/AM|20|62|73|66,54,61,63,38,38,35,52|L|3|3|174|Spain|12310
Rafa Núñez|RW/LW|24|61|65|59,59,60,64,35,44,55,40|R|4|3|181|Dominican Republic|32002`,
"ESY":`
Marko Dmitrović|GK|34|79|79|37,40,59,14,19,79,45,20|L|2|1|194|Serbia|10113
Edu Expósito|AM/CM/DM|30|77|77|64,74,80,78,73,69,75,62|R|5|3|178|Spain|2a031
Puado|LW/ST/AM|28|77|77|78,77,71,77,51,74,81,73|R|3|4|177|Spain|32111
Leandro Cabrera|CB|35|76|76|46,45,60,55,77,81,74,85|L|2|2|190|Uruguay|33111
Gorosabel|RB|29|76|76|76,51,70,72,74,68,67,70|R|2|2|174|Spain|1a312
Urko González|DM/CM|25|76|79|63,45,67,68,76,75,68,72|R|3|2|189|Spain|02312
Cala|AM/ST/RW|26|75|76|76,74,75,76,62,67,82,55|L|3|3|175|Spain|12312
Kike García|ST/AM|36|75|75|44,78,66,69,44,73,55,81|R|4|3|186|Spain|1a412
Pere Milla|LW/ST/AM|33|75|75|74,75,73,74,55,70,76,82|L|3|3|184|Spain|33011
Unai Núñez|CB/RB|29|75|75|62,24,51,51,75,76,68,75|R|2|2|186|Spain|12132
Pol Lozano|DM/CM|26|75|76|64,60,72,68,72,71,81,58|R|3|3|177|Spain|03300
Omar El Hilali|RB/CB/DM|22|75|81|82,41,65,67,72,77,82,60|R|2|3|183|Morocco|22012
Quilindschy Hartman|LB|24|75|77|76,55,75,74,71,73,74,52|L|3|3|183|Holland|11132
Tyrhys Dolan|RW/LW|24|74|76|81,67,72,76,55,64,76,53|R|3|4|168|England|34012
Roberto Fernández|ST|24|74|76|77,74,65,71,53,78,82,73|R|3|3|186|Spain|13112
Jofre|RW/LW|25|73|77|80,71,70,73,41,61,63,59|R|3|3|175|Spain|02311
Javi Hernández|RW/ST/AM|22|73|78|73,71,72,75,37,53,58,48|L|4|3|176|Spain|12012
Marcos Fernández|ST|23|72|79|74,72,62,72,32,74,73,67|R|3|3|176|Spain|11110
Gabriel Moscardo|DM/CM/CB|20|72|84|63,52,62,71,70,78,70,63|R|3|3|185|Brazil|12101
Vanja Drkušić|CB/RB|26|71|72|71,32,50,48,69,76,62,75|R|3|2|186|Slovenia|12302
Clemens Riedel|CB/RB|23|70|75|59,30,58,58,70,70,60,67|R|3|2|186|Germany|0a503
Rafa Bauza|DM/CM|21|68|76|62,63,66,65,66,68,68,67|R|3|2|183|Spain|22301
Roger Hinojo|LB/CB/DM|21|68|75|78,44,63,66,63,63,74,61|L|3|2|180|Spain|14101
Fortuño|GK|24|65|68|42,28,46,17,9,55,40,13|R|3|1|183|Spain|12112
Llorenç Serred|GK|20|62|72|34,26,40,16,7,42,40,14|R|3|1|181|Spain|13101`,
"GET":`
David Soria|GK|33|80|80|40,38,52,18,22,76,43,23|R|3|1|192|Spain|22012
Dakonam Djené|CB/RB/DM|34|77|77|64,43,67,68,77,77,74,73|R|4|2|178|Togo|61012
Zaid Romero|CB/LB|26|77|78|74,30,53,62,77,87,89,79|L|3|2|192|Argentina|23004
Martín Satriano|ST/LW|25|77|79|74,76,66,74,45,79,75,79|R|3|3|187|Uruguay|33001
Johan Mojica|LB/LW|33|76|76|86,65,74,74,70,72,71,62|L|2|3|185|Colombia|44010
Borja Mayoral|ST|29|76|76|62,77,70,75,39,64,60,80|R|4|3|181|Spain|23112
Christantus Uche|ST/AM/CM|23|75|79|67,74,68,72,61,78,65,79|R|3|3|190|Nigeria|69012
Enes Ünal|ST|29|75|75|53,78,68,74,40,68,41,77|R|4|3|187|Turkey|22011
Orel Mangala|DM/CM|28|75|75|58,57,70,77,71,72,68,51|R|3|3|178|Belgium|61034
Kiko Femenía|RB/RW/DM|35|74|74|67,58,69,69,74,66,72,61|R|3|3|174|Spain|1a010
Abdelkabir Abqar|CB|27|74|75|53,31,53,59,74,76,65,77|R|3|2|188|Morocco|31012
Terrats|RW/CM/AM|25|74|77|64,69,75,75,69,68,68,65|L|3|3|181|Spain|23001
Sebastián Boselli|CB/RB/DM|22|74|79|74,52,63,66,73,78,79,74|R|3|2|183|Uruguay|12313
Mario Martín|CM/DM/AM|22|74|79|66,63,70,73,71,78,86,76|R|3|3|177|Spain|02102
Yvan Neyou|CM/DM|29|73|73|62,63,71,76,73,72,76,66|R|3|2|180|Cameroon|59010
Andrés García|RB/RW|23|73|79|74,64,69,73,71,64,65,64|R|4|3|183|Spain|12113
Saba Sazonov|CB|24|73|75|50,40,58,60,73,68,38,75|R|3|2|194|Georgia|06012
Francho Serrano|CM/RW/RB|24|72|75|87,59,70,72,69,79,91,47|R|4|2|180|Spain|03111
Juanmi|ST/LW|33|71|71|70,71,67,73,33,58,63,77|R|3|3|172|Spain|12032
Jiří Letáček|GK|27|69|70|36,32,47,14,10,81,40,16|R|2|1|196|Czech Republic|12412
Davinchi|LB/LW|18|69|81|76,49,58,67,64,64,68,52|L|2|2|181|Spain|14102
Berrocal|CB|27|69|70|58,38,50,53,70,74,73,67|R|2|2|184|Spain|12011
Jean Ives Valou|CB/LB|20|66|73|62,31,54,57,66,70,64,63|L|3|2|188|Côte d'Ivoire|51023
Ismael Bekhoucha|RB|21|64|75|76,40,55,63,58,66,70,50|R|2|2|181|Morocco|31011
Risco|AM/CM|20|62|69|54,57,62,63,42,44,34,46|L|2|3|179|Spain|13311
Joselu Pérez|ST|22|60|67|66,60,47,57,30,52,53,58|R|3|2|183|Spain|13010
Jorge Montes|LB/LW|22|59|64|66,29,51,55,57,55,51,55|L|2|2|188|Spain|13030
Jorge Benito|GK|20|58|70|31,26,43,12,6,55,40,13|R|3|1|181|Spain|11002`,
"LEV":`
Mathew Ryan|GK|34|79|79|52,37,64,25,16,64,40,12|R|4|1|183|Australia|13323
Aïssa Mandi|CB/RB|34|79|79|55,46,71,68,80,75,63,78|R|3|2|186|Algeria|3a013
Manu Sánchez|LB|25|76|78|78,45,67,70,72,67,78,66|L|3|3|171|Spain|13013
Iván Romero|ST/LW/AM|25|75|78|84,73,65,78,44,68,79,67|R|3|3|172|Spain|12213
Karl Edouard Etta Eyong|ST|22|75|80|77,74,61,70,45,76,71,78|R|3|3|181|Cameroon|51012
Jeremy Toljan|RB/RW|31|74|74|84,53,69,71,67,71,78,49|R|5|3|181|Germany|41012
Brugui|ST/LW/RW|29|74|74|86,70,64,75,43,69,82,74|L|3|3|174|Spain|22012
Dela|CB/RB|27|74|75|68,63,70,64,74,76,76,74|R|3|2|179|Spain|23023
Olasagasti|CM/DM/LW|25|74|77|59,65,74,71,70,73,83,62|L|3|2|176|Spain|12313
Hugo Sotelo|CM/DM|22|74|80|67,66,76,73,68,66,70,58|R|3|3|180|Spain|13112
Thiago Fernández|LW|22|74|78|83,67,68,78,52,55,68,45|R|2|3|175|Argentina|13301
Oriol Rey|CM/DM/CB|28|73|73|54,61,72,72,70,74,85,58|L|3|2|177|Spain|00112
Enzo Bardeli|CM/AM/LW|25|73|76|70,67,72,76,54,53,91,49|R|3|3|173|France|12310
Víctor García|RW/RB|28|72|72|77,68,69,71,58,66,77,68|R|3|3|180|Spain|1a013
Dani Requena|CM/AM/DM|22|70|77|66,62,69,74,59,70,70,56|R|3|3|186|Spain|1a121
Kareem Tunde|RW/LW|20|69|81|82,61,62,69,51,67,69,42|L|2|3|177|Spain|44012
Pablo Campos|GK|24|69|71|26,28,47,13,8,67,40,13|R|4|1|188|Spain|23031
Paco Cortés|LW|18|68|83|76,60,62,73,31,44,64,39|R|3|4|178|Spain|23010
Petar Ratkov|ST|22|68|73|62,69,52,67,31,67,56,74|R|3|2|193|Serbia|12300
Cabello|CB/LB|22|67|75|68,39,56,54,68,69,71,66|L|3|2|181|Spain|21021
Tay Abed|RW|21|67|77|78,60,61,71,44,57,62,53|L|3|3|175|Israel|22520
Nacho Pérez|RB|17|67|80|78,37,59,62,62,57,68,41|R|3|2|176|Spain|12001
Xavi Grande|RB/RW|21|67|78|73,42,63,64,64,59,65,59|R|3|2|181|Spain|13101
Dani Martín|GK|20|62|73|34,24,48,18,8,49,42,11|R|3|1|188|Spain|23102
Martín Wilhelm Krug|CB|20|62|73|54,30,46,50,60,68,53,67|R|3|2|192|Panama|33010
Ifeanyi Ndukwe|CB|18|61|73|68,24,48,59,59,66,50,65|R|4|2|198|Austria|44100
Álex Primo|GK|22|60|65|35,24,40,12,7,39,40,11|R|2|1|187|Spain|13301`,
"MGA":`
Chupe|ST|21|76|83|80,76,60,73,24,75,70,70|R|3|2|185|Spain|23310
Pablo Martínez|CM/LW/DM|28|76|76|70,72,76,76,65,72,85,56|R|3|3|181|Spain|22112
Alfonso Herrero|GK|32|75|75|50,32,52,16,13,66,40,12|R|3|1|183|Spain|10114
Calero|CB|30|75|75|54,42,66,67,76,70,58,76|R|3|2|183|Spain|03121
Larrubia|RW|24|75|77|84,67,69,80,38,59,87,51|L|4|3|172|Spain|13110
Jens-Lys Cajuste|DM/CM|26|73|74|64,63,68,73,71,75,75,66|R|4|3|188|Sweden|31011
Murillo|CB/RB/DM|25|72|76|66,34,56,62,72,78,77,60|R|3|2|181|Spain|13113
Salinas|LB/LW|25|72|76|76,56,65,69,68,66,79,64|L|2|2|179|Spain|1a111
Dani Lorenzo|AM/CM/ST|23|72|78|83,60,68,74,58,59,62,64|R|3|3|176|Spain|22131
Adrián Niño|ST/LW|22|72|79|82,69,59,75,27,61,63,65|R|3|3|184|Spain|13110
Puga|RB/RW|25|71|74|84,38,59,73,65,65,79,52|R|3|2|175|Spain|1a012
Joaquín Muñoz|LW|27|71|72|88,63,64,73,24,60,54,44|L|5|3|173|Spain|12010
Izan Merino|DM/CM|20|70|79|68,52,64,67,67,76,84,55|R|3|2|181|Spain|23012
Juan Cruz|RW/AM/LW|26|70|71|74,69,69,71,32,48,56,42|L|3|3|178|Spain|13012
Dotor|AM/CM/ST|25|70|73|51,66,68,71,62,64,73,56|R|3|3|180|Spain|12110
Einar Galilea|CB|32|69|69|49,33,44,48,68,77,64,67|L|2|2|185|Spain|13031
Rafita|RB/LB/RW|21|68|78|78,35,58,66,63,61,67,61|R|4|2|170|Spain|22010
Rafa Rodríguez|AM/ST/CM|23|68|73|73,67,61,67,48,67,59,47|R|3|3|180|Spain|0a313
Jauregi|ST|30|68|68|60,69,52,62,25,74,51,72|R|3|2|184|Spain|13003
Álex Pastor|CB|26|67|68|49,27,51,53,66,73,66,69|R|3|2|186|Spain|23032
Aarón Ochoa|LW/AM/ST|19|66|82|61,61,63,72,40,54,51,39|R|3|3|167|Republic of Ireland|1a002
Lobete|LW/ST/RW|25|66|70|75,65,58,67,23,61,64,64|R|4|3|181|Spain|12002
Dani Sánchez|LB/LW|26|65|66|70,54,59,64,60,63,60,55|L|3|2|171|Spain|1a332
Ángel Recio|CB|23|65|72|66,27,46,49,65,70,64,63|R|3|2|185|Spain|13212
Ramón Enríquez|CM/DM|25|65|67|56,61,68,67,58,55,32,54|R|3|3|173|Spain|13032
Haitam Abaida|RW/LW|24|63|66|74,54,57,67,25,39,31,38|L|3|3|172|Morocco|23103
Carlos López|GK|21|62|72|36,26,46,16,5,44,40,11|R|3|1|184|Spain|13300
Moussa Diarra|CB|24|61|65|52,35,49,45,59,63,35,59|R|2|2|188|Mali|61010
Andrés Céspedes|GK|22|58|64|26,21,32,14,8,57,40,13|R|2|1|186|Spain|12312`,
"OSA":`
Ante Budimir|ST|35|82|82|64,83,63,74,36,81,75,92|L|4|3|190|Croatia|23010
Sergio Herrera|GK|33|79|79|48,36,50,21,15,67,42,14|R|3|1|192|Spain|22011
Enzo Boyomo|CB|24|79|82|76,38,59,57,78,86,80,76|R|2|2|181|Cameroon|51022
Valentin Rosier|RB/RW|29|78|78|80,60,72,77,75,76,79,63|R|2|3|175|France|41012
Aitor Fernández|GK|35|77|77|56,32,53,18,14,52,40,20|R|2|1|181|Spain|13233
Rubén García|RW|33|77|77|74,75,79,77,47,53,66,54|L|2|4|172|Spain|2a033
Catena|CB|31|77|77|58,39,61,54,77,78,76,82|R|3|2|194|Spain|32011
Moncayola|CM/DM/RW|28|77|77|63,70,76,76,73,76,78,55|R|4|3|189|Spain|2a333
Moi Gómez|CM/DM|32|76|76|60,71,78,77,66,62,77,60|R|5|4|176|Spain|03312
Lucas Torró|DM/CM|32|76|76|46,64,68,67,75,76,77,76|R|3|2|190|Spain|22311
Diego Rico|LB/CB|33|76|76|68,57,76,71,75,76,69,68|L|2|2|183|Spain|12032
Romain Del Castillo|RW|30|76|76|82,72,75,79,41,66,70,63|L|3|3|172|France|12031
Aimar Oroz|AM/CM/LW|24|76|78|67,73,76,78,65,67,78,65|R|3|3|177|Spain|13312
Abel Bretones|LB/LW|25|76|79|77,68,71,71,72,80,81,66|L|3|3|188|Spain|03101
Raúl García|ST/AM|25|75|78|68,76,63,70,29,70,63,80|R|3|3|192|Spain|02310
Raúl Moro|LW/RW|23|75|80|84,66,70,78,27,51,55,31|R|3|3|168|Spain|12032
Dubasin|RW/LW/ST|26|74|75|79,73,69,73,36,64,75,68|R|4|4|181|Spain|1a310
Herrando|CB|25|74|77|46,37,57,65,75,73,68,77|L|3|2|190|Spain|1a201
Kike Barja|LW/RW|29|73|73|74,69,70,73,37,59,63,59|R|3|3|179|Spain|02131
Iker Muñoz|DM/CM|23|73|77|54,64,66,70,71,70,68,72|R|3|3|180|Spain|03321
Osambela|CB/DM/CM|21|66|77|62,55,57,64,65,70,65,67|R|3|2|186|Spain|12101
Rockson Yeboah|CB|21|65|75|73,36,43,52,62,72,57,62|R|3|2|189|Ghana|59001
Arguibide|RB/RW|21|63|73|70,49,58,63,59,58,64,51|R|3|3|178|Spain|13013
Mauro Echegoyen|DM/CM|21|63|73|65,48,55,59,61,63,64,55|L|3|2|176|Spain|13301`,
"RAC":`
Sergio Canales|RW/AM/LW|35|78|78|77,76,80,77,63,70,67,50|L|3|4|176|Spain|12212
Iñigo Vicente|LW/AM/CM|28|77|77|79,71,77,77,47,70,79,44|R|4|4|178|Spain|12101
Andrés Martín|RW|27|77|78|84,76,74,77,35,73,78,62|L|5|3|178|Spain|12130
Iván Martín|CM/DM/AM|27|77|78|70,71,78,78,69,63,76,47|L|3|3|178|Spain|22021
Adrián Martínez|ST|34|77|77|62,78,59,72,42,84,73,80|L|3|4|176|Argentina|22214
Agirrezabala|GK|25|76|78|36,32,60,24,10,60,40,7|L|3|1|187|Spain|0a112
Gastón Martirena|RW/RB|26|76|77|90,73,71,72,70,65,85,50|R|2|3|174|Uruguay|13311
Facundo Cambeses|GK|29|75|75|54,32,52,26,23,70,40,13|R|2|1|186|Argentina|1a313
Gastón Lódico|CM/DM/LW|28|75|75|79,66,75,80,60,67,82,47|R|3|3|173|Argentina|12100
Villalibre|ST|28|74|74|70,76,56,70,39,83,70,76|L|3|3|184|Spain|33034
Aarón Martín|LB/LW|29|74|74|52,54,75,75,73,59,78,75|L|3|3|178|Spain|03211
André Almeida|AM/LW/ST|26|74|75|68,67,75,76,67,63,67,46|R|3|3|176|Portugal|22010
Gustavo Puerta|DM/CM|23|74|80|64,64,72,74,69,78,80,61|R|3|2|172|Colombia|22013
Pacha Espino|LB/LW/CM|34|74|74|77,65,68,69,69,80,80,64|L|3|3|172|Uruguay|23113
Marco Di Cesare|CB|24|74|77|61,31,51,51,72,83,73,72|R|2|2|186|Argentina|22114
Lautaro Díaz|ST/RW/AM|28|74|74|85,75,66,72,28,61,71,70|R|3|2|181|Argentina|22012
Marcos Rojo|CB|36|73|73|51,60,67,63,72,71,32,72|L|2|3|186|Argentina|32003
Tomás Conechny|LW/LB|28|73|73|85,72,65,75,33,63,75,74|L|3|4|176|Argentina|01410
Santiago Solari|RW/LW|28|73|73|86,70,68,74,39,65,76,49|R|2|4|178|Argentina|23012
Jorge Salinas|LB/CB|19|72|89|72,49,68,68,69,73,75,65|L|2|3|181|Spain|04123
Matteo Prati|DM/CM|22|72|78|52,67,72,71,68,66,73,67|R|3|3|185|Italy|13102
Duván Vergara|LW/RW|29|72|72|78,71,69,73,41,64,69,55|R|3|5|177|Colombia|33932
Matías Zaracho|CM/AM/RW|28|72|72|86,68,71,77,63,62,75,49|R|4|5|171|Argentina|43001
Juan Barinaga|RB/RW|25|72|74|75,49,68,66,69,73,77,54|R|2|2|176|Argentina|13413
Nazareno Colombo|CB/RB/DM|27|72|73|63,39,53,54,71,82,83,70|R|3|2|181|Argentina|22004
Jeanuël Belocian|CB/LB/LW|21|71|83|70,41,64,66,71,68,54,71|L|3|2|181|France|31011
Mantilla|RB/DM|26|71|72|80,26,59,62,67,75,81,71|R|3|2|184|Spain|10000
Matko Miljević|AM/CM/LW|25|71|74|65,66,70,73,53,60,58,54|R|3|3|175|United States|13814
Matías Pérez|CB/DM/CM|27|71|72|62,36,46,46,73,71,66,70|R|2|2|177|Argentina|22004`,
"RAY":`
Álvaro García|LW/ST/AM|33|81|81|88,77,78,79,51,45,75,49|L|4|3|167|Spain|23011
De Frutos|RW/ST/AM|29|81|81|82,81,76,81,47,72,80,71|R|4|4|173|Spain|03203
Isi|AM/RW/ST|31|80|80|80,77,80,82,40,65,75,35|L|3|3|169|Spain|10004
Andrei Rațiu|RB/RW|28|80|80|94,67,74,81,74,71,80,75|R|3|4|183|Romania|1a112
Florian Lejeune|CB|35|79|79|52,65,72,66,79,81,72,81|R|3|2|190|France|1a412
Augusto Batalla|GK|30|79|79|42,38,60,25,18,72,40,16|R|3|1|186|Argentina|1a112
Emil Audero|GK|29|79|79|52,36,60,18,10,55,40,19|R|3|1|192|Indonesia|2a012
Óscar Valentín|DM/CM|31|77|77|64,53,68,68,76,76,81,65|R|3|2|177|Spain|32132
Pathé Ciss|DM/CM/CB|32|77|77|63,57,64,65,76,83,78,80|R|3|2|186|Senegal|64010
Unai López|CM/DM|30|76|76|67,72,77,77,70,70,78,51|R|3|3|170|Spain|2a113
Luiz Felipe|CB|29|75|75|69,29,61,67,75,73,52,74|R|4|3|187|Italy|31012
Pedro Díaz|CM/DM/AM|28|75|75|65,75,75,74,69,73,79,60|R|4|3|180|Spain|02102
Marash Kumbulla|CB|26|75|76|54,35,55,58,77,74,63,78|R|3|2|191|Albania|03111
Iván Balliu|RB/LB/RW|34|74|74|75,52,68,73,70,69,78,65|R|3|3|172|Albania|13412
Dani Cárdenas|GK|29|74|74|44,29,56,14,13,52,40,12|R|3|1|186|Spain|03012
Giorgi Tsitaishvili|LW/LB|25|74|76|85,63,68,77,36,50,80,54|L|4|4|171|Georgia|14211
Sergio Camello|ST/AM|25|74|77|76,74,68,75,38,62,71,75|R|4|4|177|Spain|22011
Fran Pérez|RW/LW|23|74|78|78,71,69,74,42,56,66,30|R|3|4|176|Spain|02111
Alemão|ST|28|74|74|72,74,63,71,29,84,77,78|R|5|3|181|Brazil|13534
Raúl De Tomás|ST|31|72|72|66,74,71,71,39,70,62,77|R|4|4|180|Spain|22012
Randy Nteka|ST/AM/CM|28|70|70|70,70,65,67,54,84,77,72|L|3|3|189|Angola|61010
Jozhua Vertrouwd|CB/LB/LW|21|68|77|74,45,60,63,67,72,67,68|L|3|2|187|Holland|54011
Miguel Morro|GK|25|65|68|46,28,46,12,11,58,40,14|L|2|1|193|Spain|12102
Pelayo Fernández|CB|23|64|71|44,44,56,50,64,71,73,61|R|3|2|193|Spain|13201
Diego Méndez|DM/CM|22|64|70|60,50,53,60,65,60,39,60|R|3|2|181|Spain|1a112
Etienne Eto'o|ST/AM|23|63|69|70,63,58,62,24,59,63,63|R|3|3|181|Cameroon|51002
Samu Becerra|CM/AM/RW|20|61|70|68,54,61,64,54,54,65,37|R|2|2|165|Spain|13101
De las Sías|CB/RB|20|59|68|52,45,43,48,58,64,53,56|R|3|2|181|Spain|05702`,
"RMA":`
Kylian Mbappé|ST/LW|27|91|92|96,91,80,92,29,76,83,78|R|4|5|181|France|41003
Thibaut Courtois|GK|34|90|90|47,36,56,18,20,70,40,13|L|3|1|200|Belgium|1a113
Jude Bellingham|AM/CM/LW|23|90|94|80,86,83,88,79,85,93,77|R|4|4|186|England|41011
Vini Jr.|LW/ST|26|89|90|94,85,80,91,31,71,84,50|R|4|5|176|Brazil|51003
Federico Valverde|CM/RB/RW|28|87|87|90,84,83,81,81,85,94,65|R|4|3|181|Uruguay|13113
Cucurella|LB|28|86|86|76,64,79,78,84,78,89,73|L|3|3|174|Spain|15112
Yan Diomande|RW/LW|19|84|94|93,77,75,87,47,70,78,64|R|4|4|181|Côte d'Ivoire|55012
Bernardo Silva|CM/DM/RW|31|84|84|50,77,84,87,71,65,87,53|L|2|4|173|Portugal|13131
Trent Alexander-Arnold|RB/RW|27|84|84|74,72,89,80,77,72,83,69|R|4|3|181|England|34013
Ibrahima Konaté|CB|27|84|85|76,34,65,68,84,85,75,82|R|3|3|194|France|60014
Éder Militão|CB|28|84|84|79,54,71,72,85,82,84,86|R|3|2|186|Brazil|41022
Aurélien Tchouaméni|DM/CM/CB|26|84|84|74,70,79,77,83,82,83,75|R|3|3|187|France|61022
Rodrygo|LW/RW/ST|25|84|85|87,77,79,87,33,63,76,67|R|4|4|174|Brazil|41011
Antonio Rüdiger|CB|33|83|83|74,54,71,69,83,85,69,83|R|3|2|190|Germany|50033
Denzel Dumfries|RB/RW|30|83|83|81,70,74,79,78,87,90,82|R|3|2|188|Holland|51012
Arda Güler|RW/CM/AM|21|83|90|77,79,85,84,55,57,77,41|L|3|4|175|Turkey|03102
Brahim|RW/LW/ST|26|81|82|80,73,78,84,33,63,72,30|R|5|4|170|Morocco|13013
Eduardo Camavinga|CM/DM/LB|23|81|84|80,67,80,82,78,80,84,64|L|3|4|185|France|69002
Álvaro Carreras|LB/CB/LW|23|81|84|86,66,77,80,75,81,89,59|L|4|3|186|Spain|06301
Dean Huijsen|CB|21|81|87|72,55,72,72,82,77,68,83|R|5|2|197|Spain|13302
Ferland Mendy|LB|31|80|80|80,62,74,75,78,81,79,70|L|5|3|180|France|61002
Andriy Lunin|GK|27|80|81|37,34,52,13,22,61,40,12|R|3|1|191|Ukraine|12312
Endrick|ST/RW/AM|20|79|86|87,81,66,80,30,73,69,70|L|2|4|173|Brazil|51002
Asencio|CB/RB|23|78|83|84,43,61,72,77,79,74,79|R|3|2|184|Spain|13014
Carlos Espí|ST|21|77|84|76,77,60,69,38,80,76,85|R|4|3|194|Spain|12102
Thiago Pitarch|CM/DM/AM|18|70|85|66,57,66,67,58,67,77,45|R|3|3|179|Spain|13110
Alexis Ciria|LW|18|65|81|73,63,58,68,18,47,55,44|R|3|3|181|Spain|13101
Daniel Yáñez|RW|19|64|78|72,62,57,65,33,57,58,49|L|2|3|177|Spain|1a312
Cestero|CM/DM|20|64|75|64,52,59,60,56,63,67,49|R|3|2|181|Spain|13112`,
"RSO":`
Oyarzabal|ST|29|84|84|72,86,81,84,45,74,79,76|L|3|3|181|Spain|12313
Álex Remiro|GK|31|81|81|45,36,58,22,14,73,42,13|R|4|1|191|Spain|23331
Guedes|LW/RW/ST|29|80|80|82,82,77,78,37,68,71,70|R|4|4|179|Portugal|13011
Takefusa Kubo|RW|25|80|82|86,75,76,83,43,65,74,49|L|4|4|173|Japan|2a011
Carlos Soler|CM/AM/DM|29|79|79|70,76,80,78,71,70,73,56|R|4|3|180|Spain|1a012
Barrenetxea|LW/RW|24|79|81|84,75,74,81,36,72,74,65|R|4|3|175|Spain|1a513
Gorrotxa|DM/CM|23|78|82|70,60,70,72,75,80,90,62|R|3|2|177|Spain|11012
Yangel Herrera|CM/DM|28|78|78|68,75,75,77,78,80,76,80|R|3|3|184|Venezuela|41012
Sergio Gómez|LB/LW/CM|25|78|80|80,75,79,81,71,67,82,47|L|3|4|173|Spain|13303
Jon Martín|CB|20|78|86|68,31,57,67,78,77,69,80|R|3|2|185|Spain|13003
Zubeldia|CB|29|77|77|72,63,73,71,77,81,76,72|R|3|2|181|Spain|0a121
Jon Mikel Aramburu|RB|24|77|79|76,55,71,71,77,75,80,70|R|3|2|176|Venezuela|23112
Mamadou Sarr|CB|20|77|86|67,38,58,57,78,75,61,74|R|3|2|194|Senegal|61012
Luka Sučić|CM/AM/ST|23|76|82|78,74,75,77,68,72,71,62|L|3|4|185|Croatia|1a000
Turrientes|DM/CM|24|76|79|66,67,74,76,73,71,78,59|R|3|2|181|Spain|04501
Pacheco|CB/LB|25|74|76|48,23,52,55,75,71,65,75|L|3|2|184|Spain|02312
Unai Marrero|GK|24|74|76|30,27,44,16,5,59,40,10|R|3|1|189|Spain|02312
Orri Óskarsson|ST|21|74|82|74,75,63,70,31,73,69,74|R|3|2|186|Iceland|1a601
Odriozola|RB|30|73|73|72,55,68,73,71,65,64,70|R|3|3|176|Spain|03101
Aihen Muñoz|LB|28|73|73|73,56,68,72,71,68,69,63|L|3|3|175|Spain|13201
Arsen Zakharyan|RW/CM/LW|23|73|81|76,71,73,72,53,58,66,51|R|4|3|181|Russia|13101
Pablo Marín|CM/DM/LW|23|73|78|70,69,72,74,64,61,65,53|R|3|3|178|Spain|14102
Job Nguono Ochieng|LW/RW|23|68|76|87,67,59,67,26,69,72,59|R|2|3|185|Kenya|51001
Karrikaburu|ST/AM|23|67|72|68,66,52,67,27,66,54,67|R|3|3|183|Spain|02103`,
"SEV":`
Youssouf Fofana|CM/AM|27|80|80|75,69,76,79,78,74,80,63|R|3|3|185|France|61031
Odysseas Vlachodimos|GK|32|79|79|44,34,50,18,17,67,40,13|R|3|1|188|Greece|1a011
Rubén Vargas|LW/AM/RW|27|78|79|88,72,73,80,56,67,79,66|R|4|4|179|Switzerland|12111
Carmona|RB/CB/LB|24|77|80|85,66,70,71,74,77,82,66|R|3|3|183|Spain|13113
Chidera Ejuke|LW/RW|28|76|76|89,68,69,83,40,62,71,37|R|2|5|176|Nigeria|41032
Lucien Agoumé|DM/CM/AM|24|76|79|71,62,71,74,74,79,76,68|R|3|3|185|France|64010
Juan Iglesias|RB/LB/RW|28|76|76|83,39,62,68,73,72,86,70|R|4|3|187|Spain|2a031
Kike Salas|CB/LB/DM|24|76|79|66,51,62,62,76,77,73,79|L|3|2|188|Spain|24312
Alfon|LW/AM/ST|27|75|76|76,73,71,77,38,66,72,58|R|3|3|172|Spain|13110
Isaac Romero|ST/AM|26|74|75|82,72,68,73,26,75,76,74|L|3|3|184|Spain|13030
Gabriel Suazo|LB/LW|28|74|74|74,59,70,71,70,75,80,51|L|2|3|178|Chile|22012
Adrià Pedrosa|LB/LW|28|74|74|86,61,69,74,66,72,86,59|L|3|3|176|Spain|1a311
Giorgi Kochorashvili|CM/DM/AM|27|74|75|70,71,72,75,68,77,84,62|R|3|2|176|Georgia|26032
Arouna Sangante|CB/RB|24|74|76|53,34,60,59,74,77,70,75|R|3|2|189|Senegal|61021
Lucas Stassin|ST/AM|21|74|81|80,76,67,76,35,70,76,65|R|3|2|183|Belgium|13311
Peque|AM/LW/ST|23|74|78|76,72,71,75,41,51,68,55|R|4|3|172|Spain|03211
Fábio Cardoso|CB|32|73|73|56,32,53,64,73,77,66,76|R|2|2|187|Portugal|22112
Marcão|CB|30|73|73|54,36,57,65,72,78,67,72|L|3|2|185|Brazil|50012
Guridi|CM/AM/ST|31|73|73|54,70,71,74,68,61,60,65|L|3|3|179|Spain|10301
Andrés Castrín|CB|23|73|79|64,37,50,57,73,75,66,75|R|3|2|188|Spain|12012
Robbie Ure|ST|22|71|77|74,69,55,68,30,75,81,68|R|3|2|187|Scotland|1a502
Julio Díaz|LB/LW|21|68|76|73,41,61,66,63,59,65,52|L|2|3|174|Spain|12102
Manu Bueno|CM/AM/DM|22|67|72|60,62,67,68,62,57,55,55|L|3|3|178|Spain|13302
Miguel Sierra|RW/LW|22|65|71|72,62,61,66,30,46,51,39|L|3|3|181|Spain|13301
Fran González|GK|21|65|77|18,28,40,10,8,66,40,13|R|3|1|199|Spain|13210
Nico Guillén|CM/DM|18|63|75|67,56,64,64,57,59,63,59|L|3|3|181|Spain|13101
Rafa Romero|GK|22|62|68|32,28,42,10,6,42,40,13|L|2|1|192|Spain|13010`,
"VAL":`
Guido Rodríguez|DM/CM|32|78|78|42,62,71,69,78,73,63,74|R|4|2|185|Argentina|2a012
Stole Dimitrievski|GK|32|77|77|36,38,48,18,19,72,40,14|R|2|1|188|North Macedonia|3a113
Gayà|LB/LW|31|77|77|76,61,74,75,74,71,76,58|L|3|4|172|Spain|02031
Maffeo|RB|29|77|77|78,58,70,77,74,73,73,66|R|3|3|172|Argentina|12313
Luis Rioja|RW/LW|32|77|77|81,73,74,76,53,58,77,36|L|4|3|176|Spain|12022
Hugo Duro|ST|26|77|78|74,78,69,74,50,76,76,81|L|4|3|177|Spain|2a132
Harvey Elliott|AM/CM/RW|23|77|83|72,71,76,81,50,44,51,40|L|3|3|168|England|13212
Arnau Martínez|RB/LB/DM|23|77|81|78,55,72,72,75,72,80,75|R|3|2|181|Spain|1a011
Diego López|LW/RW/ST|24|77|79|84,74,72,76,37,62,75,59|R|4|3|172|Spain|03010
Javi Guerra|CM/DM/AM|23|77|82|74,73,75,76,74,75,74,68|R|4|3|187|Spain|03111
Mouctar Diakhaby|CB|29|76|76|59,39,55,59,77,75,69,79|R|3|2|189|Guinea|61011
Pepelu|CM/DM/CB|27|76|77|64,70,77,74,73,76,82,62|R|3|3|186|Spain|13001
Umar Sadiq|ST|29|76|76|80,76,62,71,36,75,70,78|R|3|3|192|Nigeria|61002
Justin de Haas|CB|26|76|77|62,37,46,59,75,81,63,74|L|3|2|194|Holland|03332
Arnaut Danjuma|LW/ST|29|75|75|84,75,71,76,44,68,65,72|R|4|4|178|Holland|41012
Filip Ugrinić|CM/DM/AM|27|75|76|76,73,75,75,70,85,87,65|R|4|3|184|Switzerland|1a014
César Tárrega|CB|24|75|77|60,45,60,66,75,80,77,79|R|3|2|193|Spain|02000
Dani Raba|RW/ST/AM|30|74|74|70,72,74,73,44,64,56,52|L|3|4|184|Spain|2a112
Copete|CB|26|74|75|54,33,56,60,75,72,65,75|L|2|2|192|Spain|23110
Aliou Dieng|DM/CM|28|73|73|74,55,63,69,70,80,80,55|R|3|2|184|Mali|61012
Dimitri Foulquier|RB/CB/DM|33|72|72|72,59,65,66,70,74,74,67|R|3|3|183|France|50031
Ryunosuke Sato|LW/RW/CM|19|71|81|72,62,67,72,38,54,58,44|R|3|3|171|Japan|1a001
Jesús Vázquez|LB/LW|23|71|76|76,50,66,67,68,65,67,64|L|2|2|182|Spain|1a102
Kayne van Oevelen|GK|22|69|75|30,32,52,10,11,70,40,11|R|4|1|199|Holland|12200
Sergi Canós|LW/RW|29|68|68|68,68,68,69,58,71,63,50|R|3|3|175|Spain|23111
Iker Córdoba|CB|20|65|74|56,40,51,56,65,71,74,68|L|2|2|190|Spain|23111
Cristian Rivero|GK|28|65|65|27,27,46,12,14,55,40,10|R|3|1|188|Spain|22111
Rubén Iranzo|CB/RB|23|64|69|60,46,57,55,64,65,64,67|R|3|2|181|Spain|2a010
Alberto Marí|ST/AM|25|64|67|42,66,54,62,27,63,66,70|R|4|2|183|Spain|22132`,
"VIL":`
Péter Gulácsi|GK|36|82|82|43,32,52,22,25,74,40,23|R|2|1|193|Hungary|10712
Moleiro|LW/AM/CM|22|82|87|86,76,77,84,51,68,79,57|R|4|4|171|Spain|13012
Gerard Moreno|ST/RW/AM|34|81|81|76,82,77,80,48,73,74,78|L|4|3|180|Spain|0a003
Nicolas Pépé|RW/ST/AM|31|81|81|87,80,75,84,37,69,74,63|L|2|4|183|Côte d'Ivoire|61011
Ayoze|ST/LW/AM|33|80|80|82,81,78,81,59,66,66,80|R|4|4|178|Spain|22010
Pape Gueye|CM/DM|27|80|81|72,73,75,78,78,82,83,68|L|3|2|189|Senegal|61021
Carlos Romero|LB/LW|24|80|82|82,75,77,80,77,74,83,59|L|4|3|180|Spain|0a312
Santi Comesaña|CM/DM|29|79|79|58,72,74,75,77,77,81,67|R|4|3|188|Spain|1a111
Juan Foyth|CB/RB|28|79|79|66,47,72,71,80,76,66,78|R|3|3|187|Argentina|03213
Georges Mikautadze|ST|25|79|82|84,80,74,82,41,74,76,72|R|4|4|176|Georgia|13012
Sergi Cardona|LB/LW|27|79|80|82,56,75,76,75,75,81,65|L|3|3|185|Spain|12112
Luiz Júnior|GK|25|78|80|30,31,47,14,6,75,40,13|L|3|1|194|Brazil|31012
Renato Veiga|CB|23|78|82|78,60,73,72,77,82,80,75|L|3|2|190|Portugal|34023
Santiago Mouriño|RB/CB|24|78|80|78,41,65,73,79,82,78,75|R|3|2|186|Uruguay|34001
Logan Costa|CB|25|76|78|56,40,59,67,77,77,70,79|R|3|2|190|Cape Verde Islands|51013
Tajon Buchanan|RW|27|76|77|90,70,68,77,67,73,75,68|R|3|3|183|Canada|34010
Ilias Akhomach|RW|22|75|80|78,71,71,77,32,60,63,38|L|4|4|175|Morocco|23012
Pau Navarro|CB/RB/CM|21|74|82|62,40,62,67,77,66,67,75|R|3|2|185|Spain|03100
Alex Freeman|RB/CM|21|73|81|82,66,69,71,69,74,75,70|R|3|2|188|United States|51001
Willy Kambwala|CB|21|72|82|66,30,56,64,71,71,53,70|R|3|2|192|France|55012
Tani Oluwaseyi|ST/RW|26|71|72|85,72,56,66,31,69,64,73|R|4|3|188|Canada|51011
Carlos Macià|CM/DM|17|65|85|64,53,58,65,60,62,58,63|R|3|2|190|Spain|2a001
Rubén Gómez|GK|24|63|66|29,26,44,9,10,46,40,10|R|3|1|185|Spain|13011
Alassane Diatta|DM/CM|21|62|71|53,42,54,52,64,61,53,70|L|3|2|190|Senegal|61001`,
"ATA":`
Marco Carnesecchi|GK|26|86|87|32,32,64,18,16,55,40,20|R|3|1|191|Italy|16212
Éderson|CM/DM|27|82|83|81,73,78,80,80,81,92,66|R|3|3|188|Brazil|22113
Charles De Ketelaere|AM/ST|25|81|83|73,78,81,82,57,67,72,76|L|3|4|192|Belgium|2a300
Davide Zappacosta|RW/LW/RB|34|79|79|73,73,78,77,75,67,82,70|R|3|3|181|Italy|1a010
Mario Pašalić|CM/AM/DM|31|79|79|63,76,78,77,66,75,84,68|R|4|4|188|Croatia|12411
Odilon Kossounou|CB|25|79|82|76,35,62,65,80,79,68,78|R|3|2|191|Côte d'Ivoire|69011
Isak Hien|CB|27|79|80|64,37,49,59,80,83,65,75|R|3|2|191|Sweden|51013
Giorgio Scalvini|CB|22|79|82|73,36,59,62,80,80,69,76|R|3|2|194|Italy|13310
Sead Kolašinac|CB|33|78|78|65,62,68,69,78,80,68,76|L|2|2|183|Bosnia and Herzegovina|13014
Gianluca Scamacca|ST|27|78|79|59,80,66,73,38,72,51,83|R|3|3|196|Italy|23011
Raoul Bellanova|RB/RW|26|78|79|84,54,71,75,73,77,80,70|R|3|3|188|Italy|23012
Giacomo Raspadori|ST/AM/LW|26|78|79|79,78,72,83,28,61,73,69|R|4|4|172|Italy|03002
Lazar Samardžić|AM/CM|24|78|81|71,74,75,79,61,57,59,43|L|3|4|184|Serbia|13010
Nicola Zalewski|LW/AM/CM|24|78|81|88,66,74,78,65,64,81,48|R|5|3|175|Poland|1a301
Marco Sportiello|GK|34|76|76|43,37,64,20,26,66,40,18|R|2|1|192|Italy|2a113
Jonathan Rowe|LW/RW|23|76|80|84,73,69,78,48,60,59,65|R|4|3|174|England|69012
Nikola Krstović|ST|26|76|77|60,78,58,72,27,73,71,76|R|4|2|185|Montenegro|1a313
Gianluca Gaetano|AM/DM/CM|26|74|75|72,72,74,77,63,60,48,61|R|3|3|180|Italy|23014
Kamaldeen Sulemana|LW/AM/ST|24|74|76|88,67,69,78,30,54,62,45|R|4|4|175|Ghana|51012
Thomas Kristensen|CB|24|74|76|54,26,50,58,75,78,76,73|R|3|2|198|Denmark|13511
Mitchel Bakker|LB/LW|26|73|74|75,62,69,71,70,78,66,69|L|2|2|185|Holland|2a514
Ibrahim Sulemana|DM/CM|23|73|78|72,65,65,70,71,72,82,61|R|3|2|180|Ghana|69013
Lorenzo Bernasconi|LW/LB|22|71|76|69,60,67,70,68,63,60,58|L|3|3|190|Italy|13310
Federico Zuccon|CM/DM|23|66|73|73,56,67,68,63,67,57,61|R|4|3|188|Italy|13000
Francesco Rossi|GK|35|62|62|22,29,40,20,20,30,40,14|R|2|1|193|Italy|13311`,
"BOL":`
Riccardo Orsolini|RW|29|82|82|80,82,78,83,54,69,78,62|L|4|4|183|Italy|13014
Artem Dovbyk|ST|29|79|79|80,79,67,75,33,79,73,79|L|4|3|189|Ukraine|03411
Łukasz Skorupski|GK|35|78|78|51,31,60,20,18,58,40,10|R|3|1|188|Poland|12304
Arthur Theate|CB/LB|26|78|79|67,40,70,70,78,80,75,73|L|3|2|185|Belgium|03112
Lewis Ferguson|DM/CM|26|77|78|68,79,74,77,73,76,73,76|R|4|3|185|Scotland|13403
Jens Odgaard|AM/CM|27|76|77|70,78,72,74,50,74,71,69|L|3|3|191|Denmark|13512
Juan Miranda|LB/LW|26|76|77|78,62,74,71,72,70,78,70|L|2|3|185|Spain|2a212
Nicolò Cambiaghi|LW|25|76|78|72,74,72,79,43,60,56,63|R|5|3|176|Italy|23013
Federico Bernardeschi|RW|32|75|75|69,74,78,79,54,65,61,58|L|3|4|184|Italy|23502
Nikola Moro|DM/CM|28|75|75|60,73,75,74,72,71,71,72|R|4|3|184|Croatia|22002
Emil Holm|RB/RW|26|75|76|82,62,67,68,71,77,67,62|R|3|3|191|Sweden|13213
Torbjørn Heggem|CB|27|75|76|69,48,61,66,74,82,80,74|L|4|2|192|Norway|1a503
Roberto Piccoli|ST|25|75|77|78,75,56,67,35,78,68,72|R|3|2|189|Italy|24014
Martin Vitík|CB|23|75|79|70,39,57,62,75,75,60,75|R|3|2|193|Czech Republic|02102
Nicolò Casale|CB|28|74|74|69,53,66,66,74,73,57,76|R|3|2|191|Italy|13113
Tommaso Pobega|DM/CM|27|74|75|70,76,69,76,74,74,67,74|R|4|3|188|Italy|1a333
Mikel Amondarain|CM/DM/RW|21|73|80|74,66,70,73,68,74,89,63|R|3|2|185|Argentina|13401
Nadir Zortea|RB/RW|27|73|74|75,68,69,71,69,75,74,62|R|4|3|187|Italy|11104
Rahim Alhassane|LB/LW|24|71|74|86,45,58,63,65,72,87,62|L|2|3|184|Niger|51011
Oussama El Azzouzi|DM/CM|25|70|73|62,61,67,72,65,64,59,67|R|3|3|189|Morocco|13110
Lorenzo De Silvestri|RB/RW|38|69|69|48,63,70,65,70,71,54,74|R|3|2|187|Italy|0a314
Eivind Helland|CB|21|68|76|69,48,54,57,67,70,58,66|R|2|2|196|Norway|13101
Massimo Pessina|GK|18|62|73|28,29,46,10,8,55,40,14|R|3|1|188|Italy|13103`,
"CAG":`
Elia Caprile|GK|24|80|82|51,32,62,24,13,58,40,11|R|3|1|191|Italy|22010
Yerry Mina|CB|31|76|76|46,50,51,54,76,84,61,76|R|3|2|195|Colombia|51004
Sebastiano Esposito|ST/AM|24|76|79|78,78,78,77,50,72,74,69|R|5|4|183|Italy|12212
Adam Obert|LB/CB|23|75|80|72,58,70,69,73,72,73,69|L|2|2|187|Slovakia|12102
Daniel Maldini|ST/AM|24|74|76|78,71,75,77,42,65,59,70|R|4|3|188|Italy|12312
Michel Ndary Adopo|CM/DM|26|73|74|70,62,67,73,70,79,82,68|R|3|3|187|France|61013
Zé Pedro|CB|29|73|73|70,52,66,66,73,75,67,71|R|2|2|187|Portugal|13013
Juan Rodríguez|CB|21|72|80|62,42,52,53,72,76,63,70|L|2|2|190|Uruguay|1a121
Mattia Felici|LW/LB|25|72|75|90,67,65,75,48,53,60,47|R|3|3|181|Italy|13511
Jacopo Fazzini|AM/CM|23|72|79|62,68,71,76,61,54,68,55|R|3|3|178|Italy|13500
Harry Winks|DM/CM|30|71|71|52,60,71,70,67,66,72,50|R|3|3|176|England|13110
Alieu Fadera|LW|24|71|74|79,64,64,76,58,66,57,55|R|4|3|181|Gambia|61033
Riyad Idrissi|LB|21|70|80|80,59,57,67,66,66,74,58|L|2|2|181|Italy|31000
Alessandro Deiola|CM/DM|31|70|70|62,68,64,65,70,81,84,69|R|3|2|188|Italy|22032
Kevin Carlos|ST|25|70|73|59,69,52,68,27,82,74,72|R|3|2|186|Spain|51004
Boris Radunović|GK|30|69|69|40,36,56,22,20,72,40,15|R|3|1|194|Serbia|01412
Giuseppe Aurelio|LB/LW|26|69|70|88,63,62,63,62,78,79,67|L|3|3|183|Italy|23013
Raphael Kofler|CB|21|69|78|54,50,61,62,67,82,76,67|R|4|2|193|Italy|13111
Kingstone Mutandwa|ST|23|68|73|73,68,54,65,33,63,51,67|R|3|3|180|Zambia|51012
Agustín Albarracín|LW/RW/AM|20|68|79|72,69,68,71,41,44,54,58|L|2|3|178|Uruguay|1a101
Yanis Massolin|CM/DM|23|68|76|71,62,67,67,62,79,75,68|L|3|3|197|France|13310
Alen Sherri|GK|28|66|66|44,30,52,20,8,69,40,13|R|3|1|197|Albania|12013
Joseph Liteta|CM/DM|20|66|76|64,53,61,68,65,65,64,58|R|3|3|175|Zambia|51012
Paul Mendy|ST|19|65|81|76,63,52,64,26,68,61,62|L|3|3|187|Senegal|54002
Nicolò Cavuoti|AM/CM|23|65|72|68,60,65,69,42,56,57,48|L|3|3|177|Italy|1a102
Yael Trepy|ST|20|63|73|76,63,58,66,23,66,62,52|L|2|3|191|France|51011`,
"COM":`
Nico Paz|AM/ST|21|84|89|81,78,79,84,54,68,81,51|L|3|4|186|Argentina|03402
Moise Kean|ST|26|82|83|85,82,59,81,41,74,82,79|R|3|3|183|Italy|59011
Luis Milla|CM/DM|31|81|81|68,73,84,78,77,76,90,49|R|3|3|175|Spain|33111
Robert Sánchez|GK|28|80|80|54,36,65,32,20,77,40,15|R|3|1|197|Spain|41032
Trevoh Chalobah|CB|27|80|80|65,53,69,69,81,78,67,81|R|3|3|192|England|51022
Martin Baturina|AM/LW/CM|23|79|84|76,72,79,83,62,58,68,52|R|4|3|172|Croatia|12112
Jean Butez|GK|31|78|78|48,42,68,30,13,64,42,20|R|4|1|189|France|1a500
Maxence Caqueret|DM/CM/AM|26|78|79|72,67,77,80,75,63,70,51|R|3|3|174|France|23110
Samuele Ricci|CM/DM|24|78|81|75,62,74,80,74,72,70,57|R|3|3|181|Italy|13101
Lucas Da Cunha|DM/CM|25|78|81|78,72,76,81,75,59,81,58|L|3|3|174|France|12011
Tasos Douvikas|ST|26|78|79|78,78,67,76,37,70,74,76|R|4|3|186|Greece|12101
Máximo Perrone|DM/CM|23|78|83|68,55,70,77,75,62,81,67|L|3|2|178|Argentina|0a211
Yan Couto|RB/RW|24|77|79|76,62,78,84,71,59,72,44|R|3|4|168|Brazil|22011
Jesús Rodríguez|LW|20|76|83|79,69,72,78,35,52,61,58|R|3|3|185|Spain|14300
Marc-Oliver Kempf|CB|31|76|76|69,46,61,66,76,79,78,77|L|4|2|186|Germany|22014
Assane Diao|RW/LW|20|76|83|90,74,67,77,38,67,65,45|R|4|4|185|Senegal|61212
Ivan Smolčić|RB/RW|25|75|77|64,56,66,71,77,73,68,72|R|4|2|181|Croatia|03313
Kaiki|LB/LW|23|75|78|78,46,66,72,74,75,74,52|L|2|3|173|Brazil|32002
Álex Valle|LB/CM|22|75|79|84,58,71,72,70,66,75,68|L|3|3|178|Spain|0a002
Alberto Dossena|CB|27|73|74|39,40,53,58,74,72,60,74|R|3|2|195|Italy|13012
Noel Törnqvist|GK|24|73|75|46,32,55,15,12,62,40,13|L|2|1|195|Sweden|13211
Edoardo Goldaniga|CB|32|72|72|43,34,50,55,74,73,58,72|R|3|2|193|Italy|13012
Ignace Van der Brempt|RB|24|72|75|70,57,68,69,70,67,60,61|R|2|3|187|Belgium|02301
Jayden Addai|RW|20|71|81|80,65,64,74,33,55,57,45|L|2|4|177|Holland|54013
Iván Azón|ST|23|70|75|73,68,58,64,38,79,74,73|R|2|3|181|Spain|0a004
Tommaso Fumagalli|ST/AM|26|68|69|78,66,63,68,36,65,57,65|R|4|3|185|Italy|13012
Mattia Liberali|AM/ST|19|68|83|76,64,65,73,48,47,70,52|L|3|4|169|Italy|13312
Matthias Braunöder|CM/DM|24|68|71|79,56,70,72,65,55,75,56|R|3|3|174|Austria|02511
Alessandro Gabrielloni|ST|32|68|68|76,68,58,68,38,68,71,65|R|3|2|178|Italy|11214`,
"FIO":`
De Gea|GK|35|83|83|46,35,58,25,15,38,40,18|R|2|1|192|Spain|03130
Álex Jiménez|RB/RW|21|79|87|86,55,71,78,76,64,82,65|R|4|2|171|Spain|13602
Dodô|RB/RW|27|78|79|84,59,75,79,71,65,91,58|R|3|3|166|Brazil|3a514
Beto|ST|28|77|77|74,77,60,69,25,83,70,80|R|3|3|194|Guinea-Bissau|51032
Franco Mastantuono|RW/AM|18|77|89|74,71,75,79,50,65,71,47|L|3|3|177|Argentina|13102
João Mário|RB/RW|26|76|77|78,63,72,76,72,55,68,74|R|4|3|179|Portugal|02012
Nicolò Fagioli|DM/CM|25|76|78|78,65,79,80,71,60,70,60|R|4|3|178|Italy|13202
Arthur Atta|CM/AM|23|76|82|78,70,73,78,64,76,76,60|R|3|4|189|France|34011
Luca Ranieri|CB|27|75|76|74,42,60,68,75,72,70,74|L|3|2|187|Italy|16131
Fabiano Parisi|LB/RB/CM|25|75|77|76,66,70,77,73,63,64,57|L|3|2|178|Italy|2a012
Riccardo Sottil|LW|27|74|75|86,66,68,76,34,44,43,42|R|3|4|180|Italy|16111
Wilfried Gnonto|LW/RW|22|74|79|86,72,66,79,46,67,69,54|R|4|3|169|Italy|61004
Radu Drăgușin|CB|24|74|76|67,38,57,64,75,74,67,74|R|3|2|191|Romania|12121
Marin Pongračić|CB|28|73|73|51,27,54,62,72,79,67,74|R|3|2|190|Croatia|1a414
M'Bala Nzola|ST|29|73|73|80,70,61,70,29,79,57,71|L|3|2|185|Angola|59034
Giovanni Fabbian|CM/AM|23|73|80|62,70,72,74,67,64,49,71|R|4|3|189|Italy|0a103
Christ Ravynel|DM/AM/CM|20|72|80|76,59,69,76,66,66,85,50|R|3|3|173|Côte d'Ivoire|51000
Antonín Barák|AM/CM|31|72|72|70,72,73,73,65,77,74,68|L|3|4|190|Czech Republic|22513
Marco Brescianini|CM/AM|26|72|73|56,70,68,72,67,72,69,64|L|3|2|188|Italy|0a502
Cher Ndour|CM/DM|22|72|80|67,65,69,72,64,72,66,65|R|4|3|190|Italy|41012
Oliver Christensen|GK|27|71|72|44,28,58,18,14,64,42,9|R|2|1|190|Denmark|13502
Mateo Pellegrino|ST|24|71|74|46,74,55,68,35,78,71,74|L|4|2|193|Argentina|1a503
Viery|CB|21|70|78|58,43,60,58,69,73,65,68|L|3|2|187|Brazil|41001
Luca Lezzerini|GK|31|69|69|48,30,46,19,19,66,40,12|R|2|1|195|Italy|12012
Víctor Valdepeñas|CB/LB/LW|19|66|79|70,41,56,57,64,69,62,68|L|2|2|188|Spain|02311
Eman Košpo|CB|19|61|73|60,30,40,43,62,64,51,61|R|3|2|191|Bosnia and Herzegovina|12112`,
"FRO":`
Romano Schmid|AM/LW/CM|26|78|79|80,66,78,83,56,58,88,39|R|3|3|168|Austria|1a314
Florian Grillitsch|CM/CB/DM|30|77|77|58,61,75,74,73,72,76,70|R|3|3|187|Austria|12121
Kevin Akpoguma|CB/RB|31|73|73|74,48,59,69,73,74,64,73|R|4|3|192|Nigeria|39012
Giacomo Calò|DM/CM|29|73|73|70,56,72,73,66,77,92,61|R|3|3|180|Italy|1a312
Alessio Zerbin|RW/LW/RB|27|72|73|72,67,70,73,69,64,72,57|R|3|3|181|Italy|1a403
Sebastiano Desplanches|GK|23|72|79|28,30,60,18,17,68,40,15|R|3|1|189|Italy|1a202
Farès Ghedjemis|RW|23|72|78|78,70,66,73,33,53,75,52|L|3|3|183|Algeria|21132
Gabriele Bracaglia|LB/CB/LW|23|70|75|68,41,54,57,70,73,77,72|L|3|2|185|Italy|12311
Ilias Koutsoupias|CM/AM|25|70|73|64,62,66,69,63,73,78,59|R|3|2|181|Greece|12113
Antonio Raimondo|ST|22|70|76|68,70,60,71,32,69,67,66|L|3|3|184|Italy|1a400
Ilario Monterisi|CB|24|70|73|48,33,50,51,69,78,72,70|R|3|2|190|Italy|13112
Anthony Oyono|RB/RW|25|70|74|72,38,59,65,66,68,81,61|R|3|2|183|Gabon|31111
Luis Hasa|CM/DM|22|69|75|76,63,65,74,56,55,69,50|R|3|2|172|Albania|12012
Gabriele Calvani|CB|22|69|74|58,34,49,53,70,74,80,68|R|3|2|190|Italy|12310
Giorgio Cittadini|CB|24|69|73|40,30,44,50,70,67,52,69|R|3|2|193|Italy|12410
Giorgi Kvernadze|LW|23|69|76|80,65,64,70,35,67,61,58|R|3|3|188|Georgia|13102
Anouar El Azzouzi|DM/CM|25|69|72|63,45,61,64,64,77,86,70|R|3|2|184|Morocco|1a011
Lorenzo Palmisani|GK|22|69|77|26,30,53,9,9,58,40,13|R|3|1|185|Italy|12002
Matteo Cichella|CM/DM|20|68|75|57,59,65,69,61,54,80,56|R|3|2|169|Italy|12210
Aleksa Terzić|LB/LW|26|68|69|78,46,62,67,64,64,67,58|L|2|3|184|Serbia|13311
Niccolò Corrado|LB/LW|26|68|69|71,50,66,69,65,51,62,53|L|3|3|179|Italy|12310
Francesco Gelli|CM/AM|29|68|68|60,60,66,73,54,48,69,48|R|3|2|173|Italy|13312
Patrizio Masini|DM/CM|25|68|71|62,56,62,67,67,54,63,59|R|3|2|181|Italy|12201
Ben Lhassine Kone|CM/DM|26|67|68|80,62,65,72,60,62,66,58|L|3|3|172|Côte d'Ivoire|59013
Jérémy Oyono|RB/RW|25|65|68|68,44,55,61,63,61,61,56|R|3|2|178|Gabon|33112
Matteo Pisseri|GK|34|65|65|49,30,44,17,18,57,40,16|R|2|1|188|Italy|1a131
Omar Fayed|CB|23|65|70|52,34,50,57,65,70,59,61|R|3|2|192|Egypt|14003
Seydou Fini|RW|20|65|74|80,57,56,68,31,64,59,50|R|3|3|178|Italy|61012
Sergio Kalaj|CB|26|62|63|46,27,43,42,61,68,54,58|R|3|2|193|Albania|13301`,
"GEN":`
Djibril Sow|CM/DM|29|76|76|76,73,73,75,74,78,85,64|R|4|3|184|Switzerland|39012
Leo Østigård|CB|26|76|77|50,37,53,62,75,80,73,80|R|3|2|181|Norway|10113
Morten Frendrup|DM/CM|25|76|78|76,61,66,75,74,69,94,67|R|3|3|178|Denmark|1a311
Justin Bijlow|GK|28|75|75|42,32,58,16,16,65,40,11|R|2|1|188|Holland|13111
Hamed Junior Traoré|LW|26|75|76|81,70,71,76,56,61,68,59|R|3|3|177|Côte d'Ivoire|51012
Johan Vásquez|CB|27|75|76|53,35,60,62,77,74,87,74|L|2|2|185|Mexico|1a110
Brooke Norton-Cuffy|RB/RW|22|75|80|82,49,66,75,70,68,78,66|R|3|3|181|England|59001
Vitinha|ST/AM|26|75|76|73,76,67,77,38,71,72,69|R|3|3|178|Portugal|12012
Tommaso Baldanzi|AM/CM|23|75|79|76,72,72,76,45,42,50,51|L|3|3|170|Italy|1a401
Lorenzo Colombo|ST|24|74|76|76,76,55,72,30,75,75,72|L|3|2|183|Italy|23401
Junior Messias|CM/AM|35|72|72|78,73,70,77,60,49,51,62|L|3|3|179|Brazil|34011
Alessandro Marcandalli|CB|23|72|79|60,40,51,52,72,73,62,69|R|3|2|190|Italy|34002
Stefano Sabelli|RB/RW|33|71|71|64,39,59,61,70,58,80,65|R|3|3|176|Italy|12112
Milutin Osmajić|ST|27|71|72|82,72,55,62,37,79,74,69|R|5|2|186|Montenegro|13112
Mikael Egill Ellertsson|CM/RB/LB|24|71|74|67,70,68,73,68,69,80,56|L|3|3|181|Iceland|2a032
Alan Matturro|CB|21|70|79|64,30,54,55,71,71,66,72|L|3|2|189|Uruguay|13001
Cody Drameh|RB/LB/RW|24|69|71|82,37,58,69,66,72,75,61|R|3|2|181|England|31001
Mario Mitaj|LB/LW|22|69|75|77,35,65,69,62,68,77,65|L|3|2|180|Albania|12611
Elias Havel|ST/LW|23|69|74|90,67,62,67,28,67,68,61|R|3|3|184|Austria|13100
Franz-Ethan Meichtry|AM/LW/RW|21|68|76|70,67,59,71,48,60,74,38|R|3|3|186|Switzerland|44000
David Puczka|LB/LW|21|68|80|64,61,67,64,64,59,69,62|L|3|2|183|Austria|02401
Sebastian Otoa|CB|22|68|73|57,35,49,50,68,69,53,62|R|3|2|198|Denmark|34011
Franz Stolz|GK|25|67|70|34,26,43,12,8,69,40,10|R|3|1|193|Austria|12301
Amorim|CM/DM|21|67|74|62,60,63,74,59,58,66,47|R|3|3|172|Brazil|33004
Lorenzo Venturino|RW/LW|20|65|74|69,53,58,65,23,54,60,40|R|2|3|169|Italy|1a100
Samuel Wiafe|CM/AM|18|62|76|66,58,59,66,51,58,60,40|R|3|2|175|Italy|51103
Daniele Sommariva|GK|29|62|62|42,32,46,16,20,57,40,19|R|2|1|185|Italy|1a101
Ernestas Lysionok|GK|19|59|70|20,24,38,10,7,51,40,10|R|3|1|185|Lithuania|03401`,
"INT":`
Nicolò Barella|CM/DM|29|87|87|77,78,84,86,81,72,92,62|R|4|3|175|Italy|12201
Lautaro Martínez|ST|28|87|87|80,88,76,85,51,74,83,85|R|4|4|174|Argentina|22013
Federico Dimarco|LB/LW|28|86|86|81,78,85,81,80,74,86,73|L|2|3|175|Italy|22414
Alessandro Bastoni|CB|27|86|87|74,47,76,78,86,82,78,84|L|2|2|190|Italy|13010
Hakan Çalhanoğlu|DM/CM|32|85|85|68,81,85,82,81,68,78,65|R|5|3|178|Turkey|12113
Marcus Thuram|ST|28|85|85|86,83,75,81,50,81,76,84|R|4|3|192|France|69023
Ivan Provedel|GK|32|83|83|42,40,66,19,22,56,40,23|R|2|1|192|Italy|13412
Manuel Akanji|CB|31|83|83|75,48,70,74,84,81,71,81|R|4|2|187|Switzerland|49013
John Stones|CB|32|82|82|54,58,74,74,83,71,47,83|R|4|3|188|England|13312
Piotr Zieliński|CM/DM/AM|32|82|82|77,77,81,83,70,63,80,52|R|4|3|177|Poland|13210
Henrikh Mkhitaryan|CM/AM|37|81|81|69,77,81,82,72,72,74,68|R|5|4|177|Armenia|13033
Benjamin Pavard|CB|30|80|80|75,66,75,70,81,78,77,84|R|3|2|186|France|03102
Curtis Jones|CM/DM/AM|25|80|81|71,74,79,81,73,72,78,55|R|4|4|185|England|12211
Djed Spence|LB/RB|25|80|82|89,54,71,79,76,75,79,71|R|4|3|184|England|59030
Carlos Augusto|LB/CB/LW|27|80|81|77,72,77,79,79,74,71,76|L|2|3|184|Brazil|13212
Yann Aurel Bisseck|CB|25|78|81|78,57,64,72,77,80,72,80|R|3|2|196|Germany|51011
Yoan Bonny|ST|22|78|84|86,76,73,78,33,75,72,74|R|3|4|189|Côte d'Ivoire|61012
Petar Sučić|CM/DM|22|78|83|73,71,77,81,64,78,86,64|R|4|3|183|Croatia|1a112
Luis Henrique|RB/RW|24|77|79|90,74,72,78,70,76,78,68|R|3|3|181|Brazil|31024
Francesco Pio Esposito|ST|21|77|87|59,78,71,73,38,75,63,78|R|3|3|191|Italy|06402
Josep Martínez|GK|28|76|76|27,29,48,10,15,58,42,11|R|3|1|191|Spain|03211
Andy Diouf|CM/AM|23|76|82|77,71,72,78,67,75,74,60|L|3|3|187|France|31012
Aleksandar Stanković|DM/CM|20|76|83|65,67,72,70,74,72,70,72|R|3|3|185|Serbia|12112
Kristjan Asllani|DM/CM|24|73|76|65,61,73,74,69,64,67,64|R|3|2|179|Albania|13112
Raffaele Di Gennaro|GK|32|68|68|43,31,44,22,6,51,40,16|R|2|1|186|Italy|13432`,
"JUV":`
Bremer|CB|29|86|86|84,52,59,68,87,85,73,86|R|2|2|187|Brazil|51033
Manuel Locatelli|DM/CM|28|84|84|56,70,81,75,81,76,90,64|R|4|3|185|Italy|13411
Kenan Yıldız|AM/LW/ST|21|84|90|85,81,79,85,59,70,81,72|R|5|4|187|Turkey|13101
Kamil Grabara|GK|27|81|82|42,36,62,28,26,71,40,24|R|3|1|195|Poland|12122
Khéphren Thuram|CM/DM|25|81|83|79,74,78,79,81,85,87,76|R|4|3|192|France|39031
Pierre Kalulu|CB/RB|26|81|82|78,53,68,72,83,79,87,75|R|3|2|181|France|51013
Weston McKennie|CM/AM/RW|27|80|81|78,74,79,79,79,81,87,86|R|4|3|183|United States|41014
Guglielmo Vicario|GK|29|80|80|48,32,66,31,23,60,40,11|R|4|1|194|Italy|13310
Jonathan David|ST|26|80|81|80,79,71,79,38,73,79,77|R|5|3|178|Canada|51014
Nick Woltemade|ST/AM|24|80|82|66,80,72,81,41,77,76,80|R|3|4|199|Germany|0a512
Andrea Cambiaso|LB/RB/LW|26|80|80|80,72,78,80,74,72,83,54|L|4|3|181|Italy|33302
Francisco Conceição|AM/RW/ST|23|80|85|88,72,76,86,44,55,79,40|L|2|4|168|Portugal|0a101
Zeki Çelik|RB/CB/RW|29|79|79|74,59,72,73,76,77,84,70|R|3|3|180|Turkey|23033
Nico González|LW/RW/AM|28|79|79|85,76,74,79,54,67,76,80|L|2|4|180|Argentina|2a031
Pape Matar Sarr|CM/DM|23|79|82|66,66,77,79,78,74,81,75|R|3|2|184|Senegal|64020
Federico Gatti|CB|28|79|79|77,42,56,67,80,82,73,79|R|3|2|190|Italy|1a211
Jérémie Boga|AM/ST|29|78|78|85,72,73,84,48,68,75,59|R|3|4|172|Côte d'Ivoire|61032
Douglas Luiz|DM/CM|28|78|78|62,75,81,79,75,68,68,62|R|2|3|175|Brazil|41011
Edon Zhegrova|RW|27|78|79|83,67,75,84,34,58,55,36|L|2|4|180|Kosovo|12412
Teun Koopmeiners|AM/DM/CB|28|78|78|66,74,82,77,74,71,75,64|L|2|3|183|Holland|03212
Lloyd Kelly|CB|27|77|78|76,48,67,70,77,78,73,74|L|3|2|190|England|41013
Randal Kolo Muani|ST/RW/AM|27|77|78|88,77,68,77,38,63,68,75|R|4|3|187|France|61010
Mattia Perin|GK|33|76|76|56,32,52,21,20,52,40,12|R|3|1|188|Italy|13111
Arkadiusz Milik|ST|32|76|76|51,80,71,72,39,63,32,82|L|3|3|186|Poland|13312
Jhon Lucumí|CB|28|76|76|74,39,64,61,76,82,78,76|L|3|2|187|Colombia|51003
Fabio Miretti|CM/AM|22|75|80|73,64,76,79,68,66,69,49|R|4|3|180|Italy|13301
Daniele Rugani|CB|32|74|74|31,40,54,59,77,65,35,76|R|3|2|190|Italy|1a413
Juan David Cabal|LB/CB/DM|25|74|76|70,43,67,68,74,65,56,74|L|3|3|186|Colombia|41012
Kerim Alajbegović|AM/LW/ST|18|71|87|73,72,69,75,41,62,65,45|R|4|3|186|Bosnia and Herzegovina|1a121`,
"LAZ":`
Mattia Zaccagni|LW|31|82|82|87,78,77,84,57,62,84,66|R|4|4|177|Italy|22010
Alessio Romagnoli|CB|31|81|81|58,40,56,69,82,82,82,83|L|3|2|185|Italy|23111
Davide Frattesi|CM/AM|26|80|81|80,77,77,80,73,74,79,71|R|4|3|178|Italy|23512
Danilho Doekhi|CB|28|79|79|62,42,58,61,80,85,80,86|R|3|2|190|Holland|21033
Danilo Cataldi|CM/DM|31|78|78|66,72,78,78,73,66,76,66|R|4|3|180|Italy|12111
Adam Marušić|RB/LB/RW|33|78|78|78,66,67,74,74,78,83,74|R|4|3|185|Montenegro|13313
Boulaye Dia|ST/AM|29|78|78|82,79,66,78,43,66,63,74|R|4|3|180|Senegal|61032
Nicolò Rovella|DM/CM|24|78|81|73,63,77,79,75,66,75,62|R|4|3|179|Italy|1a511
Kenneth Taylor|CM/DM|24|78|80|70,77,78,80,67,69,79,60|L|5|3|181|Holland|13511
Albert Guðmundsson|ST/LW/AM|29|77|77|86,77,71,81,37,68,71,74|R|4|3|178|Iceland|1a404
Pedraza|LB/LW|30|76|76|77,71,72,73,73,71,70,67|L|2|3|184|Spain|2a011
Gustav Isaksen|RW|25|76|79|88,72,69,77,41,54,67,58|L|4|3|178|Denmark|23510
Nuno Tavares|LB/LW|26|76|77|83,67,72,79,68,72,75,61|L|4|3|183|Portugal|59032
Josip Šutalo|CB|26|76|77|72,32,63,71,75,78,70,74|R|3|2|185|Croatia|12033
Samuel Gigot|CB|32|75|75|54,38,62,60,75,73,52,74|R|3|2|187|France|33033
Manuel Lazzari|RB/RW|32|75|75|89,61,75,81,68,51,62,44|R|3|3|174|Italy|1a411
Patric|CB|33|74|74|56,53,68,70,76,62,54,76|R|3|2|184|Spain|13411
Luca Pellegrini|LB/LW|27|74|75|66,54,66,76,72,55,62,65|L|4|3|178|Italy|1a302
Fisayo Dele-Bashiru|AM/CM|25|74|76|84,72,65,76,68,72,62,61|R|3|3|186|Nigeria|51012
Matteo Cancellieri|RW|24|74|76|80,73,70,76,41,65,62,64|L|3|4|180|Italy|13013
Tijjani Noslin|ST|27|74|75|75,73,66,78,43,60,48,74|R|4|4|178|Holland|59002
Christos Mandas|GK|24|74|77|24,31,51,15,5,45,40,10|R|3|1|189|Greece|12010
Oliver Provstgaard|CB|23|70|76|60,39,53,62,68,77,66,72|L|2|2|192|Denmark|03602
Edoardo Motta|GK|21|69|78|20,30,58,8,9,70,40,13|R|2|1|194|Italy|1a302
Romano Floriani|RW/LW/RB|23|68|72|70,57,65,67,66,64,64,61|R|3|3|188|Italy|03400
Reda Belahyane|CM/DM|22|67|74|60,50,64,76,67,45,52,56|R|3|2|169|Morocco|32010
Filipe Bordon|CB|21|66|74|58,39,50,49,63,76,60,66|R|3|2|193|Brazil|1a212
Adrian Przyborek|AM/RW/CM|19|66|84|73,57,63,68,29,57,57,35|R|3|3|184|Poland|13201
Davide Renzetti|GK|20|62|74|22,28,40,12,10,55,40,16|R|3|1|181|Italy|13101`,
"LEC":`
Wladimiro Falcone|GK|31|84|84|27,39,63,16,6,62,40,13|R|2|1|196|Italy|12131
Antonino Gallo|LB/LW|26|75|76|84,52,69,67,69,67,86,65|L|2|2|183|Italy|22431
Ivan Ilić|CM/DM|25|75|78|62,72,76,77,69,64,55,58|L|3|3|186|Serbia|1a211
Lassana Coulibaly|DM/CM/AM|30|74|74|70,58,69,72,72,76,83,70|R|3|3|183|Mali|51022
Willem Geubbels|ST|24|72|76|78,72,60,72,27,67,73,62|R|3|3|185|France|31013
Kialonda Gaspar|CB|28|72|72|58,30,42,51,72,84,77,70|R|2|2|193|Angola|54023
Youssef Maleh|CM/DM|27|71|72|50,65,72,73,67,60,73,51|L|3|3|177|Morocco|3a013
Santiago Pierotti|RW/RB|25|71|73|72,68,65,71,60,74,69,63|R|3|3|189|Argentina|26112
Omri Gandelman|AM/CM/DM|26|71|72|56,72,65,69,70,75,67,76|L|3|3|188|Israel|2a013
Jamil Siebert|CB|24|70|72|66,33,50,52,68,79,68,68|R|3|2|193|Germany|41032
Lameck Banda|LW|25|70|73|86,66,59,76,30,44,50,48|R|4|3|162|Zambia|61004
Nikola Štulić|ST|24|70|73|46,73,60,66,28,74,62,72|R|3|2|188|Serbia|12412
Tiago Gabriel|CB|21|69|76|56,35,46,52,69,78,69,69|R|2|2|195|Portugal|32112
Marco Bleve|GK|30|69|69|18,32,58,12,14,53,40,11|R|3|1|184|Italy|12214
Gaby Jean|CB|26|69|70|46,33,46,50,70,72,66,71|L|3|2|191|France|12211
Medon Berisha|CM/AM|22|69|77|44,59,68,67,61,57,61,54|R|4|2|186|Albania|1a310
Danilo Veiga|RB/RW|23|69|76|68,57,60,68,67,70,66,65|R|3|2|183|Portugal|3a014
Corrie Ndaba|LB/CB/DM|26|66|67|70,28,55,60,64,73,63,66|L|3|2|188|Republic of Ireland|44112
Oumar Ngom|DM/CM|22|66|72|52,49,59,66,62,65,63,48|R|3|2|184|Mauritania|44111
Sadik Fofana|DM/CM|23|65|70|64,45,56,61,65,69,55,66|R|3|2|192|Togo|51011
Niko Kovač|CM/DM|21|62|71|56,55,63,65,52,62,51,46|R|4|2|185|Bosnia and Herzegovina|1a311
Olaf Gorter|DM/CM|21|62|74|48,51,60,58,59,58,55,57|R|3|2|181|Holland|0a502
Sebastian Esposito|CB|21|62|69|57,29,39,50,63,61,54,65|R|3|2|184|Australia|12111`,
"MIL":`
Mike Maignan|GK|31|87|87|64,38,66,35,23,83,40,17|R|4|1|191|France|50033
Luka Modrić|CM/DM/AM|40|85|85|66,75,87,86,73,59,74,55|R|4|4|172|Croatia|16411
Adrien Rabiot|CM/DM|31|85|85|81,79,81,81,78,85,91,81|L|3|3|191|France|16223
Christian Pulisic|AM/RW/ST|27|83|83|87,83,81,84,47,60,70,50|R|5|4|178|United States|13112
Mario Gila|CB|25|81|82|84,53,68,75,81,79,85,80|R|4|2|185|Spain|13332
Fikayo Tomori|CB|28|80|80|84,40,63,68,80,80,76,79|R|4|2|185|England|61032
Matteo Gabbia|CB|26|80|81|55,35,59,66,82,81,85,82|R|3|2|185|Italy|13312
Alexis Saelemaekers|RB/RW|27|80|81|78,67,76,82,74,62,86,65|R|4|4|180|Belgium|0a211
Gonçalo Ramos|ST|25|80|82|72,79,65,76,47,79,78,83|R|4|2|185|Portugal|31013
Ruben Loftus-Cheek|AM/CM|30|79|79|80,76,77,79,76,79,61,82|R|4|4|191|England|31033
Diego Moreira|RW/LW/RB|21|79|88|88,69,70,83,64,69,85,50|L|3|4|179|Belgium|34212
Pervis Estupiñán|LB/LW|28|78|78|74,57,76,78,74,65,69,70|L|3|3|175|Ecuador|51003
Samuel Chukwueze|RW/LW|27|78|79|87,73,73,82,36,57,62,44|L|2|4|172|Nigeria|54013
Strahinja Pavlović|CB|25|78|81|71,50,60,70,76,86,89,81|L|3|2|194|Serbia|02222
Pietro Terracciano|GK|36|76|76|41,32,50,18,20,60,40,15|R|2|1|193|Italy|1a112
Ardon Jashari|DM/CM|24|76|78|75,67,75,73,72,76,72,62|L|4|2|181|Switzerland|13114
Omari Hutchinson|RW/AM|22|76|80|80,73,72,79,55,58,73,49|L|3|3|174|England|31301
Koni De Winter|CB|24|75|77|73,40,60,67,76,77,75,76|R|3|2|191|Belgium|41011
Davide Bartesaghi|LB/LW|20|74|83|78,58,67,66,70,76,72,70|L|2|2|193|Italy|13012
Yunus Musah|CM/DM|23|73|80|88,69,71,78,70,68,68,56|R|3|4|178|United States|61112
Filippo Terracciano|CB/LB/RB|23|71|78|77,61,71,71,69,73,67,63|R|4|2|186|Italy|1a100
Warren Bondo|DM/CM|22|70|75|71,61,68,75,65,54,76,53|R|2|3|177|France|59010
Sankhoun Diawara|CB/LB|20|69|78|57,34,44,52,68,71,64,74|L|2|2|188|France|61001
Alphadjo Cissè|AM/CM|19|66|79|80,61,65,71,49,53,68,52|R|3|4|176|Italy|51001
Kevin Zeroli|CM/AM|21|66|75|74,59,62,70,65,59,68,61|R|3|2|187|Italy|39000
Francesco Camarda|ST|18|66|77|76,66,51,66,24,63,65,66|R|3|3|184|Italy|12302
Christian Comotto|CM/DM|18|65|81|69,55,65,69,59,64,65,59|R|3|2|185|Italy|13500
Lorenzo Torriani|GK|21|62|72|19,28,60,14,10,48,40,10|R|4|1|197|Italy|1a001`,
"MZA":`
Matteo Pessina|CM/DM|29|76|76|67,70,74,75,73,74,80,63|L|3|3|187|Italy|02101
Andrea Colpani|AM/CM|27|76|77|76,75,75,76,66,63,72,69|L|3|3|184|Italy|02310
Samuele Birindelli|RB/CB/RW|27|75|76|86,55,66,73,69,61,86,62|R|4|3|175|Italy|03111
Dany Mota|ST/AM|28|74|74|76,73,66,74,33,65,75,71|R|3|3|180|Portugal|13012
Patrick Cutrone|ST/AM|28|74|74|74,75,65,72,34,72,67,70|R|3|3|183|Italy|04213
Michael Folorunsho|CM/ST/AM|28|74|74|76,74,70,72,70,82,79,74|R|4|3|190|Italy|41014
Ricardo Mangas|LB/LW|28|73|73|75,66,67,73,67,75,83,66|L|3|3|181|Portugal|22122
Patrick Ciurria|AM/RW/CM|31|72|72|79,71,72,73,58,52,75,58|L|4|3|178|Italy|02031
Demba Thiam|GK|28|72|72|61,30,54,17,25,62,40,13|R|1|1|202|Senegal|61011
Cyril Ngonge|RW/ST/AM|26|72|73|80,72,67,74,35,60,58,68|L|3|4|179|Belgium|31020
Keita Baldé|ST/AM|31|71|71|82,69,69,74,30,71,69,70|R|4|4|181|Senegal|61013
Idrissa Touré|RW/RB|28|71|71|69,62,68,71,62,78,83,70|R|3|3|188|Germany|51011
Andrea Carboni|CB|25|71|73|50,38,57,62,74,68,75,69|L|2|2|187|Italy|1a010
Saba Goglichidze|CB|22|68|75|53,25,44,50,69,71,66,70|R|3|2|192|Georgia|12111
Gustavo Varela|ST|21|68|76|68,69,51,67,23,62,63,64|R|4|3|184|Portugal|44011
Lorenzo Lucchesi|CB|23|68|75|55,35,47,55,68,75,71,71|L|3|2|190|Italy|12101
Ebenezer Akinsanmiro|CM/DM|21|67|79|73,67,67,68,61,66,69,64|R|3|2|184|Nigeria|51000
Valentin Antov|CB|25|67|69|54,38,49,59,67,66,60,68|R|3|2|187|Bulgaria|13300
Nicolas Galazzi|AM/CM|25|67|70|75,67,65,69,42,59,61,55|L|3|3|181|Italy|12211
Leonardo Colombo|CM/DM|21|65|75|69,53,59,65,64,67,70,58|R|3|3|179|Italy|03202
Jay Robinson|AM/ST/RW|19|65|81|76,65,59,68,28,54,61,59|R|4|3|181|England|06100
Adam Bakoune|RB/RW|20|65|73|64,40,50,58,63,63,64,59|R|3|2|192|Italy|23100
Omari Forson|RW|22|65|70|72,60,63,69,31,48,36,35|L|4|3|179|England|61012
Eddy Kouadio|CB|20|62|73|60,30,41,49,63,61,56,61|R|3|2|191|Italy|63000
Kevin Martins|RW|21|62|74|84,54,53,66,33,53,51,40|R|3|3|181|Italy|32001`,
"NAP":`
Scott McTominay|CM/AM/DM|29|86|86|80,83,77,82,80,86,92,79|R|3|3|193|Scotland|02313
Kevin De Bruyne|AM/CM|35|85|85|59,82,89,84,66,67,61,59|R|5|4|181|Belgium|12512
Stanislav Lobotka|CM/DM|31|83|83|68,69,81,82,75,62,86,45|R|4|3|170|Slovakia|10413
Amir Rrahmani|CB|32|83|83|74,51,61,64,84,80,73,83|R|4|2|192|Kosovo|13310
Giovanni Di Lorenzo|RB/CB/RW|32|82|82|83,71,73,72,79,80,89,74|R|4|3|183|Italy|13113
André-Franck Zambo|CM/AM|30|82|82|72,77,76,81,79,81,76,78|R|3|3|184|Cameroon|54033
Alex Meret|GK|29|81|81|44,36,62,20,10,65,40,19|L|3|1|192|Italy|16021
David Neres|LW|29|81|81|86,76,75,85,46,53,62,45|L|3|5|175|Brazil|41012
Alessandro Buongiorno|CB|27|81|82|74,47,67,65,83,82,81,81|L|3|2|190|Italy|1a113
Leonardo Spinazzola|LB/LW|33|80|80|84,68,76,79,76,67,70,68|R|4|4|186|Italy|32811
Matteo Politano|RW|32|80|80|79,77,78,84,56,52,77,50|L|4|4|171|Italy|1a011
Vanja Milinković-Savić|GK|29|80|80|43,40,66,16,11,73,40,12|R|3|1|202|Serbia|10333
Noa Lang|LW|27|79|80|80,77,73,84,50,68,78,49|R|3|5|179|Holland|22411
Rasmus Højlund|ST|23|78|83|82,78,65,73,42,79,74,75|L|3|3|191|Denmark|12501
Sam Beukema|CB|27|78|79|40,55,64,65,80,77,76,82|R|3|2|188|Holland|0a111
Mathías Olivera|LB/CB/LW|28|77|77|73,51,69,72,77,70,71,68|L|3|3|184|Uruguay|2a012
Benoît Badiashile|CB|25|76|78|58,45,64,62,76,74,54,75|L|2|2|194|France|61032
Rafa Marín|CB|24|76|79|70,28,63,63,77,76,69,71|R|3|2|191|Spain|22112
Billy Gilmour|CM/DM|25|75|77|55,59,76,77,71,52,68,60|R|3|3|170|Scotland|1a122
Lorenzo Lucca|ST|25|75|77|60,77,59,65,34,75,66,81|R|3|2|201|Italy|0a300
Alisson Santos|AM/ST|23|74|78|83,67,70,78,39,52,60,47|R|4|4|177|Brazil|41002
Jesper Lindstrøm|RW|26|73|74|77,68,69,75,43,59,66,44|R|3|3|181|Denmark|13410
Giovane|ST/AM|22|71|78|74,71,68,75,38,63,64,69|L|2|4|184|Brazil|23204
Antonio Vergara|AM/CM|23|69|74|74,66,68,70,49,64,56,66|L|3|3|185|Italy|12312
Costantino Favasuli|RW/RB|22|69|74|76,57,67,70,67,54,75,61|R|2|3|178|Italy|03100
Nosa Edward Obaretin|CB|23|68|74|56,37,51,51,66,79,76,69|R|3|2|193|Italy|55012
Luca Marianucci|CB|22|68|73|35,26,48,56,70,59,47,69|R|3|2|186|Italy|12101
Nikita Contini|GK|30|67|67|48,30,44,18,12,58,40,19|R|2|1|190|Italy|11233
Lorenzo Sgarbi|ST/AM|25|65|69|56,65,58,67,27,70,52,71|R|3|2|189|Italy|02112`,
"PAR":`
Adrián Bernabé|CM/AM|25|76|78|74,70,75,79,70,57,82,46|L|3|3|174|Spain|13402
Enrico Delprato|CB/RB|26|75|76|79,54,65,70,76,74,89,74|R|3|2|183|Italy|1a332
Hans Nicolussi Caviglia|DM/CM|26|75|76|59,68,77,75,69,67,71,59|R|4|3|184|Italy|06402
Emanuele Valeri|LB/LW|27|75|76|76,70,73,74,71,67,82,56|L|2|3|180|Italy|1a113
Mandela Keita|DM/CM|24|75|77|76,62,65,77,73,75,84,65|R|3|3|180|Belgium|61003
Abdoulaye Ndiaye|CB|24|74|77|60,36,51,54,74,72,57,75|L|2|2|185|Senegal|51001
Matija Frigan|ST|23|73|80|78,73,60,72,37,70,61,69|L|4|2|185|Croatia|02612
El Bilal Touré|LW/ST|24|72|75|80,71,63,73,23,70,71,74|R|3|3|185|Mali|59012
David Romero|ST/AM|23|72|79|79,73,55,70,39,63,71,71|R|3|2|176|Argentina|3a003
Pontus Almqvist|RW|27|71|72|76,67,62,74,38,44,47,62|L|4|4|183|Sweden|13530
Botond Balogh|CB|24|70|73|53,33,50,51,72,70,70,73|R|3|2|189|Hungary|13111
Christian Ordoñez|CM/DM|22|70|77|78,53,64,73,67,67,70,59|R|3|2|177|Argentina|33000
Mariano Troilo|CB|23|70|77|36,30,47,46,69,76,56,75|R|3|2|194|Argentina|32012
Lautaro Valenti|CB|27|69|70|64,51,55,59,69,75,79,69|L|4|2|188|Argentina|2a002
Simone Ghidotti|GK|26|69|70|36,29,54,12,6,57,40,11|R|1|1|193|Italy|03331
Edoardo Corvi|GK|25|69|71|26,29,58,12,7,54,40,11|R|1|1|185|Italy|0a310
Benjamin Cremaschi|CM/AM/RW|21|68|78|72,57,64,72,60,55,50,38|R|3|3|180|United States|12202
Giovanni Daffara|GK|21|67|79|28,28,56,12,10,50,40,13|R|3|1|194|Italy|13300
Sascha Britschgi|RB/RW|19|65|79|61,30,54,58,64,58,59,60|R|2|2|181|Switzerland|31003
Nesta Elphege|ST|25|65|68|51,64,47,59,30,73,56,74|L|3|2|196|France|59021
Franco Carboni|LB/LW|23|63|68|54,40,55,58,62,61,53,62|L|2|2|190|Argentina|1a302
Peter Amoran|CB|22|63|69|58,28,45,50,62,67,55,59|R|2|2|192|Sweden|61013`,
"ROM":`
Paulo Dybala|AM/ST|32|85|85|78,84,85,86,42,62,72,68|L|3|5|177|Argentina|13103
Mile Svilar|GK|26|85|86|58,36,68,27,12,61,40,22|R|3|1|189|Serbia|13211
Gianluca Mancini|CB|30|84|84|68,50,61,66,85,82,85,84|R|3|2|190|Italy|22011
Donyell Malen|ST|27|83|84|86,83,73,85,38,68,71,74|R|4|4|176|Holland|30031
Evan Ndicka|CB|26|83|84|74,53,69,70,83,84,84,81|L|3|2|192|Côte d'Ivoire|64011
Bryan Cristante|CM/DM|31|81|81|54,74,79,76,79,82,92,76|R|4|3|186|Italy|3a312
Mario Hermoso|CB|31|81|81|71,49,72,69,82,80,76,82|L|3|2|184|Spain|2a112
Kouadio Manu Koné|CM/AM|25|81|83|74,74,77,83,77,83,82,71|R|3|4|185|France|69012
Wesley|LB/RB/LW|22|80|83|90,63,75,81,75,77,81,66|R|3|3|178|Brazil|33513
Marten de Roon|CM/DM|35|80|80|51,73,78,76,83,78,90,76|R|3|3|186|Holland|13311
Matías Soulé|AM/ST|23|80|85|82,76,79,81,48,66,86,62|L|4|4|176|Argentina|13101
Leonardo Balerdi|CB|27|79|80|73,46,65,69,80,79,69,77|R|3|2|187|Argentina|13113
Lorenzo Pellegrini|AM/CM|30|78|78|72,77,79,78,71,71,77,69|R|4|3|186|Italy|13331
Rodrigo Mora|AM/CM/LW|19|77|88|76,66,75,80,40,41,58,40|R|4|4|168|Portugal|13200
Nahuel Molina|RB/RW|28|77|77|80,72,73,74,73,70,78,58|R|3|3|175|Argentina|23002
Santiago Castro|ST|21|77|86|78,77,64,77,43,74,75,74|R|4|4|178|Argentina|32004
Konstantinos Koulierakis|CB|22|76|82|66,44,57,65,76,78,76,73|L|2|2|185|Greece|13112
Devyne Rensch|RW/LW/CB|23|75|80|78,59,70,73,74,66,70,67|R|4|3|179|Holland|34122
Pierluigi Gollini|GK|31|74|74|47,34,51,21,20,68,40,19|R|2|1|194|Italy|2a304
Niccolò Pisilli|CM/AM|21|74|81|69,67,70,75,72,67,72,68|R|3|2|180|Italy|13302
Daniele Ghilardi|CB|23|74|78|60,42,49,54,76,73,71,75|R|2|2|189|Italy|06302
Devis Vásquez|GK|28|72|72|38,30,49,14,12,68,40,14|R|3|1|195|Colombia|41013
Robinio Vaz|ST|19|71|81|84,70,56,67,31,66,64,70|R|3|3|186|France|64001
Jan Ziółkowski|CB|21|70|82|64,28,46,53,71,69,66,69|R|2|2|194|Poland|03500
Mattia Mannini|RB|20|65|74|69,35,52,62,62,47,62,58|R|3|2|170|Italy|04101
Antonio Arena|ST|17|63|76|62,60,50,61,24,62,56,65|L|2|2|188|Italy|04301`,
"SAS":`
Domenico Berardi|RW|32|82|82|82,80,80,83,37,68,75,64|L|3|4|183|Italy|1a431
Armand Laurienté|LW|27|80|81|91,75,74,82,36,51,81,45|R|3|4|171|France|51000
Nemanja Matić|DM/CM|38|77|77|30,66,74,72,76,76,59,70|L|3|3|194|Serbia|1a302
Kristian Thorstvedt|CM/DM|27|76|77|56,72,74,73,68,83,86,72|L|4|3|189|Norway|03413
Andrea Pinamonti|ST|27|75|76|64,77,59,72,29,67,79,77|R|3|3|188|Italy|22410
Jay Idzes|CB|26|75|76|44,47,62,62,75,83,93,78|R|3|2|190|Indonesia|12011
Ismaël Koné|CM/DM|24|75|77|74,66,70,76,67,71,84,52|R|4|3|188|Canada|54011
Duje Ćaleta-Car|CB|29|74|74|53,40,55,57,73,77,60,75|R|4|2|192|Croatia|1a333
Arijanet Murić|GK|27|74|75|45,34,66,28,15,71,40,10|R|2|1|197|Kosovo|12010
Sebastian Walukiewicz|RB/RW|26|74|75|64,39,59,65,75,74,75,71|R|2|2|188|Poland|03132
Stefano Turati|GK|24|74|77|34,31,63,14,10,54,40,13|R|2|1|188|Italy|03103
Josh Doig|LB/LW|24|73|76|76,62,66,69,68,67,78,68|L|4|3|189|Scotland|13510
Fedde Leysen|CB|23|73|79|59,40,60,54,73,75,67,70|L|3|2|187|Belgium|0a311
Cristian Volpato|RW|22|72|77|69,70,68,73,39,59,58,53|L|3|4|187|Australia|13101
Daniel Boloca|CM/DM|27|72|73|50,61,69,72,67,71,67,52|R|3|3|188|Romania|13112
Benjamín Domínguez|LW|22|72|78|82,68,67,75,42,49,59,48|R|3|4|172|Argentina|1a103
Nicholas Pierini|ST/RW/LW|27|71|72|90,69,64,76,43,59,66,62|R|3|3|176|Italy|0a112
Fali Candé|CB/LB/LW|28|71|71|78,56,65,67,70,73,70,70|L|2|2|184|Guinea-Bissau|51013
Andrea Ghion|CM/DM|26|70|71|66,56,69,72,66,64,73,59|R|2|2|174|Italy|13412
Cas Odenthal|CB|25|70|73|59,36,52,58,70,75,67,68|R|3|2|190|Holland|1a101
Riccardo Ciervo|RW/RB|24|70|72|80,62,64,70,54,68,84,56|R|3|3|186|Italy|0a500
Vasilije Adžić|AM/CM|20|69|76|60,68,67,72,59,57,34,62|R|3|3|185|Montenegro|12201
Rafael Obrador|LB/LW|22|69|75|79,43,61,63,65,61,65,58|L|2|3|181|Spain|13111
Luca Lipani|CM/DM|21|69|77|46,55,66,68,67,64,57,60|R|3|2|185|Italy|13010
Fabrizio Caligara|CM/AM|26|67|68|60,59,64,69,65,68,72,60|L|2|2|181|Italy|12112
Kieron Bowie|ST|23|67|73|68,66,58,63,41,80,69,65|L|3|2|190|Scotland|03102
Filippo Missori|RB/RW|22|67|71|62,35,58,59,66,60,62,61|R|3|2|181|Italy|13010
Edoardo Iannoni|CM/DM|25|67|69|54,60,67,65,59,62,59,59|R|3|2|185|Italy|2a002
Yeferson Paz|RB|24|67|70|73,51,63,68,63,57,57,59|R|3|2|176|Colombia|64001`,
"TOR":`
Nikola Vlašić|AM/CM|28|80|80|71,78,78,82,57,71,81,65|R|5|3|179|Croatia|12223
Duván Zapata|ST|35|79|79|70,79,63,76,35,79,51,84|R|4|3|188|Colombia|69014
Giovanni Simeone|ST|31|77|77|67,80,63,74,41,72,64,76|R|4|3|181|Argentina|12014
Rolando Mandragora|CM/DM|29|77|77|46,74,75,74,76,69,80,67|L|3|3|183|Italy|3a012
Ché Adams|ST|30|77|77|78,80,64,79,43,66,75,68|R|3|3|175|Scotland|34312
Daniel Bragança|CM/AM/DM|27|77|78|76,71,76,79,66,63,68,49|L|2|3|178|Portugal|02312
Saúl Coco|CB|27|76|77|83,56,58,61,77,82,81,72|R|3|2|187|Equatorial Guinea|31013
Cristiano Biraghi|LB/LW|33|75|75|68,68,78,75,72,67,61,70|L|3|3|185|Italy|23112
Ardian Ismajli|CB|29|75|75|62,30,49,62,79,68,73,75|R|3|2|185|Albania|2a311
Cesare Casadei|CM/DM|23|75|79|61,70,75,73,70,71,74,72|R|3|2|192|Italy|1a100
Pietro Comuzzo|CB|21|75|83|52,31,52,60,77,69,66,73|R|2|2|185|Italy|03301
Alberto Paleari|GK|33|74|74|32,30,62,16,17,58,40,16|R|3|1|193|Italy|12113
Zakaria Aboukhlal|AM/RW/LW|26|74|75|81,72,69,75,41,67,72,49|L|5|4|179|Morocco|34012
Franco Israel|GK|26|74|75|31,30,63,21,7,80,40,10|R|3|1|190|Uruguay|03312
Eray Cömert|CB/DM/CM|28|73|73|64,49,62,55,72,76,75,74|R|4|2|183|Switzerland|2a033
Marcus Pedersen|RB/RW|26|73|74|88,49,69,73,65,66,77,38|R|4|3|184|Norway|03502
Gaetano Oristanio|AM/ST/RW|23|73|79|84,72,69,76,51,55,58,70|L|4|3|174|Italy|13110
Gvidas Gineitis|CM/DM|22|72|79|42,62,72,71,64,63,61,64|L|3|2|191|Lithuania|12100
Nathan Patterson|RB|24|71|74|68,46,66,69,72,67,57,65|R|2|2|183|Scotland|0a133
Kian Fitz-Jim|CM/AM|23|71|75|73,59,69,77,63,54,58,49|R|4|3|174|Holland|25112
Sandro Kulenović|ST|26|70|71|76,72,54,60,41,76,63,74|R|4|2|190|Croatia|02012
Emirhan İlkhan|CM/DM|22|70|76|60,58,67,76,61,45,57,52|R|3|3|175|Turkey|12001
Rafik Belghali|RB/RW|24|70|72|80,63,65,71,66,62,59,60|R|3|3|186|Algeria|41010
Pietro Pellegri|ST|25|68|72|54,68,54,67,21,70,63,68|R|3|3|189|Italy|12003
Niccolò Fortini|LB/LW|20|67|77|70,56,63,70,61,59,63,52|R|4|3|185|Italy|03301
Alessio Cacciamani|LB/LW|19|66|80|78,50,60,66,60,57,72,50|L|3|3|175|Italy|03303
Alieu Njie|ST|21|65|72|75,65,55,71,24,50,55,48|R|3|2|177|Sweden|61002
Ali Bina Dembélé|CB/RW/RB|22|65|71|66,42,56,62,65,64,66,65|R|3|2|185|France|61010
Diego Mascardi|GK|19|65|76|31,28,56,11,10,59,40,15|R|3|1|190|Italy|02301`,
"UDI":`
Oumar Solet|CB|26|78|79|84,43,62,68,77,81,78,70|R|4|2|192|France|64013
Mërgim Vojvoda|RB/RW|31|76|76|62,54,76,76,75,67,65,70|R|4|3|186|Kosovo|13411
Keinan Davis|ST|28|76|76|79,76,56,75,40,68,59,78|L|3|3|189|England|51020
Nicolò Zaniolo|ST/AM|27|76|77|74,77,73,75,47,75,65,64|L|2|4|190|Italy|1a311
Maduka Okoye|GK|26|76|77|24,30,61,16,16,75,40,11|R|3|1|197|Nigeria|22033
Jesper Karlström|DM/CM|31|75|75|68,60,72,71,71,78,89,62|R|3|2|185|Sweden|1a533
Jurgen Ekkelenkamp|CM/AM|26|75|76|67,69,74,74,66,75,77,66|R|3|3|188|Holland|13102
Christian Kabasele|CB|35|73|73|44,50,51,58,74,77,75,70|R|3|2|187|Belgium|51013
Sandi Lovrič|CM/DM|28|73|73|54,64,74,73,66,59,58,55|R|3|3|180|Slovenia|10511
Hassane Kamara|LB/LW|32|72|72|78,62,67,74,66,60,75,50|L|3|3|170|Côte d'Ivoire|69012
Jakub Piotrowski|CM/DM|28|72|72|66,65,69,72,68,74,69,64|R|4|3|188|Poland|13402
Giorgi Chakvetadze|LW/AM/ST|26|72|73|74,68,71,75,41,64,62,39|R|3|4|183|Georgia|03412
Alessandro Zanoli|RB/RW|25|72|75|78,54,64,70,69,67,69,60|R|3|3|188|Italy|03211
Nicolò Bertola|CB|23|72|77|64,33,47,52,73,73,65,71|R|2|2|192|Italy|12401
Unai Gómez|AM/LW/CM|23|72|76|76,68,71,70,46,72,72,73|L|3|3|183|Spain|13202
Oier Zarraga|CM/DM|27|71|72|66,61,71,74,64,57,53,58|R|3|3|175|Spain|02114
Rui Modesto|RB/RW|26|70|71|89,59,63,71,62,65,75,51|R|4|3|181|Angola|34001
Lennon Miller|CM/DM|19|70|83|78,64,70,70,64,62,61,59|R|4|2|181|Scotland|13011
Enzo Ebosse|CB|27|69|70|44,35,54,61,70,67,63,68|L|3|2|185|Cameroon|44011
James Abankwah|CB/RB|22|69|73|69,35,52,62,68,70,55,69|R|2|2|181|Republic of Ireland|61013
Idrissa Gueye|ST|19|68|79|62,68,49,68,24,54,50,74|R|3|3|185|Senegal|51010
Vakoun Issouf Bayo|ST|29|68|68|74,68,54,67,25,67,55,68|R|3|3|184|Côte d'Ivoire|61011
Matteo Palma|CB|18|67|79|60,29,42,49,67,70,61,68|R|3|2|194|Germany|1a002
Daniele Padelli|GK|40|65|65|44,26,41,16,8,45,40,10|R|2|1|191|Italy|1a312
Juan David Arizala|RW/RB|20|63|71|84,52,51,65,25,45,63,39|L|3|3|183|Colombia|51000`,
"VEN":`
Albion Rrahmani|ST|25|77|79|74,78,65,74,34,74,75,74|R|4|2|188|Kosovo|23111
Lorenzo Montipò|GK|30|76|76|42,36,62,20,10,55,40,17|R|3|1|191|Italy|31012
Kike Pérez|CM/DM|29|75|75|56,65,72,75,64,71,82,61|L|3|3|184|Spain|23033
Gianluca Busio|CM/DM|24|75|78|76,68,72,77,67,59,89,61|R|4|3|170|United States|44030
Toma Bašić|CM/AM|29|75|75|40,71,76,74,74,75,68,77|R|3|3|190|Croatia|12402
Akor Jerome Adams|ST|26|75|76|76,76,60,70,30,78,73,76|R|3|3|190|Nigeria|61013
Simon Sohm|CM/DM|25|74|76|74,70,71,73,71,78,72,72|R|3|3|188|Switzerland|31013
Thierry Correia|RB/LB/RW|27|74|75|88,50,68,72,69,69,71,58|R|4|3|176|Portugal|64011
Filip Stanković|GK|24|74|76|48,31,61,10,6,51,40,10|R|3|1|187|Serbia|13001
John Yeboah|ST/AM|26|73|74|92,70,67,79,30,54,84,65|L|3|4|170|Ecuador|51012
Andrea Adorante|ST|26|73|74|72,72,58,71,39,77,85,74|R|4|2|184|Italy|1a210
Matías Moreno|CB|22|73|79|54,31,51,55,73,75,66,75|R|2|2|193|Argentina|12011
Alfred Duncan|DM/CM|33|72|72|68,62,70,73,69,73,63,69|L|3|3|178|Ghana|61013
Armel Bella-Kotchap|CB|24|72|75|67,26,53,53,72,76,56,74|R|4|2|190|Germany|51013
Pasquale Mazzocchi|RB/RW|31|71|71|74,59,70,73,68,61,50,61|R|3|3|180|Italy|13112
Antoine Hainaut|RB/RW|24|71|73|65,56,64,67,70,68,67,59|R|2|2|187|France|02211
Marin Šverko|CB|28|70|70|66,39,55,61,68,78,73,67|L|3|2|187|Croatia|1a132
Lion Lauberbach|ST|28|70|70|79,65,59,68,40,79,64,68|R|4|3|194|Germany|13502
Joël Marcel Schingtienne|CB|23|70|76|53,29,50,52,70,80,83,68|R|3|2|188|Belgium|31012
Matteo Dagasso|CM/AM|22|69|76|64,60,66,74,55,56,59,52|L|2|2|175|Italy|14302
Ridgeciano Haps|LB/LW/CM|33|69|69|82,63,66,69,62,65,71,62|L|3|3|175|Suriname|51013
Bartol Franjić|CB|26|69|70|70,51,66,62,68,73,67,70|L|3|2|186|Croatia|13111
Richie Sagrado|LB/CM|22|69|74|81,55,59,68,63,68,73,62|R|3|2|181|Belgium|54032
Þórir Jóhann Helgason|CM/AM|25|68|71|63,64,68,68,53,63,60,42|R|3|2|187|Iceland|0a400
Lamine Fanne|DM/CM|22|67|73|78,42,58,64,66,72,59,62|R|3|2|187|Spain|51011
Redouane Halhal|CB|23|66|72|56,30,44,50,66,67,42,64|R|3|2|187|Morocco|55110
Marko Farji|LW/RW|22|66|70|83,60,60,67,31,65,52,43|R|3|4|184|Iraq|22012
Toni Fernández|RW|18|65|75|74,60,58,67,23,49,55,44|L|2|4|174|Spain|2a103
Ale Gomes|CB/RB|18|65|78|64,41,65,67,65,67,59,50|R|4|2|184|Spain|51001`,
"AUG":`
Alexis Claude-Maurice|AM/ST|28|77|77|75,73,73,82,68,66,74,59|R|3|4|175|France|22010
Chrislain Matsima|CB|24|77|80|80,34,52,58,79,78,72,80|R|3|2|193|France|51021
Michael Gregoritsch|ST|32|76|76|50,78,68,69,42,75,65,84|L|3|3|193|Austria|12113
Jeffrey Gouweleeuw|CB|35|76|76|68,58,66,64,78,73,56,76|R|2|2|188|Holland|12112
Finn Dahmen|GK|28|76|76|52,34,60,28,19,55,40,12|R|3|1|188|Germany|1a402
Keven Schlotterbeck|CB|29|76|76|62,30,53,56,77,73,54,78|L|3|2|189|Germany|1a113
Han-Noah Massengo|DM/CM|25|76|78|68,53,70,75,73,75,86,62|R|3|3|175|France|35012
Fabian Rieder|AM/CM/RW|24|76|78|75,71,73,76,55,67,90,38|L|3|3|179|Switzerland|02012
Anton Kade|RW/LW/AM|22|76|82|81,73,71,75,41,69,79,57|R|3|3|185|Germany|03500
Robin Fellhauer|RW/CM/DM|28|75|75|80,60,70,73,72,76,91,64|R|3|2|181|Germany|12413
Hennes Behrens|LB/LW/CM|21|73|80|70,39,62,73,71,63,75,58|L|2|2|175|Germany|13502
Marius Wolf|RB/RW|31|73|73|74,70,70,71,69,76,75,57|R|4|2|188|Germany|16512
Mert Kömür|AM/ST/CM|21|73|80|72,67,66,76,38,53,65,56|R|4|3|183|Germany|13112
Noahkai Banks|CB|19|72|87|66,35,54,59,73,73,66,75|R|3|2|193|United States|31001
Nediljko Labrović|GK|26|72|73|40,28,51,18,17,78,40,12|R|2|1|196|Croatia|12113
Calvin Brackelmann|CB/LB|26|71|72|80,47,59,53,69,80,72,72|L|3|2|196|Germany|16212
Steve Mounié|ST|31|70|70|61,70,64,66,44,79,66,76|R|3|2|190|Benin|43012
Yannik Keitel|DM/CM/CB|26|70|71|62,48,63,65,69,72,62,73|R|4|2|186|Germany|13213
Rodrigo Ribeiro|ST/RW|21|69|78|72,66,58,71,22,61,69,69|R|3|3|185|Portugal|22020
Tim Breithaupt|DM/CM/CB|24|68|72|52,44,60,60,69,68,73,68|R|3|2|186|Germany|0a410
Uchenna Ogundu|ST|20|66|76|92,64,48,59,25,64,58,66|R|3|3|188|Nigeria|61012
Sima Suso|DM/LB/CB|21|66|74|63,46,63,65,65,67,62,62|L|3|2|187|Germany|54103
Thomas Kastanaras|ST|23|63|70|59,64,51,60,22,62,55,59|R|3|3|186|Germany|12103
Mahmut Kücüksahin|DM/CM|22|60|68|48,36,55,58,60,47,53,51|R|3|2|177|Turkey|13012
Faik Sakar|AM/CM|18|58|74|62,51,56,63,34,49,54,40|R|3|3|181|Germany|12001
Tim Schnitzer|DM/CB/CM|18|58|76|54,46,54,60,56,56,46,59|R|3|2|181|Germany|04302
Tom Wisbereit|GK|18|56|67|24,22,35,10,5,74,40,10|R|3|1|195|Germany|1a102`,
"UNB":`
Frederik Rønnow|GK|33|78|78|46,30,47,12,15,67,40,12|R|2|1|188|Denmark|12212
Leopold Querfeld|CB|22|77|82|56,50,58,57,78,78,68,82|R|3|2|190|Austria|12302
Rani Khedira|DM/CM|32|76|76|62,44,58,62,79,83,80,75|R|3|2|189|Tunisia|22013
Christopher Trimmel|RB/RW|39|75|75|60,65,74,68,74,79,73,72|R|3|3|189|Austria|16112
Derrick Köhn|LB/LW|27|75|76|84,69,71,77,69,70,71,58|L|3|4|181|Ghana|51012
Zeno Van den Bosch|CB|23|75|81|53,28,66,53,75,73,62,77|R|4|2|191|Belgium|0a311
Andrej Ilić|ST|26|75|76|71,71,58,69,31,81,72,80|R|3|2|189|Serbia|13223
Felix Uduokhai|CB|28|74|74|68,39,55,61,74,78,65,75|L|3|2|193|Germany|34013
Michel Aebischer|CM/DM|29|74|74|60,67,72,75,74,70,74,62|R|4|3|183|Switzerland|12402
András Schäfer|CM/AM/DM|27|74|75|71,62,69,76,65,70,85,48|R|4|4|178|Hungary|12502
Aljoscha Kemlein|CM/DM|21|74|80|60,61,70,74,71,73,87,63|R|3|3|185|Germany|13402
Janik Haberer|CM/RW/AM|32|73|73|64,67,70,73,63,70,74,54|R|3|3|186|Germany|1a312
Oliver Burke|ST/RW/AM|29|73|73|94,70,64,67,41,73,67,75|R|3|3|188|Scotland|03332
Jeong Woo Yeong|AM/ST/CM|26|73|74|76,62,68,78,36,61,80,61|R|4|3|179|Korea Republic|2a001
Josip Juranović|RB/RW/LW|30|73|73|75,64,75,74,69,65,64,57|R|4|3|173|Croatia|02112
Tom Rothe|LB/LW|21|73|83|63,50,70,68,71,76,77,75|L|3|3|192|Germany|14502
Robert Skov|LB/RB/RW|30|72|72|67,77,76,74,67,66,57,59|L|3|3|185|Denmark|03213
Marvin Friedrich|CB|30|72|72|57,41,54,50,74,71,55,78|R|2|2|193|Germany|10432
Tim Skarke|ST/RW/AM|29|72|72|86,73,63,74,47,65,67,52|R|3|3|181|Germany|23503
Livan Burcu|LW/RW|21|72|81|72,67,67,75,52,58,71,56|R|3|3|178|Turkey|23011
Stanley Nsoki|CB/LB/DM|27|71|72|78,38,62,66,70,76,71,74|L|2|2|184|France|51013
Emmanuel Latte Lath|ST|27|70|71|86,67,61,71,37,68,78,72|R|3|3|176|Côte d'Ivoire|51012
Matheo Raab|GK|27|70|71|24,28,50,18,8,45,40,10|R|3|1|186|Germany|1a413
Marin Ljubičić|ST/RW/AM|24|69|71|72,70,58,70,24,73,72,67|R|4|3|183|Croatia|12002
Carl Klaus|GK|32|68|68|30,28,44,10,9,51,40,10|R|2|1|189|Germany|13213
Andrik Markgraf|LB/LW|20|63|72|72,39,51,61,61,52,61,55|L|3|2|172|Germany|1a301
Oluwaseun Ogbemudia|CB|20|63|70|68,35,46,54,60,71,61,60|R|3|2|188|Germany|61002
Mekhi Gray|ST/RW|19|60|72|52,60,43,57,29,69,58,66|R|3|2|181|Jamaica|51001
Julien Friedrich|LW/LB|19|60|75|68,60,56,63,52,41,44,52|L|3|3|181|Germany|02401`,
"BRM":`
Jens Stage|CM/DM|29|79|79|62,76,74,77,77,80,84,83|R|3|3|185|Denmark|13403
Mitchell Weiser|RB/RW/CM|32|77|77|72,63,74,80,72,68,78,67|R|4|4|177|Germany|1a512
Marco Friedl|CB/LB|28|77|77|72,44,64,69,79,77,75,71|L|2|2|187|Austria|13312
Senne Lynen|DM/CM/CB|27|77|78|66,62,72,67,75,78,90,64|R|3|2|185|Belgium|1a412
Niclas Füllkrug|ST|33|76|76|46,79,70,71,43,73,45,87|R|4|3|188|Germany|1a432
Amos Pieper|CB|28|76|76|64,32,54,53,80,73,68,80|R|3|2|192|Germany|1a612
Samuel Mbangula|LW|22|74|80|82,71,66,77,35,55,73,59|R|3|4|179|Belgium|59010
Felix Agu|LB/LW|26|74|75|87,56,64,76,70,62,68,65|R|3|3|180|Nigeria|41010
Niklas Stark|CB|31|73|73|75,50,62,66,72,75,66,75|R|3|2|190|Germany|1a413
Olivier Deman|LB/LW|26|73|74|77,63,70,72,68,72,83,67|L|3|3|181|Belgium|03411
Karl Hein|GK|24|73|75|36,30,53,11,9,62,40,17|R|3|1|193|Estonia|1a210
Marco Grüll|LW/ST/RW|28|73|73|82,74,68,73,36,68,75,54|R|4|3|181|Austria|0a512
Eren Dinkçi|AM/RW/LW|24|73|77|84,73,68,74,31,60,78,64|R|3|4|188|Turkey|13011
Alexander Schlager|GK|30|72|72|46,33,47,18,24,55,40,17|R|3|1|184|Austria|13512
Cedric Itten|ST|29|72|72|68,74,62,67,36,79,72,76|R|3|3|190|Switzerland|1a412
Justin Njinmah|ST/RW/AM|25|72|75|92,72,63,73,30,60,74,56|R|3|3|184|Germany|22611
Chuki|AM/RW/ST|22|72|79|71,68,69,74,36,47,56,37|L|3|3|172|Spain|12311
Dawid Kownacki|ST|29|70|70|71,71,62,71,34,67,67,68|R|3|3|185|Poland|1a312
Ludovit Reis|CM/DM|26|70|71|73,63,66,72,67,71,77,54|R|4|3|178|Holland|2a033
Julián Malatini|CB/RB/RW|25|69|73|74,35,57,63,68,74,71,67|R|2|2|191|Argentina|23002
Oskar Wójcik|CB|23|69|76|66,33,50,51,70,75,70,66|R|2|2|191|Poland|1a501
Kenny Quetant|ST/AM|20|68|78|68,67,50,66,31,63,58,65|R|3|3|189|France|22010
Keke Topp|ST|22|68|72|62,68,51,62,30,77,60,68|R|4|2|192|Germany|12504
Skelly Alvero|DM/CM|24|68|70|52,52,62,67,64,81,69,64|R|3|3|202|France|51002
Markus Kolke|GK|35|67|67|44,30,42,16,11,75,45,20|R|2|1|187|Germany|02134
Patrice Čović|AM/CM|19|66|79|66,55,64,71,41,39,58,42|R|3|3|182|Croatia|14101
Dariusz Stalmach|CM/DM|20|66|73|64,57,63,70,58,63,72,57|R|2|2|181|Poland|1a102
Salim Musah|ST|20|64|74|66,63,52,59,27,67,60,64|R|3|3|198|Germany|31011
Mick Schmetgens|CB|18|59|69|54,33,39,37,60,59,39,56|R|2|2|190|Germany|14413`,
"BVB":`
Gregor Kobel|GK|28|87|87|45,29,52,29,15,81,40,13|R|3|1|195|Switzerland|02312
Nico Schlotterbeck|CB|26|87|87|80,60,76,74,86,84,75,87|L|2|2|191|Germany|12303
Serhou Guirassy|ST|30|85|85|72,85,75,81,45,83,81,90|R|4|3|187|Guinea|61012
Felix Nmecha|CM/DM|25|85|87|82,78,78,84,82,88,84,83|R|2|4|194|Germany|31011
Waldemar Anton|CB|30|84|84|69,47,68,67,85,85,79,82|R|3|2|189|Germany|12413
Julian Ryerson|RB/LB/RW|28|82|82|75,63,76,77,78,82,86,68|R|3|2|183|Norway|13513
Joey Veerman|CM/DM/AM|27|82|82|50,74,84,77,66,71,76,55|R|2|3|185|Holland|1a401
Marcel Sabitzer|CM/DM/AM|32|81|81|74,79,80,80,78,77,82,62|R|4|3|178|Austria|02133
Emre Can|CB/DM|32|81|81|69,76,71,72,81,82,69,81|R|4|3|186|Germany|22014
Maximilian Beier|AM/ST/LW|23|81|84|86,80,74,81,56,65,91,75|R|3|3|185|Germany|0a500
Ramy Bensebaini|CB/LB/LW|31|79|79|72,70,70,77,79,78,74,84|L|4|3|187|Algeria|2a032
Giannis Konstantelias|AM/LW/CM|23|79|85|80,69,76,84,38,63,75,45|R|4|4|178|Greece|13310
Daniel Svensson|LB/LW|24|79|82|75,60,76,77,75,75,94,64|L|4|3|178|Sweden|03502
Fábio Silva|ST/AM/LW|24|78|80|76,75,67,81,33,76,77,78|R|3|4|185|Portugal|14211
Carney Chukwuemeka|AM/CM/DM|22|78|83|74,69,75,83,65,70,65,58|R|3|4|187|Austria|54011
Jobe Bellingham|CM/DM|20|77|86|70,69,73,76,80,83,85,74|R|3|3|191|England|31000
Konstantinos Karetsas|AM/RW/CM|18|76|85|77,71,74,80,24,47,67,26|L|4|4|171|Greece|13111
Ethan Nwaneri|RW|19|75|84|81,69,74,77,50,54,66,42|L|3|3|180|England|41012
Alexander Meyer|GK|35|74|74|42,34,55,18,20,79,40,11|R|3|1|195|Germany|13212
Patrick Drewes|GK|33|71|71|30,32,46,15,16,77,41,15|R|2|1|194|Germany|13213
Samuele Inácio|AM/ST|18|70|86|74,58,67,77,36,49,66,42|R|3|4|176|Italy|12101
Joane Gadou|CB|19|68|80|72,34,49,51,67,72,64,69|R|2|2|195|France|59003
Kauã Prates|LB/CB/LW|17|67|81|76,37,59,66,61,64,66,58|L|3|3|181|Brazil|42001
Luca Reggiani|CB|18|67|82|62,30,48,60,68,65,51,68|R|3|2|194|Italy|03000
Justin Lerma|AM/CM/LW|18|66|80|76,59,62,69,58,60,65,58|R|3|4|176|Ecuador|51000
Mathis Albert|LW/AM/CM|17|66|83|76,59,61,70,29,37,49,38|R|4|4|179|United States|39000
Filippo Mané|CB/RB|21|65|76|66,25,46,57,65,61,42,64|R|3|2|188|Italy|39001
Silas Ostrzinski|GK|22|63|68|30,25,42,10,9,68,40,11|R|2|1|198|Germany|13303
Mussa Kaba|DM/CM|17|62|84|54,35,59,57,61,62,49,64|R|3|2|197|Germany|54011`,
"ELV":`
Lukas Petkov|RW|25|73|76|82,70,68,72,56,64,76,49|R|4|3|183|Bulgaria|13112
Noel Futkeu|ST|23|73|79|74,72,53,72,29,70,76,73|R|3|3|183|Germany|54012
Luca Sirch|CB/DM|27|72|73|70,46,65,63,73,73,76,65|R|3|2|185|Germany|13112
Nicolas Kristof|GK|26|72|73|28,30,56,23,18,48,40,11|R|5|1|185|Austria|03514
Łukasz Poręba|DM/CM|26|71|72|67,53,64,67,68,72,75,59|R|3|2|179|Poland|13123
Maximilian Rohr|CB|31|71|71|55,53,64,61,70,76,69,69|R|4|2|193|Germany|13332
Lukas Pinckert|CB|26|71|72|74,41,57,61,69,78,82,69|R|2|2|185|Germany|1a204
Tom Zimmerschied|LW|27|71|72|76,61,67,71,39,62,83,46|R|4|3|180|Germany|02211
Francis Onyeka|AM/ST/CM|19|70|86|67,69,64,72,48,58,64,55|L|4|3|186|Germany|44010
Lasse Günther|LB/LW|23|70|76|85,62,63,69,63,66,72,53|L|3|2|181|Germany|1a404
Jan Gyamerah|RB/RW|31|69|69|80,48,58,65,64,70,79,60|R|4|3|184|Ghana|31012
Florian Le Joncour|CB|31|69|69|57,38,42,41,70,76,69,71|L|2|2|193|France|03233
Amara Condé|DM/CM|29|69|69|62,59,67,71,64,68,79,58|R|4|3|173|Guinea|60012
Maurice Krattenmacher|AM/ST/CM|20|68|80|74,64,61,73,45,57,71,43|R|5|3|180|Germany|02212
Felix Keidel|LB/RB/LW|23|68|74|74,48,69,69,62,62,73,56|R|3|2|178|Germany|13512
Frederik Schmahl|CM/DM|23|67|74|64,59,67,68,57,67,70,55|R|3|3|183|Germany|13501
Cole Campbell|RW|20|67|75|82,57,59,71,26,42,57,40|L|3|4|170|United States|13503
David Mokwa|ST|22|67|74|68,67,49,65,28,58,55,66|L|3|3|181|France|51024
Luca Schnellbacher|ST|32|67|67|66,66,53,67,41,71,78,70|R|4|3|180|Germany|13134
Jason Ceka|RW|26|67|68|70,62,62,72,34,48,67,49|L|3|3|169|Germany|2a011
Noah Darvich|RW/AM/ST|19|67|78|76,63,60,73,34,58,70,43|L|4|4|184|Germany|23101
Luca Pfeiffer|ST/AM/CM|29|66|66|34,66,50,59,33,78,56,73|R|3|2|196|Germany|23133
Nicholas Mickelson|LB/RB/LW|27|66|67|72,33,52,62,61,70,76,57|R|4|2|185|Thailand|23012
Tim Boss|GK|33|64|64|48,27,44,18,15,67,40,8|R|3|1|186|Germany|13422
Filimon Gerezgiher|RW/LW/ST|26|63|64|76,58,58,65,36,61,52,50|L|3|3|183|Germany|54002
Raif Adam|RW/LW/AM|20|62|72|70,59,56,65,31,47,56,49|L|3|3|188|Germany|51011
Frank Lehmann|GK|37|61|61|34,30,56,34,20,65,40,9|R|3|1|193|Germany|12210
Elias Etringer|GK|18|60|72|46,26,55,22,11,60,40,18|R|3|1|181|Germany|02401
Luis Seifert|CB|22|58|63|56,32,42,46,60,57,43,58|R|3|2|185|Germany|02502`,
"SGE":`
Jonathan Burkardt|ST|26|82|83|80,83,67,81,44,76,79,75|R|4|3|181|Germany|12502
Ritsu Doan|RW/AM/RB|28|80|80|76,71,77,84,44,64,87,59|L|3|4|172|Japan|22503
Robin Koch|CB|30|79|79|62,44,62,65,80,82,77,83|R|4|2|192|Germany|12112
Noah Atubolu|GK|24|79|82|56,34,53,12,12,79,40,13|R|3|1|190|Germany|41014
Raphael Onyedika|DM/CM|25|78|81|73,64,69,72,75,84,87,63|R|3|2|184|Nigeria|54412
Can Uzun|AM/ST/CM|20|78|84|74,81,72,81,38,64,67,61|R|4|4|186|Turkey|22000
Mario Götze|CM/AM/RW|34|77|77|52,73,82,82,53,64,66,47|R|4|4|176|Germany|12203
Lilian Brassier|CB|26|76|77|66,37,63,69,76,76,71,76|L|2|2|186|France|69032
Ansgar Knauff|LW/AM/RW|24|76|78|88,71,69,76,57,64,76,48|R|3|3|180|Germany|41032
Elye Wahi|ST|23|76|80|88,75,64,76,31,65,61,67|R|4|4|181|Côte d'Ivoire|51013
Farès Chaïbi|AM/CM/LW|23|76|81|70,68,79,77,70,72,81,67|R|3|4|183|Algeria|33010
Michael Zetterer|GK|31|75|75|42,38,66,23,24,70,40,19|R|5|1|187|Germany|13202
Nnamdi Collins|CB/RB/RW|22|74|79|84,30,64,68,74,75,67,70|R|3|2|188|Germany|31112
Oscar Højlund|CM/DM|21|74|80|72,66,69,75,75,73,74,66|R|3|3|184|Denmark|0a502
Ayoube Amaimouni|RW|21|72|82|82,71,63,77,25,56,65,49|L|3|4|178|Morocco|33121
Noël Aséko|CM/DM/RW|20|72|83|70,61,67,74,68,67,73,61|R|3|2|178|Germany|61012
Kauã Santos|GK|23|71|78|38,26,50,14,6,64,40,10|R|1|1|196|Brazil|41011
Elias Baum|RB/RW|20|71|81|76,50,61,68,67,68,77,58|R|3|2|180|Germany|13203
Younes Ebnoutalib|ST/LW|22|70|75|76,68,53,68,24,71,69,67|R|3|3|191|Germany|32121
Keita Kosugi|LB/LW|20|69|81|82,40,56,67,65,61,68,48|L|2|3|172|Japan|23002
Jessic Ngankam|ST|26|68|69|80,67,59,69,27,74,70,60|R|4|3|184|Germany|41014
Love Arrhov|AM/LW/CM|18|65|77|70,59,59,66,50,59,67,47|R|3|3|178|Sweden|16201
Jeremiaha Maluze|CB/DM|21|64|74|68,32,55,40,63,71,63,61|R|3|2|181|Germany|51001
Malik Pimpong|ST/LW/RW|18|64|80|72,63,53,64,30,60,66,61|R|3|3|181|Denmark|51001
Otávio|CB/LB/DM|20|63|71|50,23,48,58,62,64,60,66|L|2|2|183|Brazil|41012
Jens Grahl|GK|37|63|63|44,28,40,18,20,74,40,13|R|2|1|192|Germany|2a013
Timmy Chandler|RB/RW|36|63|63|34,67,68,61,68,65,34,75|R|4|2|187|United States|31313
Amil Šiljević|GK|19|60|76|18,26,41,13,6,61,40,11|R|3|1|190|Bosnia and Herzegovina|12101
Julian Etse|CB|20|59|69|63,29,38,40,60,60,56,60|L|2|2|181|Germany|51001`,
"SCF":`
Matthias Ginter|CB|32|83|83|54,58,71,66,86,77,66,83|R|3|2|190|Germany|12503
Vincenzo Grifo|LW|33|79|79|66,74,81,80,43,66,79,47|R|2|4|180|Italy|13013
Philipp Lienhart|CB|30|79|79|64,28,59,64,80,77,68,82|R|3|2|189|Austria|12303
Jan-Niklas Beste|RW/LW/RB|27|77|78|76,67,78,78,61,62,78,41|L|3|3|175|Germany|1a511
Yuito Suzuki|AM/ST|24|77|80|86,68,71,79,48,57,82,46|R|4|3|175|Japan|22002
Igor Matanović|ST|23|77|81|66,74,56,68,35,84,78,83|R|4|2|194|Croatia|1a014
Mio Backhaus|GK|22|77|82|24,30,50,27,10,56,40,12|R|4|1|194|Germany|23021
Maximilian Eggestein|DM/CM|29|76|76|62,62,69,71,73,79,87,63|R|4|3|183|Germany|1a114
Philipp Treu|RB/LB/RW|25|76|79|78,46,68,78,68,67,92,48|R|3|3|172|Germany|03213
Lukas Kübler|RB/CB/DM|33|75|75|76,54,61,67,73,76,73,58|R|2|2|181|Germany|12213
Christian Günter|LB/LW|33|75|75|76,59,68,70,71,80,76,61|L|2|3|184|Germany|13213
Patrick Osterhage|DM/CM|26|74|75|74,56,62,68,76,73,78,64|L|3|3|186|Germany|23412
Yannik Engelhardt|DM/CM|25|74|76|78,51,65,64,73,78,91,62|R|3|2|184|Germany|12301
Florian Müller|GK|28|73|73|43,32,52,21,20,67,40,11|L|4|1|190|Germany|13513
Max Rosenfelder|CB/RB|23|73|79|80,30,56,67,75,67,59,72|R|3|3|186|Germany|13111
Derry Scherhant|LW/ST/AM|23|73|77|80,67,64,76,29,66,71,56|R|3|4|185|Germany|24113
Keisuke Gotō|ST/AM|21|72|82|68,72,52,67,30,68,66,71|R|3|2|191|Japan|1a002
Lucas Höler|ST/AM|32|72|72|65,71,56,63,51,79,80,78|R|2|2|184|Germany|1a213
Florent Muslija|AM/LW/CM|28|72|72|73,66,73,75,34,44,59,38|R|3|4|172|Kosovo|12111
Jordy Makengo|LB/LW|24|72|75|78,36,62,66,69,74,69,63|L|3|2|190|France|49011
Rihito Yamamoto|CM/DM|24|72|75|60,64,65,71,68,64,70,62|L|3|2|179|Japan|26102
Bruno Ogbus|CB/RB|20|72|81|80,27,55,65,72,70,60,70|R|3|2|185|Switzerland|59004
Berkay Yilmaz|LB/CM/LW|21|72|80|75,35,61,70,67,62,80,58|L|3|2|178|Turkey|22011
Cyriaque Irié|RW/ST|21|70|82|85,62,62,71,27,70,75,44|L|2|3|185|Burkina Faso|55014
Anthony Jung|CB|34|70|70|53,56,59,60,71,72,60,66|L|3|2|185|Germany|13034
Jannik Huth|GK|32|69|69|60,36,56,23,22,63,40,10|R|4|1|185|Germany|12334
Karl Steinmann|RB/LB/RW|20|63|72|64,41,56,59,62,61,53,58|R|4|2|186|Germany|13302
Rouven Tarnutzer|CM/DM|19|60|72|62,44,59,61,56,55,57,59|R|3|2|184|Switzerland|1a402`,
"HSV":`
Daniel Heuer Fernandes|GK|33|79|79|41,37,66,24,12,72,40,10|R|4|1|188|Portugal|12112
Fábio Vieira|AM/RW/CM|26|78|79|75,74,79,79,57,57,75,46|L|3|3|173|Portugal|1a010
Zakaria El Ouahdi|RB/RW/CM|24|78|80|82,66,71,78,69,72,91,40|R|3|3|172|Morocco|22012
Albert Sambi Lokonga|CM/DM|26|77|78|67,67,75,77,70,72,77,74|R|3|3|183|Belgium|61011
Miro Muheim|LB/LW|28|75|75|76,66,73,73,71,73,84,59|L|3|3|181|Switzerland|12412
Sebastiaan Bornauw|CB|27|75|76|64,45,61,57,75,73,53,80|R|3|2|191|Belgium|1a502
Nicolás Capaldo|CB/DM/RB|27|75|76|82,68,68,73,75,77,78,59|R|2|3|177|Argentina|1a102
Nicolai Remberg|DM/CM|26|75|76|66,59,65,71,74,85,86,71|R|3|2|187|Germany|13204
Jean-Luc Dompé|LW|30|74|74|81,71,72,78,38,54,69,36|R|3|4|170|France|61012
Jordan Torunarigha|CB|28|74|74|79,39,60,63,73,81,72,76|L|2|2|191|Nigeria|69021
Terem Moffi|ST/RW|27|73|74|80,72,54,68,25,72,53,73|L|3|2|188|Nigeria|61034
Albert Grønbæk|AM/CM/LW|25|73|76|74,67,72,76,62,66,67,55|R|3|4|181|Denmark|13500
David Møller Wolfe|LB/LW|24|73|77|75,53,66,69,67,73,78,60|L|2|2|185|Norway|03402
Bilal Nadir|CM/AM|22|73|81|56,64,69,75,61,66,69,53|L|3|3|179|Morocco|22020
Martin Adeline|CM/AM/ST|22|73|79|68,67,70,73,62,66,84,47|R|4|3|180|France|13010
Warmed Omari|CB|26|72|73|72,34,57,61,72,74,68,73|R|3|2|188|Comoros|41001
Yussuf Poulsen|ST|32|71|71|65,67,66,69,58,76,65,80|R|3|3|192|Denmark|34113
Sander Tangvik|GK|23|71|75|57,32,50,21,15,61,40,12|R|2|1|193|Norway|03501
Bakery Jatta|RW/RB|28|70|70|84,66,66,66,47,73,72,58|R|3|3|184|Gambia|64012
Immanuël Pherai|AM/CM/DM|25|69|71|81,58,65,73,38,50,61,42|R|3|4|175|Suriname|22023
Kofi Jeremy Amoako|DM/CM|21|69|81|72,49,60,70,67,68,72,61|R|3|2|186|Germany|61001
Patson Daka|ST|27|68|69|86,66,58,69,26,64,65,62|R|3|3|183|Zambia|54001
Otto Stange|ST/LW|19|66|84|76,66,53,66,22,64,66,62|R|3|3|187|Germany|13112
Alexander Røssing-Lelesiit|LW/RW|19|63|76|75,55,55,67,23,44,57,32|R|3|4|184|Norway|34000
Joel Agyekum|CB|21|60|72|55,29,46,39,62,64,64,60|L|3|2|190|Germany|59031
Shafiq Nandja|CB|19|59|72|54,33,39,41,60,61,52,62|R|2|2|186|Germany|51011
Fernando Dickes|GK|18|57|72|34,24,42,20,20,56,40,12|L|3|1|193|Germany|1a203`,
"TSG":`
Oliver Baumann|GK|36|84|84|39,36,58,18,15,69,40,16|R|2|1|187|Germany|1a312
Andrej Kramarić|AM/ST/CM|35|81|81|67,83,78,84,33,72,82,69|R|4|4|177|Croatia|12232
Vladimír Coufal|RB/RW|33|80|80|72,57,74,74,77,78,91,73|R|3|3|175|Czech Republic|10414
Fisnik Asllani|ST/AM|23|79|83|66,80,65,78,29,76,82,76|R|4|3|191|Kosovo|13301
Leon Avdullahu|DM/CM|22|79|84|69,61,79,78,72,75,90,60|R|4|2|185|Kosovo|12012
Ozan Kabak|CB|26|78|79|68,37,59,66,76,80,65,80|R|3|2|186|Turkey|2a013
Wouter Burger|CM/DM|25|78|80|71,68,77,75,76,83,90,72|L|4|3|191|Holland|0a402
Patrick Wimmer|LW/AM/LB|25|77|79|80,69,71,81,49,72,77,44|R|4|5|181|Austria|16402
Tim Lemperle|ST/RW|24|77|79|81,75,67,76,40,76,79,69|R|3|3|187|Germany|11111
Adam Hložek|ST/RW/AM|24|76|78|76,77,72,77,30,78,73,70|R|4|3|188|Czech Republic|03103
Albian Hajdari|CB/LB|23|76|80|60,32,56,55,77,79,71,73|L|3|2|189|Kosovo|13012
Alexander Prass|LB/LW/CM|25|76|79|75,67,74,76,71,76,82,67|L|2|3|180|Austria|03201
Robin Hranáč|CB|26|76|77|70,38,52,53,76,78,68,80|R|2|2|189|Czech Republic|12113
Bernardo|LB/CB|31|75|75|66,53,63,68,75,76,77,73|L|3|3|186|Brazil|44011
Koki Machida|CB|28|75|75|72,40,60,56,75,77,66,76|L|3|2|190|Japan|23021
Valentin Gendrey|RB/RW|26|74|75|74,37,60,67,72,72,75,60|R|2|3|179|France|22112
Adam Daghim|RW/ST/AM|20|74|81|92,67,64,74,51,72,81,56|L|4|3|186|Denmark|22002
Mats Rots|LB/CM|20|74|81|80,60,71,73,67,75,88,61|L|3|3|191|Holland|0a710
Nathan De Cat|DM/CM|18|71|82|58,50,67,67,68,68,72,65|R|3|2|192|Belgium|03502
Dennis Geiger|DM/CM|28|71|71|55,53,72,76,63,56,56,29|R|3|3|173|Germany|13412
Bambasé Conté|AM/ST|23|70|75|75,64,64,72,34,61,80,49|R|4|3|181|Germany|41112
Cajetan Lenz|DM/CM|20|69|80|60,54,64,65,67,71,69,64|R|3|2|190|Germany|1a111
Max Moerstedt|ST|20|69|77|64,67,50,63,30,63,60,74|R|3|3|194|Germany|0a400
Luca Philipp|GK|25|68|71|26,26,45,10,6,50,40,12|R|2|1|192|Germany|1a312
Sean Dulić|CB|21|66|77|72,25,47,56,64,76,67,62|R|4|2|187|Germany|12122
Luis Engelns|CM/DM|19|65|75|60,53,62,65,59,61,67,60|R|3|2|188|Germany|1a300
Lúkas Petersson|GK|22|65|71|34,26,44,12,8,66,40,18|R|2|1|195|Iceland|0a414
Natnael Abraha|RB/CB/RW|18|59|70|64,26,48,49,58,57,62,54|R|2|2|183|Germany|31011
Tristan Spranger|CB|18|57|75|64,26,34,40,57,61,56,57|L|3|2|191|Germany|44011`,
"KOE":`
Saïd El Mala|LW/ST/AM|19|78|89|89,78,68,84,41,67,65,49|R|3|4|187|Germany|12112
Marvin Schwäbe|GK|31|78|78|46,36,65,30,21,70,40,15|R|3|1|190|Germany|3a513
Ellyes Skhiri|DM/CM|31|76|76|62,72,71,74,75,74,83,75|R|3|3|185|Tunisia|23011
Ragnar Ache|ST|28|76|76|77,75,53,68,29,78,70,82|R|3|3|183|Germany|61513
Thijs Dallinga|ST/AM|25|75|77|66,74,67,72,38,64,64,75|R|4|2|190|Holland|02213
Mikey Moore|LW/AM/CM|18|74|84|76,68,72,77,35,54,65,51|R|4|3|180|England|13102
Alessio Castro-Montes|RW/LW/RB|29|74|74|70,69,74,74,70,69,76,66|R|4|3|175|Belgium|13301
Marius Bülter|ST/LW/AM|33|74|74|70,77,67,70,48,76,76,64|R|3|3|188|Germany|12403
Ísak Bergmann|CM/AM/DM|23|74|77|72,64,74,74,63,71,86,45|L|3|3|184|Iceland|12301
Gideon Mensah|LB/LW|28|74|74|76,57,65,72,69,67,79,63|L|2|3|178|Ghana|65010
Tom Krauß|DM/CM|25|74|76|74,65,65,71,72,78,78,64|R|3|2|183|Germany|2a312
Sebastian Sebulonsen|RB/RW/CB|26|74|75|82,66,65,69,70,77,86,64|R|2|2|187|Norway|1a401
Ron-Robert Zieler|GK|37|73|73|48,31,47,17,20,55,40,13|R|3|1|187|Germany|1a412
Luca Waldschmidt|AM/ST/RW|30|73|73|70,78,68,74,29,59,67,56|L|2|3|181|Germany|23212
Linton Maina|LW/ST/AM|27|73|74|87,62,66,73,30,56,77,44|R|4|3|173|Germany|31012
Jahmai Simpson-Pusey|CB|20|72|80|66,28,59,65,72,70,61,67|R|3|2|187|England|49002
Timo Hübers|CB|30|72|72|61,40,56,57,72,70,53,74|R|3|2|190|Germany|12502
Jan Thielmann|RW/RB|24|72|76|78,69,66,72,55,67,82,60|R|3|3|178|Germany|02112
Joël Schmied|CB|27|72|73|71,33,43,43,73,73,61,76|R|2|2|188|Switzerland|13403
Luka Lochoshvili|CB|28|71|71|46,28,40,49,71,82,72,70|L|2|2|191|Georgia|12112
Rav van den Berg|CB|22|71|76|71,35,52,61,71,71,68,67|R|3|2|190|Holland|03310
Julian Pauli|CB|21|68|76|66,26,51,50,68,70,65,61|R|3|2|190|Germany|13203
Imad Rondić|ST|27|66|67|58,65,47,61,28,72,61,70|L|3|2|190|Bosnia and Herzegovina|13612
Paul Okon-Engstler|DM/CM|21|65|72|64,39,58,58,60,63,63,44|L|2|2|183|Australia|13001
Elias Bakatukanda|CB|22|65|71|60,25,41,41,65,64,36,69|R|4|2|193|Congo DR|59000
Youssoupha Niang|RW/ST|20|64|71|80,61,57,66,28,54,50,55|R|3|3|185|Germany|44011
Reigan Heskey|LW/RW|18|63|78|78,55,57,66,23,59,55,33|R|3|3|181|England|51001
Fayssal Harchaoui|DM/CM|20|62|71|63,36,55,63,59,55,52,44|R|3|2|175|Germany|23011
Martin James|GK|18|61|79|36,27,41,15,9,60,40,13|R|3|1|181|France|51001`,
"RBL":`
Willi Orbán|CB|33|83|83|53,40,56,56,86,83,74,86|R|3|2|186|Hungary|2a214
David Raum|LB/LW|28|83|83|84,62,82,81,76,79,85,64|L|2|3|181|Germany|12414
Christoph Baumgartner|AM/CM/ST|27|82|83|74,79,77,83,57,68,87,75|R|3|4|180|Austria|1a213
Nicolas Seiwald|DM/CM/CB|25|81|83|78,62,77,74,80,79,86,65|R|3|2|180|Austria|0a304
Castello Lukeba|CB/LB|23|81|84|78,43,70,74,82,76,69,82|L|2|2|183|France|59004
Christopher Nkunku|ST/AM|28|80|80|75,83,79,82,41,56,56,69|R|3|4|177|France|41023
Ridle Baku|RB/RW/CM|28|79|79|84,72,75,80,75,76,83,50|R|4|3|176|Germany|51014
Rômulo|ST/AM|24|78|80|72,78,69,77,37,81,85,81|R|3|3|193|Brazil|13011
Benjamin Henrichs|RB/RW/LB|29|78|78|68,54,75,76,77,70,65,66|R|4|3|185|Germany|31013
Maarten Vandevoordt|GK|24|78|81|56,34,68,29,11,62,40,16|R|3|1|192|Belgium|13311
Antonio Nusa|LW/AM/CM|21|78|86|86,73,70,85,42,64,77,45|R|3|5|183|Norway|31102
Rocco Reitz|CM/DM|24|77|79|72,70,74,78,77,72,90,68|R|4|3|176|Germany|02312
Neil El Aynaoui|CM/DM|25|77|79|64,63,76,76,72,75,82,69|R|3|3|185|Morocco|1a312
Brajan Gruda|AM/RW/CM|22|77|82|83,72,74,82,32,64,70,51|L|3|4|178|Germany|03311
Eljif Elmas|AM/CM|26|76|77|68,70,73,79,65,69,76,60|R|4|4|184|North Macedonia|13113
Maxime Estève|CB|24|76|79|74,40,57,63,76,79,77,72|L|3|2|193|France|23412
Johan Bakayoko|RW|23|76|81|80,72,69,80,33,63,70,58|L|3|4|179|Belgium|61013
Assan Ouédraogo|CM/AM/DM|20|76|83|82,72,76,82,59,71,68,68|R|4|4|191|Germany|41113
Lukas Klostermann|CB/RB|30|75|75|76,49,62,67,75,72,62,74|R|3|2|189|Germany|12504
Conrad Harder|ST|21|75|84|78,76,66,72,30,81,82,76|L|3|3|185|Denmark|03600
Ørjan Nyland|GK|35|74|74|45,34,54,24,17,70,40,13|R|4|1|192|Norway|12411
Ezechiel Banzuzi|CM/DM/AM|21|73|83|69,63,69,71,66,74,74,72|R|3|2|191|Holland|54011
Max Finkgräfe|LB/LW/CM|22|72|78|75,54,67,75,67,68,68,57|L|3|3|183|Germany|13112
Andrija Maksimović|RW/AM/CM|19|71|88|70,70,72,70,37,58,67,40|L|3|4|181|Serbia|03100
Tidiam Gomis|LW/RW/ST|19|71|83|82,63,62,73,33,58,66,35|R|3|4|183|France|34121
Marc Guiu|ST|20|71|83|71,70,55,69,36,72,58,70|R|4|3|187|Spain|16112
Abdoul Koné|CB/RB|21|69|81|82,43,56,59,67,78,72,73|R|3|2|191|France|54021
Leopold Zingerle|GK|32|69|69|42,28,47,14,11,54,40,10|R|3|1|181|Germany|10412
Ayodele Thomas|LW/ST|19|64|74|78,62,57,67,35,54,52,50|R|4|3|188|Holland|22001`,
"B04":`
Aleix García|CM/DM/AM|29|84|84|76,75,85,85,75,69,81,51|R|4|3|173|Spain|2a212
Exequiel Palacios|CM/DM|27|83|84|62,76,79,82,81,71,68,67|R|4|3|178|Argentina|13011
Patrik Schick|ST|30|83|83|70,83,71,81,38,78,71,88|L|3|3|191|Czech Republic|13313
Moussa Diaby|RW/LW|27|82|82|94,69,76,85,44,59,81,41|L|3|4|170|France|61012
Edmond Tapsoba|CB|27|82|83|74,58,73,72,82,80,74,84|R|4|2|192|Burkina Faso|61032
Miguel Gutiérrez|LB/LW|25|80|82|80,71,79,78,76,67,73,68|L|3|2|180|Spain|12012
Ibrahim Maza|AM/CM/DM|20|80|84|74,69,77,85,64,66,83,52|R|4|4|180|Algeria|32001
Facundo Medina|CB/LB|27|79|80|72,44,70,72,79,81,78,74|L|3|3|184|Argentina|12312
Malik Tillman|AM/CM/LW|24|79|81|68,77,77,80,67,76,76,74|R|3|4|187|United States|31013
Robert Andrich|CB/DM/CM|31|78|78|56,72,75,67,77,81,67,79|R|4|2|186|Germany|12223
Nathan Tella|RW/ST/AM|27|78|79|90,74,71,80,46,60,78,58|R|3|3|173|Nigeria|54012
Afonso Moreira|LW|21|78|84|90,71,70,78,50,70,87,61|R|3|3|176|Portugal|22102
Christian Kofane|ST|20|77|84|80,76,62,73,33,74,64,76|R|3|3|189|Cameroon|51000
Mark Flekken|GK|33|77|77|32,38,68,23,15,72,40,11|R|4|1|195|Holland|10212
Martin Terrier|AM/LW/ST|29|77|77|74,77,75,78,36,71,73,75|R|3|3|184|France|12110
Loïc Badé|CB|26|77|78|60,45,57,67,77,78,65,77|R|3|2|191|France|44013
Jarell Quansah|CB/RB|23|77|83|80,48,62,69,77,76,64,78|R|3|2|190|England|34111
Jonas Hofmann|AM/CM|34|76|76|60,75,77,78,64,68,73,48|R|4|3|176|Germany|23412
Victor Boniface|ST/AM|25|76|79|55,78,65,77,38,76,53,76|R|3|4|190|Nigeria|69024
Ezequiel Fernández|DM/CM|24|75|78|60,47,67,72,73,78,78,60|L|5|2|178|Argentina|31013
Janis Blaswich|GK|35|74|74|42,31,48,25,10,74,40,15|R|3|1|193|Germany|23113
Lucas Vázquez|RB/RW|35|74|74|62,73,79,79,70,65,78,58|R|4|4|173|Spain|13002
Eliesse Ben Seghir|AM/LW/CM|21|74|81|74,72,71,78,28,61,69,55|R|3|4|178|Morocco|22402
Arthur|RW/RB|23|73|80|84,46,69,75,65,58,68,60|R|3|4|174|Brazil|22012
Tim Oermann|CB/RB/DM|22|72|78|76,34,55,62,72,76,75,72|R|2|2|187|Germany|13101
Montrell Culbreath|RW/AM/RB|18|70|83|82,59,63,74,50,49,65,44|R|3|3|172|Germany|24401
Kennet Eichhorn|DM/CM|17|68|80|62,49,63,71,65,62,64,55|R|3|3|186|Germany|0a401
Axel Tape|CB|18|67|82|71,42,59,65,69,59,56,64|R|3|3|181|France|54003
Niklas Lomb|GK|33|66|66|38,32,45,17,16,68,40,15|R|3|1|186|Germany|00413`,
"M05":`
Kaishū Sano|DM/CM|25|81|83|80,59,68,81,83,76,91,77|R|4|3|176|Japan|1a103
Nadiem Amiri|CM/AM|29|80|80|68,80,83,82,61,73,78,42|R|3|4|180|Germany|13012
Stefan Posch|CB/RB/RW|29|77|77|70,55,68,67,79,74,70,79|R|3|2|190|Austria|1a413
Robin Zentner|GK|31|77|77|62,29,44,14,17,83,40,18|R|3|1|194|Germany|16514
Anthony Caci|RB/RW|29|77|77|71,56,72,72,74,75,84,72|R|5|3|185|France|03012
Paul Nebel|AM/CM|23|77|83|76,74,72,81,49,60,90,39|R|4|4|169|Germany|12012
Lee Jae Sung|CM/AM/DM|33|76|76|65,71,73,78,66,66,85,81|L|3|3|181|Korea Republic|1a002
Eric Martel|DM/CB/CM|24|76|79|58,51,64,70,76,82,85,70|R|3|2|188|Germany|12202
Danny da Costa|CB/RB/RW|33|75|75|78,56,64,68,75,78,75,69|R|3|3|187|Germany|61014
Dominik Kohr|CB/DM/CM|32|75|75|72,63,60,69,74,81,76,68|R|3|2|183|Germany|12113
Phillipp Mwene|LB/LW/RW|32|75|75|76,55,69,75,69,69,86,44|R|4|3|172|Austria|31012
Phillip Tietz|ST|29|75|75|52,76,57,68,34,83,74,80|R|3|3|190|Germany|12524
Benedict Hollerbach|ST/AM|25|75|77|83,76,66,79,28,76,86,63|R|4|4|180|Germany|12534
Sheraldo Becker|ST/LW/RW|31|74|74|88,72,69,76,35,71,72,65|R|4|3|180|Suriname|51013
Stefan Bell|CB|34|73|73|42,38,52,48,76,71,43,80|R|2|2|192|Germany|13333
Alexander Schwolow|GK|34|73|73|38,32,50,20,16,67,40,12|R|3|1|190|Germany|13402
Silvan Widmer|RB/LB/RW|33|73|73|74,62,69,71,72,72,67,72|R|3|3|183|Switzerland|12413
Andreas Hanche-Olsen|CB|29|73|73|70,38,55,63,73,78,68,75|R|3|2|185|Norway|00312
Silas|ST/RW|27|73|74|78,68,60,78,49,70,64,65|R|2|5|189|Congo DR|64012
Lennard Maloney|DM/CB/CM|26|72|73|60,44,56,60,74,84,82,70|R|2|2|187|United States|13514
Kacper Potulski|CB|18|71|84|67,29,47,53,71,74,61,72|R|4|2|195|Poland|0a402
Ransford-Yeboah Königsdörffer|ST/RW|24|71|74|87,68,64,73,42,66,82,68|R|3|3|181|Ghana|31013
William Bøving|ST/AM/LW|23|71|76|78,69,66,75,32,63,74,64|R|4|4|178|Denmark|1a312
Sota Kawasaki|CM/RB/DM|25|71|75|71,62,65,75,61,63,83,59|R|4|3|172|Japan|2a003
Fabio Gruber|CB|23|70|75|62,36,53,54,70,71,66,66|R|3|2|188|Peru|12103
Otto Ruoppi|AM/RW/CM|20|66|73|76,53,64,70,41,58,68,50|R|3|3|181|Finland|02501
Alynho Haidara|ST|18|62|75|67,62,47,61,23,67,53,62|R|3|2|181|Côte d'Ivoire|61001
Rael Nakuzola|LB|19|60|76|64,41,50,56,58,66,58,57|L|2|2|181|Germany|61001
Maximilian Kinzig|GK|22|59|65|33,24,36,14,8,45,40,11|R|3|1|181|Germany|02402`,
"BMG":`
Tim Kleindienst|ST|30|80|80|63,80,62,70,44,86,84,90|L|5|2|194|Germany|13112
Moritz Nicolas|GK|28|79|79|22,34,62,14,10,74,40,16|R|2|1|193|Germany|03413
Franck Honorat|RW/ST/AM|29|78|78|82,75,77,76,54,63,82,59|R|3|4|180|France|12011
Kevin Diks|CB/LB/RB|29|77|77|79,67,70,72,77,78,76,73|R|4|3|181|Indonesia|2a013
Robin Hack|LW/ST/AM|27|77|78|77,76,71,80,33,60,79,49|R|4|4|178|Germany|13512
Ko Itakura|CB/DM/CM|29|76|76|66,56,62,73,76,75,69,74|R|4|3|188|Japan|26302
Nicolas Kühn|RW|26|76|77|90,71,68,80,47,63,65,53|L|4|4|175|Germany|1a133
Daniel Batz|GK|35|75|75|34,30,52,21,30,61,40,20|R|3|1|191|Germany|1a434
Philipp Sander|CB/DM/CM|28|75|75|70,67,73,74,77,72,76,72|R|3|2|185|Germany|1a312
Jens Castrop|LW/RB/CM|23|75|81|80,66,71,77,66,71,79,54|R|3|3|177|Korea Republic|1a012
Kevin Stöger|AM/CM/LW|32|74|74|51,72,79,76,64,61,66,45|L|3|3|175|Austria|22313
Joe Scally|RB/CB/RW|23|74|79|79,54,60,69,73,77,85,64|R|3|2|184|United States|23113
Enzo Leopold|CM/DM|26|74|75|68,60,73,76,65,70,92,49|R|3|3|174|Germany|12314
Isac Lidberg|ST|27|73|74|79,71,58,69,40,81,85,68|R|4|3|187|Sweden|02513
Florian Neuhaus|CM/AM/DM|29|73|73|60,69,74,72,65,67,66,55|R|3|4|185|Germany|13332
Yukhym Konoplia|RB/RW/LB|26|73|74|82,47,71,69,66,71,72,65|R|2|2|180|Ukraine|12722
Shuto Machino|ST/AM/LW|26|72|73|76,73,67,72,40,71,74,69|R|4|3|185|Japan|22003
Lukas Ullrich|LB/LW|22|72|77|68,56,63,72,71,70,75,64|L|2|2|180|Germany|13112
Hugo Bolin|LW/RW/CM|23|72|77|74,71,65,76,46,58,74,50|R|3|3|179|Sweden|13200
Wael Mohya|AM/ST|17|71|90|72,65,64,78,38,38,58,39|R|4|4|176|Germany|32011
Zento Uno|DM/CM|22|71|78|66,39,62,70,71,66,76,61|R|3|2|176|Japan|1a002
Tomáš Čvančara|ST/RW|25|71|74|78,69,64,68,33,77,65,74|R|3|2|190|Czech Republic|13113
David Herold|LB/LW|23|71|77|68,37,62,68,67,74,91,49|L|2|3|185|Germany|03512
Daiki Hashioka|RB/CB/RW|27|70|71|68,59,65,68,65,76,89,65|R|3|3|181|Japan|2a001
Fabio Chiarodia|CB|21|70|81|65,33,50,58,72,68,56,67|L|2|2|186|Italy|23112
Jan Olschowsky|GK|24|67|69|20,28,47,11,18,42,40,13|R|3|1|184|Germany|13303
Tobias Sippel|GK|38|64|64|46,34,54,16,12,65,41,13|R|2|1|183|Germany|13233
Fritz Fleck|RW/AM|19|63|75|68,59,59,68,35,45,56,50|L|2|3|170|Germany|0a502
Jan Leszczyński|CB|19|62|73|56,38,50,54,62,66,61,64|R|3|2|191|Poland|13201`,
"FCB":`
Harry Kane|ST|33|90|90|62,94,83,82,49,83,76,89|R|4|3|188|England|12413
Michael Olise|RW/AM|24|90|91|83,82,89,91,47,69,86,43|L|3|5|180|France|55013
Joshua Kimmich|DM/CM/RB|31|88|88|72,73,90,84,81,79,92,72|R|4|3|177|Germany|1a413
Luis Díaz|LW/ST|29|88|88|82,82,83,87,44,74,84,66|R|3|4|180|Colombia|31011
Jonathan Tah|CB|30|87|87|61,38,60,63,87,86,76,89|R|3|2|195|Germany|51024
Dayot Upamecano|CB|27|87|88|80,45,65,75,86,83,73,83|R|3|3|186|France|60034
Jamal Musiala|AM/LW|23|87|91|80,81,79,90,62,65,73,75|R|4|5|186|Germany|44101
Konrad Laimer|RB/LB/DM|29|85|85|86,69,78,77,81,77,84,68|R|3|3|180|Austria|13531
Serge Gnabry|AM/LW/ST|31|83|83|77,83,79,84,43,65,66,42|R|4|4|176|Germany|49024
Kim Min Jae|CB|29|83|83|73,32,58,63,84,82,74,80|R|3|2|190|Korea Republic|22003
Ismael Saibari|AM/CM/ST|25|83|85|82,78,77,83,55,82,90,67|R|4|4|185|Morocco|21033
Aleksandar Pavlović|DM/CM|22|83|86|66,68,82,82,79,79,85,73|R|4|3|188|Germany|22011
Palhinha|DM/CM|31|82|82|50,68,74,72,83,84,77,82|R|4|2|190|Portugal|23112
Alphonso Davies|LB/LW|25|82|84|93,66,78,84,74,76,77,74|L|3|4|185|Canada|69002
Manuel Neuer|GK|40|81|81|32,39,74,37,17,80,43,25|R|4|1|193|Germany|22413
Nathaniel Brown|LB/LW|23|81|85|90,60,76,83,73,59,84,43|L|3|4|176|Germany|33010
Josip Stanišić|RB/CB/LB|26|80|81|75,46,69,71,81,75,72,78|R|4|2|187|Croatia|03411
Tom Bischof|CM/DM/LB|21|79|86|58,72,80,80,67,68,79,54|L|3|3|180|Germany|13112
Jonas Urbig|GK|22|79|83|32,34,66,14,8,51,40,13|R|4|1|189|Germany|13203
Hiroki Ito|CB/LB|27|78|79|74,57,71,72,80,72,59,74|L|3|2|188|Japan|1a303
Lennart Karl|RW/AM/CM|18|77|86|74,73,73,84,34,43,69,39|L|2|4|168|Germany|03313
Bryan Zaragoza|LW/AM/CM|24|77|80|82,72,72,82,30,44,61,42|R|4|4|164|Spain|0a322
Sacha Boey|RB/RW|25|75|77|70,55,66,74,75,76,71,63|R|3|3|178|France|34613
Arijon Ibrahimović|LW/RW|20|75|84|84,68,71,77,30,58,85,64|R|3|3|176|Germany|02111
Sven Ulreich|GK|37|73|73|40,30,48,18,16,63,40,8|R|2|1|192|Germany|22113
Felipe Chávez|CM/AM/DM|19|64|74|62,51,63,67,55,53,56,53|L|4|2|177|Peru|13202
Bara Sapoko Ndiaye|CM/DM|18|64|78|80,55,61,70,62,57,45,55|R|3|3|181|Senegal|61003
Santos Daiber|DM/CM|19|59|70|57,49,58,59,58,47,50,56|R|3|2|185|Portugal|13020
Maycon Cardozo|RW/LW|17|59|77|66,52,55,67,35,37,49,48|R|3|3|165|Brazil|32011`,
"SCP":`
Felix Götze|CB/DM|28|72|72|68,51,64,67,72,73,74,68|R|2|3|185|Germany|1a512
Raphael Obermair|LW/RW/RB|30|72|72|83,64,67,71,65,71,85,56|R|4|3|181|Philippines|23012
Rayan Philippe|ST/RW/AM|25|72|75|85,70,58,73,22,66,81,65|L|2|3|181|France|26013
Marvin Pieringer|ST/AM/CM|26|72|73|57,71,59,70,35,79,77,76|R|3|3|191|Germany|2a122
Laurin Curda|RW/RB/CB|24|72|74|82,58,70,66,68,84,86,70|R|3|3|185|Germany|13313
Laurin Ulrich|CM/AM/LW|21|71|80|70,61,69,74,60,64,81,53|R|4|4|180|Germany|13012
Tjark Scheller|CB/CM/DM|24|71|73|58,36,53,54,71,74,69,72|R|3|2|192|Germany|0a512
Oliver Batista Meier|AM/LW/ST|25|70|73|74,66,68,75,32,54,73,51|R|3|3|178|Germany|33132
Santiago Castañeda|DM/CM|21|70|77|66,49,65,68,67,68,84,62|R|4|2|188|United States|21000
Nahuel Noll|GK|23|69|76|58,32,54,14,7,49,40,12|R|4|1|191|Germany|13104
Mattes Hansen|CB/DM/CM|22|69|75|63,40,63,63,69,70,69,66|R|3|2|183|Germany|03502
Steffen Tigges|ST|28|68|68|58,66,57,56,45,80,68,73|L|3|2|193|Germany|22503
Sebastian Klaas|CM/AM|28|68|68|74,62,69,70,49,53,75,40|R|3|3|180|Germany|13410
Gabriel Vidović|LW/AM|22|68|75|68,67,61,74,26,54,64,48|R|3|4|180|Croatia|12213
Jano ter Horst|RB/CB|24|68|70|73,37,54,61,67,68,74,68|R|3|2|181|Germany|03313
Deniz Zeitler|ST/LW/AM|19|68|82|75,68,56,69,40,56,59,63|R|4|3|181|Germany|2a002
Luka Đurić|CM/DM/AM|23|67|71|60,58,65,66,58,61,65,55|R|3|3|181|Bosnia and Herzegovina|13212
Nyamekye Awortwie-Grant|CB|25|67|70|74,27,41,48,66,76,74,65|R|3|2|193|Germany|31001
Ruben Müller|AM/LW/ST|20|67|74|76,57,65,66,55,54,63,41|R|3|3|179|Germany|14202
Sven Michel|ST/LW/AM|36|67|67|66,69,63,70,33,69,68,53|L|3|3|177|Germany|10514
Tom Baack|CM/DM/CB|27|67|68|64,57,62,64,65,76,86,57|R|4|2|183|Germany|12123
Marcel Hoffmeier|CB/LB/LW|27|67|68|76,44,61,65,66,73,78,64|R|3|2|181|Germany|13313
Nick Bätzner|AM/RW/CM|26|67|68|68,60,70,70,53,59,70,37|R|4|3|175|Germany|12401
Stefano Marino|ST|22|67|73|74,64,49,68,23,65,69,66|R|4|3|186|Germany|11102
Timur Gayret|CM/AM/RW|27|67|68|70,58,63,71,55,62,81,39|L|3|4|176|Germany|23011
Jonah Sticker|LB/CB/RB|22|66|73|72,30,61,66,61,63,62,60|R|2|2|181|Germany|16112
Clemens Lippmann|RB/RW/LB|20|65|76|82,33,52,63,58,67,82,49|R|3|2|183|Germany|12502
Tristan Zobel|CB|22|65|71|58,27,41,48,65,74,74,62|L|3|2|194|Germany|02012
Markus Schubert|GK|28|65|65|38,28,54,26,13,56,40,10|R|3|1|187|Germany|02403`,
"S04":`
Edin Džeko|ST|40|78|78|46,81,73,76,40,75,68,86|R|5|3|193|Bosnia and Herzegovina|12111
Robin Gosens|LB|32|78|78|68,73,72,74,76,75,84,78|L|3|3|183|Germany|12312
Loris Karius|GK|33|74|74|54,36,54,20,18,75,40,14|R|3|1|189|Germany|16534
Kenan Karaman|AM/ST/CM|32|74|74|73,73,70,75,32,74,82,73|R|3|3|189|Turkey|23113
Maximilian Wöber|CB/LB|28|73|73|54,52,66,64,73,70,51,74|L|2|2|188|Austria|13213
Dejan Ljubičić|CM/AM/RW|28|73|73|68,68,70,73,69,76,80,66|R|4|3|187|Austria|3a311
Soufiane El-Faouzi|CM/DM/AM|24|73|76|74,61,69,75,67,72,94,45|R|4|3|177|Germany|1a113
Hasan Kuruçay|CB|28|72|72|64,49,55,55,70,80,76,70|R|4|2|188|Turkey|12133
Moussa Sylla|ST|26|72|73|85,71,59,72,25,67,76,66|R|3|3|181|Mali|51032
Nikola Katić|CB|29|72|72|57,35,46,53,70,86,82,72|R|2|2|194|Bosnia and Herzegovina|12113
Junior Dina Ebimbe|LW/RW|25|72|75|80,64,69,73,69,74,66,59|R|3|3|184|Cameroon|69013
Adil Aouchiche|AM/LW/CM|24|72|76|76,65,71,76,54,57,63,58|R|3|4|181|Algeria|22311
Timo Becker|RB/CB/RW|29|72|72|74,58,60,65,71,79,79,71|R|3|2|190|Germany|13513
Ron Schallenberg|DM/CM/CB|27|71|72|66,49,59,63,68,75,90,66|R|3|2|185|Germany|12132
Kevin Müller|GK|35|70|70|48,31,50,18,12,76,40,13|R|2|1|190|Germany|11114
Junior Adamu|ST|25|70|73|78,70,55,70,26,61,68,67|R|3|3|183|Austria|59003
Mertcan Ayhan|CB|19|69|80|71,54,64,63,68,71,65,67|R|3|2|190|Turkey|24011
Finn Porath|RW/LW/LB|29|69|69|76,63,66,71,63,68,75,58|R|4|3|180|Germany|03512
Satoshi Tanaka|DM/CB/CM|23|69|74|70,57,65,69,66,67,66,62|L|4|2|174|Japan|22012
Vitalie Becker|LB/LW|21|68|80|76,59,66,65,61,65,77,50|L|3|2|179|Germany|03301
Tomáš Kalas|CB|33|68|68|64,47,52,54,66,74,67,67|R|3|2|184|Czech Republic|02424
Bryan Lasme|ST/RW|27|67|68|90,64,53,62,24,75,68,59|R|3|3|194|France|61014
Adrian Gantenbein|RB/RW|25|67|69|77,48,59,64,60,71,80,54|R|3|2|183|Switzerland|1a113
Christian Gomis|ST/AM/CM|25|66|69|92,65,52,65,31,68,62,55|R|2|2|184|Senegal|61013
Janik Bachmann|DM/CM/AM|30|66|66|54,57,59,56,62,80,78,72|R|2|2|196|Germany|12313
Max Grüger|DM/CM|21|65|75|58,49,60,62,63,66,67,55|R|3|2|186|Germany|0a212
Anton Donkor|LB/LW|28|64|64|82,60,57,64,57,78,75,63|L|4|3|186|Germany|59013
Martin Wasinski|CB/DM/RB|22|64|71|64,27,46,58,64,63,59,62|R|3|2|181|Belgium|02302
Dylan Leonard|CB|18|63|78|62,34,46,53,64,66,77,55|R|4|2|187|Australia|13100`,
"VFB":`
Deniz Undav|ST/AM|30|85|85|67,86,76,83,33,81,75,76|R|5|3|179|Germany|22034
Maximilian Mittelstädt|LB/LW|29|83|83|76,63,79,78,80,74,84,71|L|2|3|180|Germany|12511
Angelo Stiller|DM/CM|25|83|85|60,59,84,84,76,72,83,67|L|3|3|183|Germany|0a302
Julian Chabot|CB|28|81|81|49,38,52,56,83,85,70,84|L|2|2|195|Germany|12214
Ermedin Demirović|ST|28|80|80|67,82,73,78,42,78,73,71|R|3|3|185|Bosnia and Herzegovina|13533
Chris Führich|LW/AM/CM|28|78|78|86,72,72,82,51,58,76,54|R|4|4|181|Germany|02501
Jamie Leweling|RW/LW/AM|25|78|81|83,73,68,81,46,76,80,59|R|4|4|185|Germany|34014
Bilal El Khannouss|AM/LW/CM|22|78|83|81,66,76,83,38,56,72,44|R|3|4|180|Morocco|12011
Grischa Prömel|CM/DM|31|77|77|65,75,72,74,75,79,82,80|R|4|3|184|Germany|13203
Atakan Karazor|DM/CM|29|76|76|44,36,63,68,77,73,78,78|R|3|2|191|Turkey|3a110
Ramon Hendriks|CB/LB/LW|25|76|79|81,33,59,66,77,76,73,76|L|4|2|189|Holland|02212
Tiago Tomás|LW/ST/AM|24|76|78|85,74,67,79,39,68,74,67|R|3|4|180|Portugal|22033
Josha Vagnoman|RB/RW|25|75|77|85,61,69,73,69,82,84,68|R|4|3|190|Germany|33024
Lorenz Assignon|RB/RW|26|75|76|76,53,64,73,73,72,75,68|R|3|3|181|France|49023
Dženan Pejčinović|ST|21|75|84|76,75,59,73,31,73,80,75|L|3|3|188|Germany|0a411
Finn Jeltsch|CB|20|75|82|71,38,60,65,75,73,67,71|R|4|2|187|Germany|03423
Nikolas Nartey|AM/CM/LB|26|74|75|73,61,71,78,69,74,75,64|L|3|3|187|Denmark|31012
Dan-Axel Zagadou|CB|27|73|74|44,34,57,50,73,72,35,86|L|3|2|196|France|59012
Leo Sauer|LW|20|73|81|88,64,66,76,40,63,78,39|R|3|4|184|Slovakia|02301
Luca Jaquez|CB|23|72|79|70,42,53,63,72,73,63,70|R|3|2|187|Switzerland|31122
Dennis Seimen|GK|20|72|84|40,32,58,22,16,77,40,13|L|4|1|190|Germany|13133
Fabian Bredlow|GK|31|71|71|38,28,42,18,15,62,40,11|L|4|1|190|Germany|2a013
Leonidas Stergiou|RB/CB/DM|24|71|75|78,42,59,67,70,74,68,63|R|3|2|180|Switzerland|13012
Ameen Al Dakhil|CB|24|71|74|76,27,51,61,71,71,59,72|R|3|2|188|Belgium|23022
Marius Funk|GK|30|68|68|38,28,47,24,15,61,40,12|R|3|1|188|Germany|12413
Stefan Drljača|GK|27|66|67|33,24,38,11,15,78,40,11|R|3|1|193|Germany|13113
Justin Diehl|LW/RW|21|66|74|88,65,55,70,22,44,55,57|R|3|3|174|Germany|59021
Jeremy Arévalo Mera|ST/AM|21|66|76|74,67,52,65,24,60,63,65|L|3|3|182|Ecuador|53014
Jarzinho Malanga|LW/AM/CM|20|65|74|72,57,59,67,26,59,64,40|R|3|4|179|Germany|49014`,
"ANG":`
Jordan Lefort|CB|32|76|76|64,26,65,66,77,77,82,75|L|3|2|184|Mauritania|1a113
Anthony Lopes|GK|35|75|75|57,33,48,18,13,73,40,16|L|2|1|184|Portugal|1a213
Haris Belkebla|DM/CM|32|75|75|44,49,71,71,70,75,93,55|R|3|3|177|Algeria|2a021
Ousmane Camara|CB|23|75|80|46,50,60,58,74,80,68,74|R|3|2|197|Mali|51122
Carlens Arcus|RB/RW|30|74|74|78,44,68,68,69,77,82,63|R|2|2|180|Haiti|61012
Lilian Raolisoa|RB/RW|26|74|75|77,54,63,72,71,63,77,66|R|3|2|178|France|59011
Branco van den Boomen|CM/DM|31|73|73|44,72,80,68,62,72,70,61|R|4|3|188|Holland|03220
Louis Mouton|AM/CM/DM|24|73|76|71,55,70,77,64,73,87,54|R|3|3|180|France|12012
Yassin Belkhdim|CM/DM/RW|24|73|76|55,59,70,71,71,72,92,57|R|3|2|175|Morocco|31012
Jacques Ekomié|LB/LW|22|73|79|76,32,60,67,69,70,83,61|L|3|2|179|Gabon|54012
Amine Sbaï|LW/ST|25|73|76|77,68,66,78,32,57,76,38|R|3|3|175|Morocco|2a031
Prosper Peter|ST|18|72|85|72,71,56,69,38,70,72,73|R|3|3|188|France|51011
Amine El Ouazzani|ST|25|72|76|70,70,61,69,20,73,78,71|L|2|3|188|Morocco|2a012
Emmanuel Biumla|CB|21|70|82|61,45,53,59,71,70,67,67|R|3|2|185|France|51001
Jim Allevinah|RW/LW/RB|31|69|69|80,68,64,71,47,49,64,43|R|4|3|172|Gabon|33013
Anthony Bermont|LW|21|68|77|74,54,63,71,50,56,75,49|R|3|3|176|France|12310
Harouna Djibirin|RW|19|68|78|78,60,63,70,33,50,67,46|L|2|3|175|Cameroon|51001
Joseph Kalulu|LB/LW|21|67|77|92,40,54,59,58,74,87,51|L|3|2|177|France|51012
Marius Louër|RB/CB|19|67|82|68,34,56,59,65,66,67,58|R|3|2|181|France|03212
Melvin Zinga|GK|24|66|69|24,30,50,16,7,42,40,12|L|2|1|187|France|2a011
Usman Simbakoli|ST|24|66|69|82,67,48,59,28,67,59,59|L|3|2|181|Central African Republic|61002
Oumar Pona|GK|20|62|70|40,26,40,13,13,70,40,11|R|2|1|195|Mali|59430
Bané Diatta|DM/CM|18|60|74|66,42,55,61,57,62,66,54|R|3|3|181|France|44020`,
"AUX":`
Kévin Danois|CM/DM|22|76|81|71,63,74,76,69,68,84,62|R|3|3|183|France|31001
Romain Faivre|RW|28|75|75|66,72,75,79,62,65,73,61|L|3|4|181|France|22011
Sinaly Diomandé|CB|25|74|77|62,50,61,58,73,76,68,76|R|3|2|184|Côte d'Ivoire|51011
Danny Namaso|LW/ST/AM|25|73|76|80,71,62,77,23,68,72,56|R|3|3|181|Cameroon|31012
Bryan Okoh|CB|23|73|80|70,31,54,60,71,77,66,75|L|5|2|188|Switzerland|59014
Lamine Sy|RB/RW|23|73|81|88,39,57,65,69,56,69,57|R|3|2|174|France|51011
Rémy Labeau Lascary|ST/LW/RW|23|73|78|76,73,65,72,28,61,69,70|R|3|3|184|France|41031
Clément Akpa|CB|24|73|76|69,42,61,67,74,72,67,73|L|2|2|183|Côte d'Ivoire|31010
Marvin Senaya|RB/CB|25|72|75|70,46,59,67,70,67,72,63|R|3|2|181|Ghana|59002
Fredrik Oppegård|LB/LW|23|71|77|80,60,64,70,66,64,69,55|L|4|3|175|Norway|31011
Josué Casimir|RW/ST/RB|24|71|75|82,68,63,71,43,67,75,63|R|3|3|180|Haiti|51021
Naouirou Ahamada|CM/AM/DM|24|70|73|65,62,67,73,61,62,64,56|R|3|2|183|France|64011
Arthur Piedfort|DM/CM|21|70|81|60,32,54,57,69,71,76,63|R|3|2|180|Belgium|13300
Mamadou Diop|GK|26|70|71|30,29,46,21,7,73,40,11|R|3|1|204|Mauritania|61012
Paul Nardi|GK|32|69|69|48,30,50,18,15,53,40,17|R|3|1|187|France|13401
Assane Dioussé|DM/CM|28|69|69|55,47,64,72,66,64,70,60|L|3|3|175|Senegal|61401
Theo Bair|ST|26|69|70|74,66,51,64,29,80,63,72|R|3|3|194|Canada|39034
Lasso Coulibaly|RW|23|68|75|88,55,58,71,33,60,55,44|R|3|3|176|Côte d'Ivoire|51002
Sékou Fofana|LB/LW|23|67|73|72,33,51,60,64,67,74,51|L|3|2|178|Côte d'Ivoire|69003
Christ Makosso|CB/RB/RW|22|67|74|70,35,48,58,67,71,61,65|R|3|2|192|Congo|50011
Telli Siwe|CB|21|66|75|59,24,44,48,68,66,54,66|R|2|2|181|France|51001
Aristide Zossou|LW/RW|21|63|71|84,52,55,66,34,55,73,46|R|2|3|178|Côte d'Ivoire|61001
Rayan Mandengue|LW|20|62|69|80,46,55,65,26,59,57,41|R|3|3|181|Cameroon|61001
Eros Maddy|RW|25|62|65|86,53,54,66,27,50,51,32|R|3|3|177|Holland|61012
Lamfia Dioubaté|CM/DM|19|61|79|66,46,59,66,50,55,64,57|R|3|3|181|France|61001
Wei Xiangxin|ST/LW|18|60|71|68,57,52,68,39,50,34,48|R|3|3|178|China PR|23003
Louis Mezerette|GK|19|60|73|30,28,42,13,6,48,40,12|R|2|1|184|France|12110
Yvan Zaddy|DM/CM|20|60|68|56,36,49,52,60,61,55,56|R|3|2|181|Côte d'Ivoire|61001
Elikya Legros|CB|18|59|73|60,28,42,51,59,59,55,56|R|3|2|177|France|41000`,
"BRS":`
Ludovic Ajorque|ST|32|77|77|62,76,62,68,46,85,71,81|L|3|3|196|France|10113
Brendan Chardonnet|CB|31|76|76|40,45,54,60,78,76,66,78|R|3|2|181|France|13312
Hugo Magnetti|DM/CM|28|76|76|40,59,69,75,70,77,81,50|R|3|3|172|France|02434
Kenny Lala|RB/RW|34|75|75|70,61,72,72,73,72,75,68|R|3|3|178|France|31013
Gautier Lloris|CB|31|75|75|34,36,54,56,76,78,71,81|L|3|2|191|France|02313
Bradley Locko|LB/LW|24|75|77|73,50,63,71,74,67,67,68|L|2|2|180|France|61030
Kamory Doumbia|AM/CM|23|75|80|68,70,71,78,59,49,70,68|R|3|3|170|Mali|51010
Lucas Tousart|DM/CM/AM|29|73|73|58,55,63,68,73,79,78,75|R|3|2|185|France|13233
Mama Baldé|LW/ST|30|73|73|90,71,65,72,49,75,74,73|R|3|3|176|Guinea-Bissau|64031
Joris Chotard|DM/CM|24|73|77|62,57,72,74,68,74,89,58|R|4|3|179|France|12111
Raphaël Le Guen|CB|19|70|81|60,28,47,50,70,71,51,72|R|2|2|196|France|44010
Egil Selvik|GK|29|70|70|19,28,54,14,6,52,40,11|L|2|1|187|Norway|02511
Pathé Mboup|LW/ST|22|70|76|86,65,60,73,27,58,74,32|R|3|3|175|Senegal|61301
Noah Edjouma|RW/AM|20|69|80|69,65,62,73,29,52,65,42|L|2|3|181|France|51001
Hamidou Makalou|DM/CM|20|68|76|58,55,60,72,67,54,64,48|R|3|2|164|Mali|69011
Luck Zogbé|RB/LB|21|68|75|64,34,53,61,67,62,69,55|R|3|2|178|Côte d'Ivoire|59031
Justin Bourgault|LB/LW|20|65|73|62,43,54,59,62,67,69,65|L|2|2|185|France|12111
Mamady Diambou|DM/CM|23|65|71|74,52,58,67,62,67,76,56|R|3|3|176|Mali|51011
Joseph Nonge|CM/AM/LW|21|65|72|66,52,64,70,62,58,60,64|R|4|3|184|Belgium|61010
Axel Camblan|RW|22|64|69|80,57,61,67,41,39,38,48|R|3|3|168|France|1a301
Romain Cagnon|GK|29|60|60|26,24,38,12,10,70,40,15|R|2|1|181|France|12302
Ibrahim Kanté|RW|19|59|73|74,53,53,62,29,47,43,37|L|2|3|175|France|69001`,
"HAC":`
Ayumu Seko|CB/DM/CM|26|74|75|64,42,66,70,74,78,89,73|R|2|2|185|Japan|2a312
Rassoul Ndiaye|CM/DM/AM|24|74|77|66,61,74,75,70,72,76,63|R|3|2|179|Senegal|61011
Vincent Sasso|CB|35|73|73|32,27,52,54,73,81,74,78|R|3|2|190|France|2a132
Lionel Mpasi|GK|32|73|73|46,36,54,28,15,68,40,40|R|3|1|181|Congo DR|51013
Yanis Zouaoui|LB/LW|28|72|72|62,53,69,71,69,66,73,61|L|3|2|183|France|33012
Ahmed Touba|CB|28|72|72|70,53,62,62,70,80,77,66|L|3|2|190|Algeria|34212
Elias Jelert Kristensen|RB/LB/RW|23|72|78|84,57,68,73,67,62,76,46|R|3|3|170|Denmark|1a203
Junior Mwanga|DM/CM|23|72|78|64,51,62,68,71,73,78,69|R|3|2|184|France|54012
Ally Samatta|ST|33|71|71|72,69,62,66,37,72,67,74|R|4|3|183|Tanzania|51012
Fodé Doucouré|RW/RB|25|71|74|86,59,65,70,64,65,77,63|R|3|3|172|Mali|51030
Amir Richardson|CM/DM|24|71|74|65,63,67,72,65,69,66,54|L|3|3|195|Morocco|31000
Simon Ebonog|CM/DM|21|71|79|68,60,70,71,68,65,66,64|R|3|2|180|France|51011
Josh Maja|ST|27|70|71|74,70,62,70,28,66,71,65|R|3|3|181|Nigeria|51012
Timothée Pembélé|RB/CB/RW|23|70|77|78,49,63,71,66,62,66,64|R|3|2|183|France|51112
Godson Kyeremeh|RW/LW/ST|26|68|69|84,65,61,71,36,42,57,49|R|4|3|175|France|51010
Kaito Mizuta|AM/LW/CM|26|68|69|74,65,63,72,47,59,73,47|R|4|3|181|Japan|22001
Stephan Zagadou|CB|17|67|88|60,36,48,51,68,62,45,72|R|3|2|186|France|59012
Sota Nakamura|ST/LW|23|67|74|77,65,57,73,22,54,57,59|R|3|3|168|Japan|1a002
Félix Mambimbi|ST/LW/RW|25|67|71|86,64,56,72,26,54,53,57|R|4|3|171|Switzerland|54031
Enzo Koffi|LB/LW|20|65|77|76,45,57,62,59,57,64,54|L|3|3|175|France|41111
Joan Tincres|ST|20|64|72|81,60,49,68,23,56,58,60|R|3|3|181|France|51001
Mokrane Bentoumi|AM/RW/CM|21|64|72|70,57,60,72,38,46,61,42|L|3|3|181|France|22001
Ismaïl Bouneb|AM/CM|20|64|71|68,56,62,69,38,51,59,43|R|3|3|181|France|22001
Paul Argney|GK|20|63|75|44,26,44,10,9,47,40,11|R|2|1|186|France|13411
Daren Mosengo|CM/DM|19|63|78|52,53,61,63,59,56,48,54|R|2|2|188|France|55010
Guy Noël Zohouri|CM/DM|19|61|75|52,52,62,60,57,55,35,51|R|2|2|185|Côte d'Ivoire|59001`,
"LEM":`
Djibril Sidibé|RB/RW/CB|34|76|76|61,57,71,68,78,74,70,70|R|4|3|183|France|51013
Billal Brahimi|RW/ST/LW|26|72|73|75,69,69,73,27,67,65,51|L|3|3|183|Algeria|16311
Torrente|CB|24|72|75|64,31,53,49,72,76,71,72|L|3|2|193|Spain|02101
Dame Gueye|ST|30|71|71|53,73,54,69,23,69,76,73|R|3|2|176|Senegal|61021
Habib Diallo|ST|31|71|71|70,72,59,67,22,75,71,74|R|3|3|186|Senegal|51012
Antoine Rabillard|ST|30|71|71|64,68,59,73,34,65,78,75|R|4|2|181|France|13011
Lucas Buades|RB/RW|28|71|71|74,62,65,64,67,74,83,64|R|3|3|180|France|12112
Louis Mafouta|ST|32|71|71|84,70,51,68,29,74,88,70|R|4|3|186|Central African Republic|51032
Samuel Yohou|CB|34|70|70|53,34,50,53,70,84,81,68|R|3|2|190|Côte d'Ivoire|51013
Nicolas Kocik|GK|27|69|70|38,28,44,11,15,73,40,11|R|3|1|193|France|12331
Lucas Calodat|LB/LW|24|69|71|86,60,58,68,63,71,81,51|L|3|2|171|France|51011
Harold Voyer|CB|29|68|68|50,27,50,55,68,75,71,61|L|2|2|186|France|34012
Noa Boissé|CB/RB/DM|20|68|77|66,35,55,62,70,64,63,66|R|3|2|181|France|22311
Théo Eyoum|CB|24|68|71|56,28,51,52,67,77,74,67|R|2|2|184|France|14233
Edwin Quarshie|DM/CM|30|68|68|44,57,56,64,66,71,72,60|R|2|2|179|France|61032
Yasser Larouci|LB/LW|25|68|71|70,48,60,69,64,64,67,60|L|2|2|176|Algeria|32002
Alexandre Lauray|DM/CM|29|67|67|66,44,66,62,65,71,77,64|R|2|2|175|France|13310
Rayan Bamba|RW/RB|22|66|72|78,62,57,65,62,69,69,51|R|3|3|185|France|34011
Erwan Colas|ST/AM|29|66|66|83,66,51,71,22,52,68,45|R|3|3|179|France|1a131
Adil Bourabaa|RW/CM/RB|21|66|74|72,59,63,66,53,59,64,40|R|3|3|183|France|15311
Milan Robin|CM/AM|26|66|67|68,64,65,67,58,66,79,61|R|3|3|186|France|13230
William Harhouz|ST|26|65|66|68,62,54,60,20,70,63,73|R|2|2|191|France|50010
Martin Rossignol|CM/DM|22|64|71|58,62,63,69,45,43,37,35|R|2|2|171|France|03513
Lucas Bretelle|DM/CM|24|64|66|62,46,62,63,59,59,46,50|R|3|2|172|France|13103
Jean Vercruysse|CM/AM|26|63|64|66,61,68,65,49,72,76,46|R|3|2|185|France|02002
Ewan Hatfout|GK|26|63|64|24,28,45,13,8,39,40,10|R|3|1|193|France|23011
Daouda Traoré|CM/DM/RW|20|59|68|64,55,55,62,55,65,59,54|R|2|2|186|France|54001
Augustin Delbecque|GK|24|57|59|20,22,40,10,9,53,40,10|R|3|1|187|France|13411`,
"RCL":`
Florian Thauvin|RW/ST/AM|33|82|82|70,79,84,83,46,68,84,68|L|3|4|181|France|03101
Matthieu Udol|LB/LW|30|81|81|70,61,76,76,79,84,91,77|L|3|2|178|France|41014
Robin Risser|GK|21|81|86|40,36,66,18,13,71,40,9|R|3|1|193|France|13111
Odsonne Édouard|ST|28|78|78|68,77,66,76,45,73,67,78|R|4|3|187|France|61023
Samson Baidoo|CB|22|78|83|74,26,54,65,77,79,65,72|R|3|2|190|Austria|51012
Ismaëlo Ganiou|CB|21|77|85|73,56,61,67,77,80,77,74|R|3|2|185|France|34002
Jonathan Gradit|CB|33|77|77|64,29,63,69,77,77,68,74|R|3|2|180|France|1a432
Ruben Aguilar|RB/RW|33|77|77|65,53,70,74,75,75,87,57|R|2|3|172|France|12112
Saud Abdulhamid|RB/RW/CM|27|77|78|86,50,67,75,71,71,82,62|R|3|3|175|Saudi Arabia|51012
Franjo Ivanović|ST|22|75|80|74,76,66,72,29,73,70,64|R|3|3|185|Croatia|12012
Thorgan Hazard|AM/LW/ST|33|75|75|64,74,75,78,53,67,76,42|R|4|4|175|Belgium|12412
Amadou Haidara|CM/DM|28|75|75|62,67,75,76,71,68,74,51|R|2|3|178|Mali|69013
Florian Sotoca|ST/RW/AM|35|74|74|56,74,74,70,50,71,58,79|R|3|3|187|France|22111
Yacine Titraoui|DM/CM|23|73|81|64,58,71,74,69,67,70,55|R|3|3|170|Algeria|22111
Andrija Bulatović|CM/DM|19|73|90|68,58,74,73,64,63,76,57|R|3|3|180|Montenegro|12001
Rayan Fofana|ST|20|73|84|86,71,59,72,35,63,63,69|R|3|3|182|France|51002
Abdallah Sima|LW|25|73|76|86,74,66,71,41,72,71,75|R|4|3|188|Senegal|61010
Michaël Cuisance|CM/RW/AM|26|72|73|68,67,74,78,51,66,85,47|L|3|4|181|France|23412
Nidal Čelik|CB|20|71|83|58,35,52,58,69,74,59,71|R|3|2|192|Bosnia and Herzegovina|13401
Michał Skóraś|LW|26|71|72|82,64,64,74,44,70,79,48|R|3|4|172|Poland|03501
Mathieu Gorgelin|GK|35|70|70|48,32,42,17,9,70,40,11|L|2|1|187|France|1a113
Maik Nawrocki|CB|25|70|73|70,51,58,61,70,69,56,68|R|4|2|190|Poland|13212
Jhoanner Chávez|LB/LW|24|70|74|82,59,64,70,65,65,65,59|L|2|3|181|Ecuador|61012
Kyllian Antonio|CB|18|69|82|62,37,54,61,71,64,60,67|R|3|2|183|France|45002
Régis Gurtner|GK|39|69|69|42,31,50,19,10,68,40,10|R|2|1|181|France|13214
Souleymane Sagnan|CB|21|66|76|60,35,51,52,66,66,48,63|L|3|2|181|Mali|61001
Ilan Jourdren|GK|18|62|73|26,24,41,13,8,30,40,12|R|3|1|188|France|1a010`,
"LIL":`
Benjamin André|DM/CM|35|80|80|54,64,73,76,79,83,89,80|R|3|3|180|France|1a012
Berke Özer|GK|26|79|80|44,32,58,25,18,61,40,10|R|3|1|190|Turkey|2a000
Romain Perraud|LB/LW|28|78|78|72,75,78,76,72,72,82,65|L|2|3|173|France|22112
Ayase Ueda|ST|27|78|79|74,78,62,73,30,73,66,90|R|4|3|183|Japan|06002
Hákon Arnar Haraldsson|AM/LW/CM|23|78|84|77,67,75,81,57,70,87,45|R|4|3|178|Iceland|03602
Alexsandro|CB|26|78|79|61,40,63,58,78,81,64,80|L|5|2|191|Brazil|41014
Olivier Giroud|ST|39|77|77|47,78,70,72,41,76,53,86|L|3|3|193|France|13133
Nabil Bentaleb|DM/CM|31|77|77|50,72,77,79,71,73,64,62|L|2|4|187|Algeria|12021
Nathan Ngoy|CB|23|77|82|78,49,63,71,77,78,72,78|R|3|2|183|Belgium|54011
Hamza Igamane|ST/AM|23|76|80|80,74,63,78,34,76,65,69|R|4|4|181|Morocco|41023
Gaëtan Perrin|RW/LW|30|75|75|79,71,75,76,37,63,76,62|R|4|3|169|France|12411
Osame Sahraoui|LW/AM/ST|25|75|77|82,63,68,81,45,53,75,30|R|5|5|171|Morocco|32011
Félix Correia|LW/RW|25|75|78|84,69,69,76,42,64,82,48|R|2|4|178|Portugal|51000
Tiago Santos|RB/RW|24|75|77|82,56,71,75,70,62,61,46|R|3|3|175|Portugal|34002
Başar Önal|LW/RW|22|74|78|80,68,68,76,30,69,80,51|R|2|3|173|Turkey|23014
Ethan Mbappé|RW/CM/DM|19|74|86|82,67,70,75,55,55,68,56|L|2|3|180|France|34001
Calvin Verdonk|LB/CB/LW|29|73|73|76,58,69,67,70,74,69,69|L|2|2|174|Indonesia|13032
Maurits Kjaergaard|CM/DM/AM|23|73|79|74,70,72,72,64,77,77,59|L|3|4|192|Denmark|13511
Ngal'ayel Mukau|DM/CM/RW|21|73|81|70,61,66,70,70,75,76,66|L|2|2|186|Congo DR|51012
Arnaud Bodart|GK|28|72|72|54,36,52,24,15,55,40,15|R|3|1|186|Belgium|04612
Tanguy Nianzou|CB|24|71|75|60,37,55,63,69,74,65,73|R|3|2|191|France|69012
Tiago Morais|LW/RW|22|69|74|80,67,62,74,25,56,73,59|R|5|3|168|Portugal|11112
Soriba Diaoune|LW/AM|18|67|79|78,57,60,69,36,53,58,46|R|3|3|174|France|61001
Isaac Cossier|CB|19|66|76|59,28,50,52,67,70,65,66|L|2|2|186|France|61011
Loun Srdanovic|RB|19|65|81|68,36,49,61,63,51,57,51|R|3|3|181|Switzerland|49011`,
"LOR":`
Arsène Kouassi|LB/LW|21|77|84|88,56,73,74,70,74,81,65|L|3|3|178|Burkina Faso|61001
Yvon Mvogo|GK|32|77|77|42,33,49,22,28,74,40,24|R|3|1|189|Switzerland|51034
Arthur Avom Ebong|CM/DM|21|75|81|71,62,70,75,70,74,90,56|R|2|3|173|Cameroon|61002
Montassar Talbi|CB|28|75|75|54,30,47,57,76,78,71,77|R|3|2|190|Tunisia|22022
Jean-Victor Makengo|AM/CM|28|74|74|64,70,73,75,74,69,73,66|L|3|3|177|France|69013
Théo Le Bris|RW/LW/RB|23|74|80|77,59,71,73,67,55,76,64|R|3|3|170|France|12212
Noah Cadiou|CM/DM|27|74|75|66,67,69,72,70,84,90,75|R|2|2|191|France|31312
Aiyegun Tosin|ST/AM|28|72|72|87,72,60,72,38,77,74,63|R|4|3|179|Benin|61012
Alec Georgen|RB/LB/DM|27|71|72|80,50,62,74,65,68,86,58|R|3|2|172|France|1a112
Isaak Touré|CB|23|70|76|60,30,50,54,67,82,65,65|L|3|2|206|France|51012
Nathaniel Adjei|CB|23|70|76|76,25,48,59,70,71,63,69|R|3|2|191|Ghana|51010
Panos Katseris|RW/RB|25|70|73|79,60,65,70,61,70,82,54|R|4|3|187|Greece|2a001
Mohamed Bamba|ST|24|70|73|78,68,58,70,29,71,70,72|R|3|3|185|Côte d'Ivoire|61023
Bingourou Kamara|GK|29|69|69|39,30,40,20,8,77,40,20|R|3|1|196|Senegal|61013
Formose Mendy|CB/RB|25|68|72|71,37,54,58,67,73,67,69|R|3|2|191|Senegal|61011
Gabin Bernardeau|AM/RW/CM|20|67|76|66,60,65,71,29,59,57,25|L|3|3|181|France|13502
Souleymane Faye|LW/RW|23|67|73|81,61,60,70,39,64,61,48|R|3|3|179|Senegal|69011
Benjamin Leroy|GK|37|67|67|46,32,44,16,14,40,40,12|R|3|1|184|France|13311
Noah Mbamba|DM/CM/CB|21|67|74|70,37,55,66,66,72,68,64|R|3|2|187|Belgium|64001
Dembo Sylla|RW/RB|23|67|71|80,56,60,67,65,71,75,59|R|3|3|175|Guinea|59013
Jérémy Hatchi|LW/RW|21|64|72|78,54,58,64,27,49,58,40|R|2|3|178|France|44011
Bandiougou Fadiga|CM/AM/DM|25|64|67|62,53,62,70,57,47,52,48|R|3|3|178|France|64001
Enzo Genton|CB|20|63|70|66,42,47,49,64,60,58,67|R|3|2|181|France|13101
Daniel Semedo|AM/CM|22|61|65|75,46,61,65,38,43,40,39|R|3|3|177|Portugal|51011`,
"OL":`
Corentin Tolisso|CM/DM/AM|31|82|82|68,79,80,76,79,82,84,85|R|2|3|181|France|31014
Moussa Niakhaté|CB|30|81|81|68,49,65,64,82,81,77,77|L|3|2|190|Senegal|61013
Dominik Greif|GK|29|81|81|24,36,64,22,8,60,40,10|R|3|1|197|Slovakia|22110
Loïs Openda|ST/AM|26|80|81|94,79,69,78,30,75,69,76|R|4|3|175|Belgium|41014
Pavel Šulc|AM/ST|25|79|81|74,77,75,78,47,73,86,57|R|3|3|175|Czech Republic|03211
Tyler Morton|DM/CM|23|79|84|66,65,80,77,74,74,84,68|R|3|3|185|England|13301
Nicolás Tagliafico|LB/LW|33|78|78|68,56,70,75,77,76,78,77|L|2|3|172|Argentina|22011
Clinton Mata|CB|33|77|77|78,61,68,74,77,78,84,74|R|3|3|180|Angola|51012
Keito Nakamura|LW/ST/AM|26|76|77|86,74,70,77,41,75,88,52|R|4|4|180|Japan|23002
Abner Vinícius|LB/LW/CM|26|76|77|80,60,73,74,71,69,72,54|L|2|3|181|Brazil|51012
Rémy Descamps|GK|30|75|75|42,29,46,14,13,63,40,14|L|4|1|196|France|12001
Tanner Tessmann|DM/CM|24|75|77|52,65,71,71,72,80,79,69|R|4|3|188|United States|0a213
Ruben Kluivert|CB|25|75|77|84,34,58,65,74,77,73,73|R|3|2|187|Holland|31112
Ernest Nuamah|RW|22|74|78|82,70,69,78,24,58,61,37|L|3|4|178|Ghana|51012
Khalis Merah|AM/CM/DM|19|73|85|66,55,71,78,58,45,55,46|R|3|3|177|France|23000
Mads Bidstrup|DM/CM|25|73|76|70,58,69,70,71,74,84,67|R|3|3|178|Denmark|13603
Julien Duranville|RW/LW|20|72|84|88,61,63,82,26,49,58,33|R|3|5|170|Belgium|41012
Felix Bacher|CB|25|72|74|58,34,47,56,71,80,75,73|R|3|2|190|Austria|13212
Noah Nartey|CM/ST/AM|20|71|79|66,61,65,75,57,64,73,43|R|3|3|180|Denmark|41322
Kaïl Boudache|RW/ST/AM|20|71|83|72,59,67,76,30,45,56,39|L|2|4|175|Algeria|23001
Rémi Himbert|ST/RW/LW|18|70|87|74,70,59,74,33,58,60,53|R|3|3|178|France|02300
Paul Akouokou|DM/CM|28|69|69|63,56,64,69,68,63,49,61|R|2|2|181|Côte d'Ivoire|59010
Mohamed Ouédraogo|LB/LW|23|69|76|74,37,60,65,64,66,70,54|L|2|3|183|Burkina Faso|61002
Noham Kamara|CB|19|68|85|68,44,59,61,69,62,60,70|R|3|2|185|France|54111
Zachary Athekame|RB/RW|21|68|78|80,48,56,65,64,66,54,59|R|3|2|180|Switzerland|33012
Steeve Kango|RB|19|66|77|76,40,50,67,59,62,66,53|R|3|2|181|France|33010
Lassine Diarra|GK|23|64|71|34,26,38,12,8,62,40,11|R|3|1|190|Mali|61011
Alejandro Gomes|ST/LW/AM|18|64|76|71,63,53,64,20,60,57,63|R|3|3|181|England|22030
Adil Hamdani|LW|17|64|85|76,53,60,72,32,42,51,38|R|3|3|174|France|22100`,
"OM":`
Pierre-Emile Højbjerg|DM/CM|30|80|80|50,71,75,74,76,82,88,65|R|3|3|187|Denmark|13432
Amine Gouiri|ST/AM|26|80|80|77,82,77,81,45,71,76,68|R|3|4|181|Algeria|0a033
Nayef Aguerd|CB|30|80|80|74,50,66,65,81,81,76,80|L|3|2|190|Morocco|23000
Quinten Timber|CM/DM/AM|25|79|82|77,77,75,79,74,83,79,65|R|3|3|179|Holland|51012
Igor Paixão|LW|26|79|80|86,78,75,80,32,70,76,75|R|3|4|168|Brazil|32022
Timothy Weah|RW/RB|26|78|79|86,75,72,77,68,67,77,67|R|3|3|181|United States|61010
Emerson Palmieri|LB/LW|31|77|77|71,63,75,76,74,71,79,66|L|2|3|176|Italy|33013
Geoffrey Kondogbia|DM/CB/CM|33|76|76|58,66,70,70,77,80,72,71|L|3|3|188|Central African Republic|51012
Angel Gomes|AM/DM/CM|25|75|77|71,70,74,78,72,60,70,62|R|4|4|168|England|51011
Himad Abdelli|AM/CM/DM|26|75|76|60,72,76,77,59,71,74,63|R|3|4|185|Algeria|3a023
Bamo Meïté|CB|24|75|77|60,33,51,58,76,75,68,75|R|3|2|183|Côte d'Ivoire|69012
CJ Egan-Riley|CB|23|75|80|80,32,61,66,74,79,74,72|R|3|2|183|England|24010
Neal Maupay|ST|29|74|74|70,74,68,74,42,70,67,76|R|3|3|174|France|23011
Amine Harit|LW/CM/DM|29|74|74|75,64,71,79,59,57,73,55|R|3|5|180|Morocco|32010
Jeffrey de Lange|GK|28|74|74|56,31,54,12,8,51,40,12|R|3|1|190|Holland|12311
Derek Cornelius|CB|28|74|74|66,45,55,59,71,84,70,76|L|2|2|187|Canada|41013
Ulisses Garcia|LB/LW|30|73|73|76,49,64,70,70,66,67,57|L|2|3|181|Switzerland|59031
Faris Pemi Moumbagna|ST|26|71|72|82,71,57,65,28,68,55,70|L|3|2|185|Cameroon|51012
Tochukwu Nnadi|DM/CM|23|70|77|70,52,66,61,69,71,78,62|R|3|2|176|Nigeria|51001
Keyliane Abdallah|RW/ST|20|66|78|76,60,58,67,27,52,60,58|L|2|3|181|France|51001
Tadjidine Mmadi|LW/AM|19|64|77|71,50,58,66,40,52,51,49|R|4|3|181|France|51010
Nouhoum Kamissoko|DM/CM|21|64|75|56,40,59,57,62,58,54,54|R|3|2|183|Mali|51011
Jelle Van Neck|GK|22|63|69|28,24,40,16,5,63,40,20|R|3|1|191|Belgium|13320
Théo Vermot|GK|29|60|60|24,26,44,10,8,63,40,11|R|2|1|190|France|10530`,
"ASM":`
Denis Zakaria|DM/CM/CB|29|81|81|79,67,74,77,80,85,80,78|R|3|3|190|Switzerland|51012
Folarin Balogun|ST|25|80|82|84,80,63,78,24,71,70,75|R|4|3|178|United States|61010
Lamine Camara|CM/DM|22|80|83|79,69,82,79,71,72,82,48|R|3|3|173|Senegal|61001
Lukáš Hrádecký|GK|36|79|79|41,30,47,15,10,55,40,11|R|3|1|192|Finland|12412
Alexandr Golovin|AM/LW/CM|30|78|78|72,75,78,82,59,66,76,46|R|4|4|178|Russia|13501
Jordan Teze|RB/RW/CM|26|78|79|76,55,71,73,76,78,80,74|R|2|2|183|Holland|61010
Eric Dier|CB|32|77|77|44,62,66,62,77,80,58,80|R|2|2|191|England|11434
Takumi Minamino|LW/AM/ST|31|77|77|76,73,75,81,40,64,74,53|R|4|3|172|Japan|26012
Philipp Köhn|GK|28|77|77|46,30,52,26,12,63,40,12|R|2|1|190|Switzerland|12211
Ansu Fati|LW/AM/ST|23|77|81|81,75,73,80,30,53,60,62|R|4|4|178|Spain|51010
Vanderson|RB/RW/CM|25|77|80|78,62,74,77,72,71,77,68|R|3|3|173|Brazil|12004
Mohammed Salisu|CB|27|76|77|56,36,50,55,77,80,67,71|L|3|2|191|Ghana|69012
Matthis Abline|ST/LW/RW|23|76|80|86,76,67,81,33,65,81,68|R|3|3|181|France|13021
Mika Biereth|ST|23|76|81|74,76,63,71,31,76,73,79|R|3|3|187|Denmark|13501
Christian Mawissa|CB/LB|21|75|83|78,31,57,64,75,74,69,73|L|5|2|184|France|69002
Mathys Detourbet|LW|19|73|89|77,66,69,79,20,40,44,57|R|3|4|178|France|1a501
Mamadou Coulibaly|CM/DM|22|73|78|70,63,69,74,66,70,72,56|L|2|3|183|France|51010
Nazinho|LB/LW|23|72|79|76,33,61,68,67,65,65,57|L|2|3|180|Portugal|54002
Sadibou Sané|CB|22|70|75|65,39,50,50,71,73,64,69|R|3|2|181|Senegal|51000
Stanis Idumbo|LW|21|68|75|78,61,61,70,27,56,66,60|R|3|3|171|Belgium|51010
Edan Diop|LW|21|68|79|70,63,67,72,41,44,34,48|R|3|3|173|France|41012
Paris Brunner|ST/LW|20|66|73|66,67,54,68,27,59,55,62|R|4|4|185|Germany|34012
Yann Lienard|GK|23|65|70|22,26,45,10,5,66,40,12|R|3|1|194|France|13311
Pape Cabral|DM/CM|19|63|76|61,53,59,60,61,62,62,56|R|3|2|181|France|61000
Samuel Nibombé|DM/CB/CM|18|62|72|62,36,52,54,62,72,68,71|R|3|2|198|Belgium|51010
Ilane Touré|RB/CB/RW|19|62|79|70,43,54,62,58,63,64,57|R|3|3|181|France|39111
Jules Stawiecki|GK|19|60|75|30,26,38,10,8,54,40,14|L|3|1|186|France|12301`,
"NIC":`
Mohamed Amoura|ST/LW/AM|26|79|80|87,81,71,86,47,60,80,63|R|3|4|170|Algeria|2a010
Jonathan Clauss|RB/RW|33|77|77|83,68,75,77,71,69,82,60|R|3|3|178|France|13111
Axel Witsel|DM/CM/CB|37|76|76|34,64,74,73,76,73,58,78|R|4|3|186|Belgium|34102
Laurent Abergel|CM/DM|33|76|76|58,56,74,74,71,75,88,54|R|3|3|170|France|16202
Gauthier Hein|AM/RW/ST|29|76|76|76,76,74,79,36,57,74,38|L|3|4|170|France|12402
Yehvann Diouf|GK|26|76|77|50,32,54,17,13,62,44,14|R|3|1|190|Senegal|31010
Sofiane Diop|LW/AM/CM|26|76|77|77,71,75,80,54,52,71,39|R|3|4|175|Morocco|31011
Melvin Bard|LB/LW/CB|25|76|79|82,52,68,73,72,75,81,59|L|3|3|173|France|02501
Morgan Sanson|CM/AM/DM|31|75|75|61,72,75,75,70,74,79,65|R|4|3|180|France|22012
Ali Abdi|LB/LW|32|75|75|85,62,69,73,68,75,88,69|L|3|3|183|Tunisia|32031
Hicham Boudaoui|CM/DM|26|75|76|73,67,73,76,73,75,89,68|R|3|3|175|Algeria|49010
Youssouf Ndayishimiye|CB/DM|27|75|76|66,49,68,71,75,78,75,75|R|3|2|183|Burundi|51013
Kojo Peprah Oppong|CB|22|74|77|73,25,47,60,75,75,73,75|R|3|2|185|Ghana|61302
Moïse Bombito|CB|26|74|75|88,44,58,64,73,76,64,77|R|3|2|191|Canada|51011
Antoine Mendy|CB/RB/DM|22|73|81|67,41,56,65,74,73,69,73|R|3|2|187|Senegal|51001
Nathan Ngoumou|RW/LW|26|72|73|86,70,64,71,33,63,69,46|R|2|3|183|Cameroon|51011
Salis Abdul Samed|DM/CM|26|72|73|55,49,63,67,71,73,74,67|R|2|2|179|Ghana|54011
Niels Nkounkou|LW/LB|25|72|74|80,49,69,74,65,65,59,55|L|2|3|180|France|51113
Mohamed Abdelmonem|CB|27|72|73|56,40,61,59,73,70,49,77|R|3|2|183|Egypt|2a032
Isak Jansson|LW/ST/AM|24|71|73|84,66,60,74,41,67,78,58|R|3|3|174|Sweden|1a202
Issiaga Camara|DM/CM|21|66|74|71,55,60,68,62,72,69,60|R|3|2|170|Guinea|51014
Everton Pereira|DM/CM|19|64|81|54,51,56,60,61,62,63,53|R|3|2|179|France|34110
Zoumana Diallo|ST|21|64|71|77,61,45,62,24,65,54,61|R|3|2|185|France|64011
Teddy Boulhendi|GK|25|64|66|48,28,43,16,6,64,40,14|R|3|1|181|Algeria|22012
Victor Orakpo|ST/LW/AM|20|63|71|74,60,49,58,25,70,61,66|R|3|3|194|Nigeria|41002
Brad-Hamilton Mantsounga|CB|18|63|73|56,25,39,49,62,69,57,59|L|2|2|181|Congo|61012
Martin Ponsot|GK|17|62|75|46,30,44,14,6,66,40,13|R|3|1|181|France|12301
Djibril Coulibaly|CM/DM|17|61|83|70,48,58,63,58,70,62,62|R|3|3|190|France|61000
Hamza Koutoune|RB/RW|19|61|73|74,31,49,59,55,50,65,46|R|3|3|177|Morocco|24010`,
"PFC":`
Kevin Trapp|GK|36|78|78|46,33,48,17,15,75,40,11|R|4|1|189|Germany|1a313
Pierre Lees-Melou|DM/CM|33|77|77|56,71,77,76,72,70,78,58|R|4|3|186|France|1a030
Lassine Sinayoko|ST/LW/AM|26|77|78|76,78,68,76,43,77,84,68|R|4|3|186|Mali|60032
Ilan Kebbal|RW/AM/CM|28|77|77|76,73,74,82,24,53,83,32|L|2|4|169|Algeria|34010
Moses Simon|LW|31|76|76|88,71,69,80,36,62,71,45|R|4|4|168|Nigeria|61013
Pablo Pagis|AM/LW/CM|23|76|80|68,78,73,78,32,61,81,68|R|3|3|180|France|13101
Hamari Traoré|RB/DM|34|75|75|70,57,72,74,74,72,68,71|R|3|3|175|Mali|51010
Maxime Lopez|CM/DM/AM|28|75|75|60,68,77,79,64,54,79,57|R|3|3|167|France|22330
Jonathan Ikoné|RW|28|75|75|79,67,72,80,35,56,59,39|L|3|4|175|France|61033
Moustapha Mbow|CB|26|75|76|70,36,54,60,74,78,74,73|R|2|2|192|Senegal|61011
Diego Coppola|CB|22|75|81|59,40,58,60,76,77,72,76|R|3|2|192|Italy|1a011
Rudy Matondo|CM/DM|18|74|83|74,61,68,77,65,75,77,52|R|3|3|180|France|59001
Obed Nkambadio|GK|23|74|78|30,29,48,12,6,47,40,11|R|2|1|190|France|61003
Nhoa Sangui|LB/CM/LW|20|73|83|76,45,63,70,69,64,72,58|L|2|2|178|France|69003
Jean-Philippe Krasso|ST/AM|29|73|73|63,72,64,72,21,70,69,74|L|3|3|187|Côte d'Ivoire|51012
Otávio|CB|24|73|76|72,42,53,61,72,79,70,73|L|2|2|187|Brazil|51013
Adama Camara|CM/RB/DM|29|73|73|72,63,69,74,70,70,75,56|R|3|3|181|France|51011
Luca Koleosho|LW/RW|21|72|80|90,65,63,75,30,51,67,49|R|4|3|175|Italy|35111
Patrick Zabi|CM/DM|19|71|83|78,64,66,73,61,77,79,54|R|3|4|191|Côte d'Ivoire|59010
Thibault De Smet|LB/LW|28|71|71|64,52,64,66,67,71,74,69|L|3|2|183|Belgium|22010
Samir Chergui|CB/RB|27|71|72|46,43,64,65,72,66,54,69|R|2|2|185|Algeria|41012
Vincent Marchetti|CM/DM|29|70|70|58,57,69,69,67,71,77,62|L|3|3|178|France|16112
Emmanuel Mbemba|LB/CB|18|65|78|66,32,53,53,67,61,65,70|L|2|2|181|France|61001
Yoan Koré|CB/RB|21|65|76|56,36,56,57,63,68,49,64|R|3|2|187|France|51011
Omar Sissoko|ST|19|61|78|66,60,48,67,21,52,61,53|R|3|3|175|France|51001`,
"PSG":`
Ousmane Dembélé|ST/RW/AM|29|90|90|90,89,83,93,55,70,75,75|L|5|5|178|France|61021
Vitinha|CM/DM|26|90|91|72,81,88,91,75,70,89,52|R|3|4|172|Portugal|22011
Khvicha Kvaratskhelia|LW/RW|25|89|91|86,85,84,90,59,81,86,62|R|5|5|183|Georgia|22130
Nuno Mendes|LB/LW|24|89|91|94,77,80,86,84,80,85,75|L|4|4|180|Portugal|61001
Willian Pacho|CB|24|89|91|80,34,63,65,90,86,78,84|L|3|2|188|Ecuador|51002
Achraf Hakimi|RB/RW|27|88|89|92,79,81,82,82,81,95,71|R|4|3|181|Morocco|32011
João Neves|CM/DM|21|88|95|72,75,84,87,86,82,92,90|R|4|3|174|Portugal|23101
Marquinhos|CB|32|87|87|74,56,75,73,89,78,73,88|R|3|3|183|Brazil|31012
Fabián Ruiz|CM/DM/AM|30|86|86|60,77,83,82,77,73,83,70|L|3|3|189|Spain|13110
Désiré Doué|RW/LW/CM|21|86|93|84,81,79,90,55,80,90,46|R|4|5|181|France|31103
Ferran Torres|ST/LW|26|84|85|88,84,78,82,40,74,74,82|R|4|4|184|Spain|12013
Matvey Safonov|GK|27|83|84|50,34,66,24,26,65,43,13|R|2|1|192|Russia|12431
Warren Zaïre-Emery|CM/RB/DM|20|83|90|80,71,78,81,79,85,93,66|R|4|3|178|France|34011
Lucas Hernández|CB/LB/LW|30|81|81|71,52,72,71,82,75,68,80|L|2|2|184|France|13112
Maghnes Akliouche|AM/RW/CM|24|81|83|74,72,80,84,48,62,77,46|L|3|4|183|France|14100
Lucas Digne|LB/LW|33|80|80|66,68,79,76,78,73,78,74|L|3|2|178|France|12502
Lucas Chevalier|GK|24|80|82|49,32,56,16,10,53,41,12|R|3|1|189|France|12133
Illia Zabarnyi|CB|23|80|85|76,37,65,64,81,80,72,77|R|3|2|189|Ukraine|12312
Senny Mayulu|CM/ST/DM|20|79|88|75,75,75,79,64,62,75,58|L|5|3|183|France|31000
Lucas Beraldo|DM/CB/CM|22|79|83|64,45,71,68,80,75,65,76|L|2|2|181|Brazil|12113
Mika Godts|LW|21|78|86|83,72,71,84,42,65,82,45|R|3|4|176|Belgium|16312
Renato Sanches|CM/DM|28|75|75|70,69,75,78,70,72,52,58|R|4|4|176|Portugal|59012
Dro Fernández|CM/AM/DM|18|73|87|70,57,71,77,55,55,62,36|R|3|3|182|Spain|3a000
Quentin Ndjantou|LW/AM/CM|19|70|81|76,64,63,73,43,56,61,59|R|3|3|181|France|51002
Alessandro Longoni|GK|18|65|81|51,30,50,16,11,67,40,11|R|3|1|181|Italy|13101
Yoram Zague|RB/RW|20|64|76|81,49,57,66,58,55,58,50|R|3|3|181|France|51001
Dimitri Lucea|CB/LB|19|64|78|64,23,42,54,64,64,59,68|L|2|2|189|France|51211`,
"REN":`
Estéban Lepaul|ST|26|81|82|76,83,61,78,39,71,85,80|R|3|3|177|France|12012
Brice Samba|GK|32|81|81|54,35,64,25,12,78,40,15|L|3|1|187|France|61004
Adrien Thomasson|CM/DM|32|81|81|58,74,82,80,71,75,94,61|R|4|3|175|France|13133
Valentin Rongier|DM/CM|31|80|80|61,66,75,78,74,78,87,53|R|4|3|174|France|12511
Charlie Cresswell|CB|23|78|83|56,31,52,59,79,77,68,83|R|3|2|191|England|03300
Sebastian Szymański|CM/AM/RW|27|77|78|77,74,79,76,61,66,83,58|L|2|3|174|Poland|1a110
Mahdi Camara|CM/DM/AM|28|77|77|74,67,73,77,76,78,88,69|R|2|3|178|France|34032
Mousa Al Tamari|LW/RW|29|77|77|88,71,68,81,56,70,80,39|L|4|3|178|Jordan|32023
Quentin Merlin|LB/LW|24|77|79|74,59,75,76,72,66,81,61|L|2|3|174|France|03112
Przemysław Frankowski|RB/RW|31|76|76|86,70,74,75,69,71,79,57|R|3|3|175|Poland|12412
Ludovic Blas|RW/AM/CM|28|76|76|70,77,76,79,58,63,68,56|L|2|4|180|France|31013
Anthony Rouault|CB|25|76|79|58,30,61,61,77,74,69,78|R|3|2|186|France|1a411
Issa Soumaré|LW/ST|25|75|78|83,68,68,75,37,62,72,82|R|2|3|181|Senegal|51033
Bryan Reynolds|RB/RW|25|74|76|69,47,67,72,69,75,86,65|R|3|2|188|United States|34011
Alidu Seidu|CB/RB/RW|26|74|75|62,43,61,70,75,68,58,71|R|3|2|173|Ghana|69013
Djaoui Cissé|CM/DM|22|73|77|62,69,69,75,68,68,75,61|R|3|3|188|France|51010
Abdelhamid Aït Boudlal|CB|20|73|85|72,34,55,58,73,74,65,75|R|3|2|190|Morocco|34020
Arnaud Nordin|RW/LW|28|73|73|76,70,70,74,38,62,67,68|L|5|3|170|France|41013
Eliezer Mayenda|ST/RW|21|72|83|82,71,63,70,33,67,67,70|L|2|2|181|Spain|61022
Nicolas Lemaître|GK|29|70|70|33,34,48,24,9,30,40,23|L|2|1|189|France|02312
Mahamadou Nagida|LB/RB/LW|21|70|82|76,46,59,72,66,56,62,50|L|2|3|176|Cameroon|61003
Gonçalo Oliveira|CB|20|65|74|60,37,50,58,64,70,63,68|L|2|2|181|Portugal|1a312
Ayanda Sishuba|AM/LW/CM|21|63|72|68,59,58,71,32,38,33,41|R|4|4|169|Belgium|31011`,
"STR":`
Joaquín Panichelli|ST|23|79|84|68,81,63,73,28,82,84,84|R|3|3|190|Argentina|12112
Guéla Doué|RB/CB/DM|23|78|82|71,52,71,72,76,78,77,73|R|3|3|187|Côte d'Ivoire|32013
Ismaël Doukouré|CB/DM/CM|23|77|81|62,42,63,66,77,77,73,76|R|3|2|183|France|69014
Filip Jörgensen|GK|24|77|79|46,32,58,29,17,62,40,12|R|3|1|192|Denmark|13412
Martial Godo|LW|23|76|80|86,66,68,81,37,58,68,53|R|4|3|169|Côte d'Ivoire|51011
Sebastian Nanasi|AM/LW/CM|24|75|77|68,65,73,79,32,63,78,37|R|3|4|178|Sweden|13512
Dário Essugo|DM/CM|21|75|80|72,61,69,74,74,76,68,62|R|3|2|180|Portugal|51004
Samir El Mourabet|CM/DM|20|75|81|59,65,67,74,71,65,78,56|L|2|3|186|Morocco|22011
Mateo Del Blanco|LB/LW|22|74|80|86,64,67,71,68,80,93,61|L|3|3|170|Argentina|13103
Lucas Høgsberg|CB|20|74|82|66,31,61,64,75,72,67,70|R|3|2|187|Denmark|12500
Gessime Yassine|RW/LW|20|73|83|66,63,70,81,40,46,60,42|L|2|4|173|Morocco|31010
Karim Coulibaly|CB|19|73|88|64,37,55,58,75,71,67,68|L|3|2|191|Germany|59002
Oso|LB/LW|23|73|78|78,66,70,71,67,63,72,57|L|2|2|183|Spain|12300
Giovanni Reyna|AM/RW/CM|23|73|78|62,71,72,77,38,66,63,49|R|2|4|185|United States|13112
Soumaïla Coulibaly|CB|22|72|80|82,36,54,64,69,77,69,71|L|3|2|191|France|60000
Pape Demba Diop|CM/DM|22|72|79|76,62,69,71,71,68,70,65|R|3|2|181|Senegal|59000
Samuel Amo-Ameyaw|RW/AM/CM|20|72|79|77,60,69,76,30,46,63,45|L|3|3|174|England|49001
Sékou Mara|ST|24|71|75|76,68,53,70,26,67,65,73|R|3|3|183|France|49311
Maxi Oyedele|CM/DM|21|71|79|68,59,67,73,68,65,59,58|R|3|3|183|Poland|49012
Diogo Sousa|DM/CM|20|70|80|58,56,65,68,68,61,62,51|L|3|2|176|Portugal|12202
Jeyland Mitchell|CB/RB|21|70|81|78,33,41,46,69,72,44,77|R|2|2|187|Costa Rica|54012
Fábio Baldé|LW/RW|21|68|80|88,59,61,69,32,64,71,45|R|2|3|181|Portugal|64012
Miloš Luković|ST|20|67|74|70,66,49,65,25,74,69,68|R|4|3|184|Serbia|1a104
Genesis Antwi|RB/LB/RW|19|67|78|81,38,56,64,63,65,62,54|R|3|2|181|Sweden|51001
Omari Kellyman|AM/RW/ST|20|67|78|70,65,64,68,44,65,64,56|L|2|3|191|England|31011
Benjamin Brantlind|LW/CM/AM|17|66|80|54,60,64,72,49,48,60,47|R|3|3|183|Sweden|13500
Pape Diong|DM/CM|20|65|76|58,42,59,58,61,72,71,63|R|2|2|190|Senegal|61001
Miłosz Piekutowski|GK|20|65|75|34,26,42,10,9,60,40,12|R|4|1|189|Poland|12212
Yaya Diémé|RW/ST|18|64|80|66,61,61,67,33,49,52,55|L|3|3|181|Senegal|61001`,
"TFC":`
Guillaume Restes|GK|21|78|84|41,34,66,12,11,65,40,12|L|3|1|188|France|51012
Yann Gboho|LW/AM/ST|25|77|79|80,70,71,82,36,65,77,53|R|3|4|178|France|51210
Rasmus Nicolaisen|CB|29|76|76|45,41,56,60,76,80,72,80|L|3|2|191|Denmark|13001
Aron Dønnum|RW/LW|28|76|76|82,68,72,77,52,74,85,53|L|3|4|178|Norway|13032
Cristian Cásseres Jr|DM/CM|26|76|77|77,64,69,73,76,77,86,64|R|4|3|176|Venezuela|32031
Mark McKenzie|CB|27|75|76|77,36,51,66,75,78,76,69|R|5|2|184|United States|59033
Santiago Hidalgo|RW/ST|21|73|81|77,70,69,75,35,71,70,74|L|2|3|175|Argentina|13102
Thomas Jørgensen|CM/DM|20|72|84|70,65,69,71,65,62,71,59|L|3|2|184|Denmark|1a502
Casper Tengstedt|ST|26|72|73|72,72,63,69,36,61,42,70|R|3|3|184|Denmark|13512
Mathis Amougou|CM/DM|20|71|79|67,57,69,73,68,67,70,56|R|3|3|177|France|45110
Alexis Vossah|DM/CM|18|71|87|68,53,62,69,69,74,71,56|L|5|3|181|France|51012
Niklas Schmidt|CM/AM/DM|28|71|71|54,69,73,72,60,68,60,48|R|5|3|184|Germany|1a504
Rafik Messali|RB/RW|23|70|76|77,41,63,66,66,64,68,57|R|3|2|177|Algeria|31023
Seny Koumbassa|CB|19|70|87|57,32,47,54,70,71,58,70|R|3|2|194|France|59011
Mathys Niflore|GK|19|69|83|40,32,48,18,7,54,40,13|R|3|1|188|France|1a200
Mário Sauer|CM/AM/DM|22|69|75|70,66,66,70,50,63,81,53|R|3|3|180|Slovakia|13212
Abu Francis|CM/DM/CB|25|69|72|72,66,65,71,68,71,66,60|R|3|3|184|Ghana|59011
Jacen Russell-Rowe|ST/AM|23|68|76|76,67,50,64,22,67,60,67|R|4|2|183|Canada|35011
Ismaïl Diallo|RB|22|67|73|76,54,58,62,60,65,75,53|R|3|3|181|France|61002
Julián Vignolo|ST/RW|19|66|78|74,67,55,65,29,62,59,63|R|3|3|185|Argentina|2a001
David Odogu|CB|20|65|73|62,32,45,52,65,66,50,65|R|3|2|191|Germany|34012
Ilyas Azizi|LW/ST|18|65|80|76,57,62,69,23,45,51,43|R|4|3|173|France|23010
Christ Tapé|LB/CB|20|65|74|78,55,58,64,60,69,71,58|L|3|2|181|Côte d'Ivoire|61001
Sion Oppong|LW|18|63|75|82,55,54,63,27,55,55,47|R|3|3|181|Sweden|24001
Enzo Faty|ST|19|62|76|76,62,48,59,23,62,54,60|R|3|3|189|France|34010
Darris Zema|RW/AM/CM|19|62|74|67,55,62,70,35,42,53,45|L|4|3|169|Algeria|22211
Mathis Saka|CM/AM|19|61|78|64,49,62,68,48,51,60,47|R|3|3|172|France|45011
Frédéric Efuele Ngoyala|CB/DM/CM|21|61|69|61,37,40,54,63,60,53,67|R|3|2|184|Congo DR|51001
Wassim Dardake|LW|18|61|78|74,51,56,71,31,45,53,44|R|4|4|181|Morocco|22001`,
"TRO":`
Junior Diaz|CB|23|74|77|78,29,53,53,74,77,71,76|R|2|2|193|Côte d'Ivoire|51010
Antoine Mille|CM/DM|28|73|73|70,68,74,72,58,76,92,65|L|3|3|181|France|13411
Adrien Monfray|CB|35|72|72|63,51,61,62,71,83,80,70|R|3|2|185|France|22011
Jérémy Le Douaron|ST/AM|28|72|72|73,68,67,72,52,79,77,76|L|2|3|189|France|0a211
Merwan Ifnaoui|RW|27|71|72|74,62,69,72,36,51,78,44|L|3|3|178|France|31010
Dermane Karim|AM/CM/DM|22|71|77|80,60,66,76,64,70,75,31|R|4|3|178|Togo|59001
Ismaël Boura|LB/LW|25|71|74|85,51,61,71,64,71,81,58|L|2|3|173|Comoros|54012
Patrick Beach|GK|22|71|76|31,30,44,16,7,41,40,14|L|2|1|183|Australia|12012
Timothé Nkada|ST|27|70|71|85,72,56,69,24,65,87,62|R|3|3|177|France|30111
Mouhamed Diop|CM/DM|25|70|73|76,59,64,67,60,71,84,51|R|3|3|181|Senegal|51010
Renaud Ripart|ST/RW/AM|33|69|69|60,67,66,68,64,79,80,68|R|3|3|181|France|12411
Hillel Konaté|GK|31|69|69|53,32,50,21,16,57,40,16|R|2|1|181|Burkina Faso|51032
Hugo Picard|LW/RW|23|69|74|78,65,66,72,54,54,84,47|R|4|4|168|France|1a102
Yvann Titi|RB/DM|20|69|79|74,29,55,65,66,66,70,63|R|2|2|188|France|69031
Iron Gomis|CM/DM|26|68|69|74,59,65,71,59,69,78,45|R|3|3|181|France|61002
Kandet Diawara|RW|26|68|69|84,61,58,70,23,66,77,42|R|3|3|180|Guinea|51012
Amar Fatah|LW/RW|22|67|73|78,58,58,70,28,53,56,40|R|3|3|175|Sweden|44023
Lucas Maronnier|RB/RW|26|66|67|74,41,57,60,61,62,75,61|R|3|2|172|France|1a411
Zacharie Boucher|GK|34|65|65|56,30,42,18,10,75,42,21|R|3|1|181|France|31033
Paolo Gozzi|CB/LB|25|65|67|74,27,48,59,65,73,75,56|L|2|2|181|Italy|51032
Alexandre Phliponeau|DM/CM|26|64|65|38,43,62,61,59,67,76,53|R|3|2|181|France|22310
Anis Ouzenadji|LB|19|63|76|73,46,61,65,58,59,55,57|L|3|2|177|France|33032
Elijah Odede|RW|19|61|76|72,54,53,66,30,51,41,36|R|3|3|175|Nigeria|59401
Tom Akpakoun|CB/RB|21|60|68|54,29,40,43,61,62,61,66|R|3|2|174|France|44021
Christ Batola|ST|17|60|74|64,59,46,54,23,67,53,64|R|2|2|181|France|61001
Ibrahim Traoré|LW|20|59|70|70,54,54,62,26,62,62,57|R|2|3|181|France|50011
Roman Murcy|CM/DM|20|58|67|62,44,56,59,52,63,63,47|R|3|2|183|France|13111
Noah Donkor|RB|19|58|71|68,28,49,55,55,53,48,41|R|2|2|178|France|54011
Amadou Diakité|RW|21|57|68|70,55,52,58,31,51,38,40|L|3|3|177|France|51011`,
"WHU":`
Jarrod Bowen|RW/ST|29|83|83|76,81,78,82,46,71,85,82|L|4|4|175|England|1a412
Taty Castellanos|ST|27|78|79|72,78,71,77,45,73,78,83|R|3|3|178|Argentina|12011
Konstantinos Mavropanos|CB|28|78|78|70,56,54,58,78,79,65,81|R|3|2|194|Greece|13133
El Hadji Malick Diouf|LB|21|78|85|79,67,73,75,74,75,80,71|L|2|3|183|Senegal|61012
Joël Veltman|RB/RW|34|77|77|63,50,68,71,79,75,67,75|R|4|2|184|Holland|12411
Edson Álvarez|DM/CM/CB|28|77|77|66,58,68,72,78,82,80,80|R|2|2|187|Mexico|23002
Kyle Walker-Peters|RB/RW|29|76|76|76,47,68,76,73,64,79,64|R|4|3|173|England|51010
Tomáš Souček|DM/CM|31|76|76|38,72,69,65,77,78,75,84|R|3|3|192|Czech Republic|13412
Jean-Clair Todibo|CB|26|76|77|74,47,62,66,76,75,62,77|R|2|3|190|France|41013
Manor Solomon|LW|27|76|77|84,72,72,79,43,41,58,38|R|4|4|170|Israel|13012
Alphonse Areola|GK|33|75|75|44,36,60,18,13,79,40,14|R|3|1|195|France|31014
James Ward-Prowse|CM/DM/AM|31|74|74|40,74,80,73,67,55,52,59|R|3|3|177|England|12510
Maximilian Kilman|CB|29|74|74|54,42,65,63,74,75,56,68|L|4|2|194|England|1a023
Mads Hermansen|GK|26|74|75|48,32,68,32,15,61,44,11|R|2|1|187|Denmark|1a402
Joël Piroe|ST|26|74|75|64,76,65,72,29,66,62,71|L|4|3|185|Suriname|31011
Arne Engels|CM/DM|22|74|78|72,71,75,70,68,75,81,65|R|3|3|185|Belgium|02401
Maxwel Cornet|LW/LB|29|73|73|82,74,69,74,66,56,47,69|R|4|3|179|Côte d'Ivoire|51011
Pablo|ST/AM|22|73|80|69,73,64,71,36,69,65,68|R|3|3|184|Portugal|34131
Soungoutou Magassa|DM/CM/CB|22|73|80|54,49,66,64,72,73,66,71|R|3|2|190|France|61020
Oliver Scarles|LB|20|71|80|70,48,65,68,70,64,68,66|L|3|2|181|England|02312
Keiber Lamadrid|LW/AM/CM|22|70|77|71,64,68,71,55,63,63,54|L|3|3|173|Venezuela|32012
Edvin Austbø|LW|21|70|79|80,64,62,73,34,61,76,55|R|4|3|172|Norway|03201
Divine Mukasa|AM/CM|18|69|86|68,67,69,70,58,60,65,54|L|4|3|180|England|34011
Kaelan Casey|CB|21|63|73|54,34,43,48,63,66,52,63|R|2|2|185|England|13500
Mohamadou Kanté|DM/CM|20|63|74|66,43,55,61,61,67,65,57|R|3|2|192|France|51111
Lewis Orford|DM/CM|20|61|70|61,46,59,59,57,61,63,45|R|3|2|181|England|03100
Ezra Mayers|CB|19|60|78|66,28,39,44,59,66,51,57|L|2|2|188|England|22122`,
"WOL":`
André|DM/CM|25|78|80|58,58,74,77,74,72,75,57|R|3|2|177|Brazil|34033
Raúl Jiménez|ST|35|78|78|54,79,73,73,46,75,56,85|R|3|3|190|Mexico|23012
Ladislav Krejčí|CB|27|78|79|70,68,68,68,76,84,79,82|L|3|3|191|Czech Republic|02103
Kieran Trippier|RB/RW|35|77|77|54,63,82,74,78,66,65,75|R|4|3|173|England|1a403
Marshall Munetsi|CM/DM/AM|30|76|76|65,71,70,70,74,78,88,78|R|3|3|188|Zimbabwe|61002
Santiago Bueno|CB|27|76|77|50,31,56,56,77,77,73,76|R|3|2|190|Uruguay|1a210
José Sá|GK|33|75|75|50,34,59,18,14,75,40,14|R|2|1|192|Portugal|12332
Toti|CB|27|75|76|76,47,65,66,75,76,67,70|L|3|2|187|Portugal|61010
Hugo Bueno|LB/LW|23|75|79|73,56,74,78,70,68,76,47|L|2|3|181|Spain|23012
Mateus Mané|AM/LW/RW|18|74|82|77,70,74,76,51,64,66,57|R|3|3|175|Portugal|51002
Jean-Ricner Bellegarde|CM/AM/LW|28|74|74|79,64,72,79,70,63,72,61|R|2|3|170|Haiti|69003
Saša Kalajdžić|ST/AM|29|74|74|50,72,69,68,45,64,40,83|R|3|3|200|Austria|12412
Rodrigo Gomes|LW/RW|23|74|78|79,69,67,76,58,51,67,52|R|3|3|175|Portugal|14111
Fer López|RW/AM/CM|22|73|79|67,68,74,74,39,53,53,52|L|2|3|186|Spain|12101
Adam Armstrong|ST|29|73|73|74,74,66,73,35,68,68,69|R|4|3|172|England|13122
Hwang Hee Chan|ST/LW/RW|30|73|73|74,74,69,74,39,67,66,68|R|4|3|177|Korea Republic|32003
Yerson Mosquera|CB|25|73|75|80,30,50,53,72,76,63,70|R|3|2|188|Colombia|51003
Jordan James|CM/AM/DM|22|73|79|60,69,70,72,66,70,78,50|R|3|3|181|Wales|03500
Tommy Doyle|DM/CM|24|72|74|65,66,73,74,67,62,69,52|R|4|3|172|England|13314
Rafiki Saïd|LW/ST/AM|26|72|73|84,69,62,75,25,66,83,42|L|5|3|178|Comoros|61012
Jackson Tchatchoua|RB/RW|24|72|75|94,59,60,69,66,76,80,64|R|3|3|180|Cameroon|51012
Boubacar Traoré|DM/CM|24|71|73|64,53,68,71,66,73,63,57|R|2|2|183|Mali|59020
Nasser Djiga|CB|23|70|77|66,27,48,57,70,73,62,68|R|2|2|192|Burkina Faso|51011
Pedro Lima|RB/RW|20|68|78|75,48,67,71,65,57,59,56|R|2|3|178|Brazil|45110
Tom Edozie|RW/AM/CM|20|65|75|77,62,57,66,36,50,40,39|R|3|3|178|England|22011
Tawanda Chirewa|LW/AM/RW|22|64|71|80,56,58,68,39,55,55,44|R|4|3|181|Zimbabwe|51001
Enso González|LW/RW|21|63|75|77,52,58,69,35,38,43,41|L|2|4|169|Paraguay|02003`,
"BUR":`
Josh Cullen|DM/CM|30|77|77|54,63,75,74,74,69,75,61|R|3|3|175|Republic of Ireland|12102
Kyle Walker|RB|36|76|76|82,63,72,71,73,76,72,69|R|2|3|183|England|31314
Marcus Edwards|RW|27|75|76|80,68,70,80,30,44,66,37|L|3|4|167|England|41014
Anel Ahmedhodžić|CB|27|75|76|69,41,59,60,75,80,74,74|R|3|2|191|Bosnia and Herzegovina|12002
Grégoire Coudert|GK|27|75|76|34,30,46,14,22,66,40,12|L|3|1|188|France|12332
Igor Julio|CB/LB|28|75|75|62,42,61,57,75,79,55,70|L|2|2|185|Brazil|49003
Hannibal|CM/AM|23|75|80|68,63,74,76,69,77,82,57|R|3|3|181|Tunisia|24010
Connor Roberts|RB/DM|30|74|74|72,61,71,72,71,67,66,66|R|4|3|175|Wales|12124
Zeki Amdouni|ST/AM|25|74|76|68,76,69,76,46,60,41,65|R|4|3|185|Switzerland|13012
Bashir Humphreys|CB/LB/RB|23|74|78|69,43,66,68,74,74,72,73|L|5|2|187|England|41012
Lucas Pires|LB/LW|25|74|76|76,49,69,72,70,71,76,63|L|3|3|181|Brazil|41012
Jacob Bruun Larsen|LW/RW|27|73|74|76,71,70,74,55,66,64,58|R|5|3|183|Denmark|12412
Josh Laurent|DM/CM/CB|31|72|72|70,61,64,70,71,80,75,67|R|3|3|188|England|41031
Lyle Foster|ST/LW|25|72|74|78,71,61,70,36,72,70,70|R|3|3|185|South Africa|44030
Jordan Beyer|CB|26|72|73|66,34,61,65,72,65,34,72|R|3|2|187|Germany|2a312
Mike Trésor|LW|27|72|73|78,67,72,75,38,47,35,29|R|3|4|172|Belgium|54011
Armando Broja|ST|24|72|74|66,72,54,71,30,70,57,70|R|3|3|191|Albania|13032
Oliver Sonne|RB/LB/RW|25|72|76|78,49,65,69,66,67,79,58|R|3|2|184|Peru|13402
Ugo Raghouber|DM/CM|23|71|77|70,61,65,72,68,70,75,69|L|3|3|187|France|32010
Hjalmar Ekdal|CB|27|71|72|52,33,53,62,72,72,62,70|R|2|2|188|Sweden|12101
Andréas Hountondji|ST/RW/LW|24|71|73|82,69,58,72,22,68,69,70|R|4|3|190|Benin|41023
Max Alleyne|CB|21|70|81|70,34,58,66,70,72,66,66|R|4|2|185|England|22112
Max Weiß|GK|22|70|78|34,28,50,14,9,62,40,11|R|2|1|190|Germany|1a102
Ashley Barnes|ST/AM|36|69|69|40,72,67,66,46,68,33,72|R|4|3|185|England|12213
Aaron Ramsey|AM/LW/CM|23|69|76|72,63,67,70,50,60,67,42|R|3|4|181|England|21011
Dastan Satpayev|ST/RW/LW|17|68|89|83,67,60,69,27,64,67,60|R|4|3|176|Kazakhstan|22001
Shurandy Sambo|RB|24|66|70|72,45,59,66,61,69,66,58|R|3|3|174|Curaçao|51012
Jaydon Banel|LW/RW|21|66|75|90,62,58,69,29,48,53,45|R|3|3|172|Holland|51011
Michael Obafemi|ST|26|65|66|72,65,55,67,23,66,58,62|R|3|2|169|Republic of Ireland|64014`,
"SOU":`
Aaron Ramsdale|GK|28|77|77|54,37,68,30,24,64,40,15|R|3|1|191|England|03511
Cyle Larin|ST|31|75|75|70,75,66,70,28,77,71,75|R|4|3|188|Canada|51022
Yukinari Sugawara|RB/RW|26|75|76|72,54,73,72,71,71,81,54|R|3|3|178|Japan|2a031
Taylor Harwood-Bellis|CB|24|75|78|65,43,62,66,75,79,79,77|R|3|2|188|England|12110
Léo Scienza|LW/AM|27|75|76|80,70,71,78,28,53,73,53|R|3|4|175|Brazil|12512
Daniel Peretz|GK|26|75|76|36,32,54,16,9,71,40,11|R|3|1|190|Israel|03413
Ryan Manning|LB/LW|30|74|74|70,63,72,71,68,67,85,60|L|3|3|173|Republic of Ireland|02133
Flynn Downes|DM/CM|27|74|75|62,59,69,72,70,76,79,62|R|3|2|181|England|0a611
Finn Azaz|AM/LW/CM|25|74|77|73,72,73,74,57,68,77,52|R|3|3|185|Republic of Ireland|03111
James Bree|RB/CB/RW|28|73|73|67,52,67,66,71,78,77,68|R|3|2|178|England|12202
Caspar Jander|CM/DM|23|73|78|70,55,72,73,66,72,87,48|R|4|3|183|Germany|13402
Jack Stephens|CB|32|72|72|41,42,61,63,73,71,59,74|R|2|2|185|England|03331
Mads Roerslev|RB/RW|27|72|73|68,45,68,69,70,67,70,64|R|3|3|184|Denmark|1a410
Nathan Wood|CB|24|72|76|71,24,48,55,71,74,57,71|R|3|2|188|England|31111
Samuel Edozie|LW|23|72|78|84,62,65,75,28,56,69,37|R|2|3|181|England|31111
Tom Fellows|RW|23|72|79|82,64,69,72,46,64,69,57|R|4|3|183|England|12201
Welington|LB/LW|25|72|76|77,52,67,70,68,64,70,59|L|2|2|175|Brazil|41033
Cameron Archer|ST|24|71|75|82,71,59,72,25,65,63,67|R|4|3|176|England|31012
Lewis Dobbin|LW/ST/AM|23|71|79|85,67,62,73,41,59,66,53|R|3|3|175|England|31012
Kuryu Matsuki|CM/RW/ST|23|70|76|74,65,67,72,63,71,80,56|L|3|2|180|Japan|3a102
Damion Downs|ST|22|70|77|75,68,53,64,24,67,68,73|R|3|2|192|United States|31011
Joshua Quarshie|CB|22|69|75|79,33,48,52,68,76,65,67|R|3|2|196|Germany|61013
Divin Mubama|ST|21|68|75|72,66,49,65,28,71,65,67|L|3|2|183|England|61012
Juan Larios|LB/LW|22|68|72|84,36,60,69,64,54,76,45|L|2|2|170|Spain|1a003
George Long|GK|32|66|66|32,32,48,20,14,52,40,19|L|3|1|193|England|02324
Cameron Bragg|CM/DM|21|66|77|67,57,65,68,58,59,68,51|R|3|2|177|Scotland|03201
Romeo Akachukwu|AM/LW/CM|20|60|70|72,53,54,61,48,67,66,48|R|3|3|181|Republic of Ireland|51000
Barnaby Williams|DM/CM|19|57|73|68,44,51,58,55,56,55,49|R|3|2|178|England|03201`,
"MID":`
Sebastian Berhalter|DM/CM|25|76|79|72,65,77,70,69,78,86,47|R|3|3|175|United States|13202
Radek Vítek|GK|22|75|80|46,32,54,25,14,65,40,18|R|3|1|198|Czech Republic|13222
Max Arfsten|LW/LB/RW|25|75|77|77,66,67,79,63,72,87,57|L|5|5|185|United States|33302
Morgan Whittaker|RW/AM/ST|25|74|77|77,73,68,74,38,67,77,51|L|2|3|183|England|41000
Aidan Morris|DM/CM|24|74|76|73,53,62,71,70,84,93,61|R|4|2|178|United States|03232
Luke Ayling|CB/RB/RW|34|73|73|53,58,65,69,74,74,75,71|R|3|3|185|England|22230
Callum Brittain|RB/RW|28|73|73|78,52,67,71,66,75,90,56|R|4|3|179|England|12313
Riley McGree|LW/AM/RW|27|72|73|78,67,69,73,63,73,77,52|L|3|3|178|Australia|1a512
Alfie Jones|CB|28|72|72|64,40,59,59,71,78,78,71|R|3|2|191|Canada|13103
Adilson Malanda|CB|24|72|74|76,36,53,60,72,79,79,72|R|2|2|194|France|51010
Neto Borges|LB/LW/CB|29|71|71|68,50,65,67,68,78,78,64|L|3|3|185|Brazil|31123
Tommy Conway|ST/LW/AM|23|71|79|81,69,59,71,35,65,76,67|R|3|2|178|Scotland|03311
Ashley Phillips|CB|21|71|82|66,40,56,60,71,76,71,71|R|3|2|192|England|29012
Will Lankshear|ST|21|70|80|66,70,53,66,29,72,66,69|R|3|3|189|England|02111
George Edmundson|CB|28|70|70|68,35,51,57,69,80,70,68|R|3|2|190|England|02101
Jeremy Sarmiento|LW/AM|24|70|73|79,65,65,74,37,58,55,46|R|3|3|178|Ecuador|23132
David Strelec|ST|25|70|73|68,69,56,68,34,65,66,72|L|3|2|185|Slovakia|12112
Sol Brynn|GK|25|69|73|33,30,46,12,12,52,40,14|R|2|1|184|England|13033
Kyle Joseph|ST/LW/RW|24|69|73|75,66,60,68,52,78,88,68|R|3|2|185|Scotland|12102
Alex Bangura|LB/LW|27|68|69|93,37,55,68,60,76,80,51|L|2|2|183|Sierra Leone|61010
Myles Peart-Harris|LW/RW/ST|23|68|75|68,62,65,67,57,71,80,63|R|3|3|187|England|41010
Abdoulaye Kanté|DM/CM|21|68|79|64,44,59,66,66,70,77,57|R|3|2|180|Côte d'Ivoire|61012
Leo Castledine|AM/CM/LW|20|68|78|74,64,67,70,50,57,69,42|R|3|3|175|England|13131
Jon McLaughlin|GK|38|66|66|52,35,48,20,24,61,40,14|R|3|1|191|Scotland|0a112
Micah Hamilton|LW/RW|22|64|69|80,62,58,69,29,49,50,51|R|3|3|177|England|41013
Law McCabe|CM/DM/AM|20|60|71|72,51,59,63,54,59,59,55|R|3|3|178|England|03101
George McCormick|LB|21|57|68|66,42,51,56,52,54,54,46|L|3|2|176|England|13100
Cruz Ibeh|ST|17|57|75|68,56,42,55,21,58,51,53|R|2|2|187|England|44000`,
"SHU":`
Matt Doherty|CB/RB/RW|34|73|73|54,63,69,69,74,72,67,73|R|4|2|185|Republic of Ireland|1a132
Callum O'Hare|AM/LW/CM|28|73|73|74,65,71,77,62,68,84,51|R|3|3|173|England|03011
Liam Kitching|CB|26|73|74|62,41,58,62,71,82,72,72|L|3|2|191|England|03211
Kalvin Phillips|DM/CM|30|72|72|52,65,72,70,71,65,37,62|R|3|3|178|England|23212
Japhet Tanganga|CB|27|72|73|70,34,61,66,71,77,65,69|R|3|2|184|England|51031
Michael Cooper|GK|26|72|73|54,32,66,20,14,60,40,14|R|3|1|185|England|16101
Harrison Burrows|LB/LW|24|72|75|75,64,72,72,66,68,82,56|L|3|3|178|England|02112
Patrick Bamford|ST|32|71|71|66,71,66,68,36,70,57,71|L|3|3|185|England|22310
Jaïro Riedewald|DM/CM|29|71|71|52,61,72,68,70,70,50,68|L|2|3|181|Holland|49133
Ben Brereton Díaz|RW/AM/LW|27|71|72|78,71,65,70,41,72,77,67|R|3|3|188|Chile|13131
Ki-Jana Hoever|RB/RW|24|71|75|72,55,67,70,67,70,78,56|R|3|2|183|Holland|31011
Sydie Peck|DM/CM|21|71|78|68,59,68,70,66,72,78,54|R|3|2|185|England|03211
Joe Rothwell|DM/CM|31|70|70|73,65,70,71,69,67,70,65|R|4|3|178|England|02333
Chiedozie Ogbene|RW|29|70|70|88,63,64,70,63,70,69,62|R|4|3|181|Republic of Ireland|51012
Tahith Chong|AM/RW/CM|26|70|71|76,65,70,71,54,62,69,53|L|3|4|185|Curaçao|35011
Tyrese Campbell|ST|26|70|71|80,71,60,69,33,71,73,64|L|4|3|183|England|51033
Sam McCallum|LB|25|70|72|78,55,63,66,67,70,74,62|L|4|3|177|England|44014
Mark McGuinness|CB|25|70|72|52,35,50,58,69,77,67,70|R|3|2|194|Republic of Ireland|03410
Femi Seriki|RB/RW|24|70|73|87,47,61,68,63,71,75,55|R|2|3|183|England|64012
Oliver Arblaster|CM/DM|22|70|77|65,61,69,71,65,71,76,55|R|4|2|178|England|13122
Tom Cannon|ST|23|70|75|78,70,58,70,28,65,69,66|R|3|3|180|Republic of Ireland|13010
Jamie Shackleton|RB/CM/DM|26|69|70|78,49,65,72,64,68,80,49|R|3|3|168|England|1a102
Adam Davies|GK|34|68|68|40,30,45,14,18,47,40,16|R|3|1|185|Wales|12512
Rhys Norrington-Davies|LB/CB/LW|27|68|69|68,44,61,64,65,66,75,52|L|2|2|181|Wales|02321
Romelle Donovan|RW/AM|19|67|79|77,62,62,71,29,43,53,39|L|3|4|171|England|34012
Nils Zätterström|CB|21|64|72|69,34,49,55,60,77,63,56|L|2|2|192|Sweden|13402
Jamal Baptiste|CB|22|63|70|68,34,46,54,62,68,61,63|R|3|2|185|England|51011
Ryan Oné|ST/RW/LW|20|63|73|75,61,51,60,21,66,57,63|L|2|3|188|Scotland|31110`,
"GIR":`
Paulo Gazzaniga|GK|34|77|77|56,36,64,26,23,55,42,14|R|3|1|196|Argentina|21013
Abdul Mumin|CB|28|77|77|76,56,61,69,77,76,66,72|R|4|3|188|Ghana|61012
Fran Beltrán|CM/DM|27|77|78|55,67,76,76,75,69,78,60|R|3|3|165|Spain|12113
Vladyslav Vanat|ST|24|77|79|78,77,64,75,34,71,77,75|L|4|3|181|Ukraine|03210
Álex Moreno|LB|33|76|76|78,63,73,75,73,68,70,63|L|2|3|179|Spain|23111
Cristhian Stuani|ST|39|75|75|53,78,68,68,49,71,34,82|R|3|4|186|Uruguay|22111
Bryan Gil|LW/RW/LB|25|75|78|84,67,73,78,31,48,67,34|L|2|3|175|Spain|02300
Francés|CB/RB/RW|24|75|78|75,46,68,68,75,77,78,73|R|4|2|181|Spain|1a101
David López|CB|36|74|74|36,57,69,64,75,72,54,77|R|3|2|185|Spain|1a113
Portu|LW/RW|34|74|74|78,74,72,74,56,72,71,69|R|4|3|167|Spain|22313
Donny van de Beek|AM/CM/DM|29|74|74|55,74,74,75,70,65,54,67|R|3|3|184|Holland|23602
Yáser Asprilla|RW/LW|22|74|80|81,72,71,75,50,63,69,42|L|3|3|175|Colombia|51002
Abel Ruiz|ST|26|72|73|72,72,68,73,39,69,70,70|R|3|4|180|Spain|1a312
Kim Min Su|LW|20|71|79|82,65,64,75,26,49,55,54|R|2|3|177|Korea Republic|1a002
Izan González|CM/DM|21|71|79|74,62,69,73,66,68,81,45|R|3|2|170|Spain|02111
Iván Morante|DM/CM|25|68|70|64,61,62,66,67,66,77,58|L|3|2|183|Spain|12112
Dawda Camara|ST|23|68|72|85,66,53,59,30,73,69,74|R|3|2|188|Mauritania|51001
Jastin|LW|22|68|72|78,61,61,71,23,61,68,39|R|3|3|180|Portugal|33011
Gabriel Misehouy|AM/ST/CM|21|67|79|68,61,67,70,34,58,54,44|R|5|4|181|Holland|51001
Oleksandr Pyshchur|ST|21|66|77|64,64,50,57,31,71,62,79|R|3|2|181|Ukraine|02401
Lass Kourouma|CM/AM/DM|22|65|70|58,56,60,64,60,65,66,57|R|3|3|180|Guinea|54012
Javi Boñar|RB/CB|21|65|75|72,42,59,60,61,66,67,67|R|2|2|180|Spain|1a012
Unai Hernández|LW/CM/AM|21|65|77|80,58,58,69,48,59,61,49|R|3|3|171|Spain|13101
Antal Yaakobishvili|CB|22|65|70|58,25,50,53,65,67,56,65|R|5|2|181|Hungary|12102
Vladyslav Krapyvtsov|GK|21|64|73|33,26,44,17,7,40,40,11|R|3|1|190|Ukraine|2a100
Sergi Puig|GK|27|63|64|34,24,44,15,12,54,40,12|R|2|1|181|Spain|12102
Gibi|RB|19|62|77|70,30,59,60,58,54,55,56|R|2|2|178|Spain|12001
Papa Dame Ba|RW/AM|22|62|67|78,56,56,64,29,54,54,44|L|3|3|181|Senegal|51012
Juan Arango|LW/ST|20|61|72|69,56,57,63,34,48,53,65|R|4|3|175|Venezuela|2a012`,
"MLL":`
Sergi Darder|CM/AM/LW|32|78|78|69,72,80,79,69,73,68,60|R|2|3|180|Spain|22111
Raíllo|CB|34|78|78|35,37,60,61,80,82,87,84|R|3|2|187|Spain|23112
Martin Valjent|CB|30|77|77|58,36,59,64,78,83,82,78|R|2|2|187|Slovakia|32110
Manu Morlanes|DM/CM|27|75|76|64,64,74,73,71,67,69,53|R|3|3|178|Spain|2a013
Arnau Tenas|GK|25|75|77|51,33,63,28,11,38,40,12|R|2|1|185|Spain|1a314
Pablo Torre|AM/CM/LW|23|75|80|72,66,77,76,45,53,70,41|R|4|4|173|Spain|12200
Adri Fuentes|ST|30|74|74|88,72,63,70,29,80,75,76|L|3|2|188|Spain|1a012
Antoniu Roca|RW/LW|23|73|81|80,64,68,74,42,61,62,56|R|3|3|180|Spain|03020
Toni Lato|LB/LW|28|72|72|76,56,69,70,68,60,65,60|L|4|3|171|Spain|13411
Adrián Liso|ST/LW/RW|21|72|82|83,70,66,73,40,76,73,65|L|3|3|181|Spain|12111
Adam Buksa|ST|30|71|71|50,73,56,67,32,76,69,79|L|4|3|191|Poland|0a502
Mateu Morey|RB/LB/RW|26|71|72|74,46,66,72,67,60,67,41|R|3|3|173|Spain|12012
Zito Luvumbo|ST/RW/LW|24|71|74|86,69,65,76,44,70,70,60|L|2|3|171|Angola|61013
Álex Sala|DM/CM|25|71|75|62,68,67,69,70,71,62,60|R|3|2|185|Spain|13302
Abdón Prats|ST/AM/CM|33|70|70|58,72,59,68,30,56,33,74|L|3|3|181|Spain|31124
Puigmal|RW|25|70|73|85,64,66,71,57,55,76,47|R|4|3|176|Spain|13311
Antonio Sánchez|RW/CM/RB|29|70|70|70,65,70,70,65,74,81,54|R|3|3|179|Spain|22023
David López|CB|23|70|75|58,32,48,53,69,77,76,75|R|2|2|195|Spain|1a212
John Donald|CB/DM/CM|25|69|71|52,54,57,64,70,66,57,69|R|3|2|181|Spain|59113
Josep Cerdà|LW|23|68|75|76,64,63,69,31,63,66,55|R|3|3|175|Spain|04410
Lucas Bergström|GK|23|68|74|30,30,48,18,13,65,40,13|R|2|1|205|Finland|1a410
Pichu Cuéllar|GK|42|67|67|46,32,44,14,20,75,40,13|L|3|1|187|Spain|2a011
Daniel Luna|RW/LW|23|65|71|77,57,60,66,33,42,60,40|L|3|3|179|Colombia|32000
Justin Kalumba|LW/LB/RW|21|65|77|68,51,63,69,50,55,54,48|L|2|3|181|France|51102
Aboubaka Soumahoro|CB/LB/CM|21|64|75|60,25,52,57,62,67,56,67|L|2|2|184|France|54000
Jan Salas|CM/AM/DM|20|62|73|55,58,58,63,56,54,55,41|R|3|2|181|Spain|14110
Orejuela|LB|18|61|77|66,36,55,55,55,53,64,48|L|3|2|176|Spain|22011`,
"OVI":`
Aarón Escandell|GK|30|78|78|51,35,59,20,30,57,45,24|R|4|1|185|Spain|13420
David Costas|CB|31|74|74|67,46,66,71,74,76,70,73|R|4|3|184|Spain|1a110
Ilyas Chaira|LW/RW|25|74|76|78,73,69,74,40,63,73,62|R|3|4|183|Morocco|34010
Juan Cruz|LB/CB/DM|34|73|73|68,40,64,64,73,69,66,68|L|3|2|181|Spain|12113
Carlos Domínguez|CB|25|73|76|60,28,56,56,74,72,57,74|L|3|2|187|Spain|12012
Alberto Reina|AM/DM/CM|28|73|73|68,69,73,74,67,70,81,63|R|3|3|179|Spain|12131
Dani Calvo|CB|32|72|72|44,46,53,55,73,79,71,75|R|3|2|190|Spain|1a112
Chris Ramos|ST|29|72|72|80,69,63,71,34,70,66,76|R|2|3|190|Spain|34012
Carlos Fernández|ST/AM|30|71|71|62,73,62,68,26,73,68,66|L|4|3|186|Spain|13010
Nacho Vidal|RB|31|71|71|72,59,67,67,67,66,69,68|R|3|3|180|Spain|24122
Jacobo González|LW|29|70|70|78,72,69,72,33,53,55,42|R|3|3|179|Spain|13010
Aldasoro|DM/CM|27|70|71|68,65,65,70,67,71,83,48|R|2|2|176|Spain|03012
Estanis Pedrola|LW/RW|22|70|75|86,70,64,73,26,53,55,56|R|5|4|188|Spain|13402
Mikel Goti|AM/CM/RW|24|69|72|60,66,68,68,51,67,70,64|L|3|3|185|Spain|1a211
Aisar|RW/RB|25|69|72|80,59,63,71,59,58,78,37|R|3|3|170|Spain|1a313
Luka Ilić|AM/CM|27|69|70|68,66,69,69,46,65,65,51|L|2|4|181|Serbia|13411
Pablo Sáenz|RW|25|68|71|84,66,61,69,31,64,69,66|L|3|3|175|Spain|12011
Brandon Domingues|LW/RW/AM|26|68|69|74,66,65,69,37,54,64,49|R|3|3|172|France|13211
Villahermosa|CM/AM|25|68|72|66,67,69,69,61,69,73,58|R|3|3|172|Spain|23011
Youness Lachhab|DM/CM|27|66|67|54,54,59,60,66,75,74,69|L|3|2|192|Morocco|33032
Alexandru Ișfan|ST/RW/AM|26|65|66|78,64,57,67,34,65,66,55|L|3|3|188|Romania|13111
Marco Esteban|CB|20|64|73|64,30,56,59,63,62,52,62|R|3|2|183|Spain|13102
Miguel Narváez|GK|24|63|65|26,25,41,13,8,69,40,11|R|3|1|188|Spain|13012
Dieguito|CM/AM/RW|21|62|74|68,60,63,66,50,57,61,36|R|3|3|175|Spain|22102`,
"ALM":`
Arribas|AM/RW/CM|24|77|79|84,76,74,79,43,64,75,65|L|4|3|173|Spain|13003
Embarba|LW/RW|34|75|75|75,76,76,75,42,64,73,55|R|4|4|173|Spain|3a112
Álex Muñoz|LB/CB/DM|32|74|74|78,70,67,67,69,84,89,73|L|3|2|187|Spain|2a012
Javi Muñoz|CM/AM/RW|31|74|74|66,65,73,73,70,75,80,46|R|4|3|175|Spain|23012
Brian Cipenga|LW/RW|28|73|73|88,67,65,76,33,67,76,45|R|3|4|172|Congo DR|59112
Federico Bonini|CB|24|73|76|67,53,57,58,73,77,70,76|L|2|2|188|Italy|12302
Andrés Fernández|GK|39|72|72|56,31,50,16,22,74,40,12|R|2|1|185|Spain|22014
Álex Sola|RW/RB|27|72|73|80,59,66,75,60,71,71,62|R|4|3|178|Spain|12013
Morci|LW|27|72|73|79,71,70,73,48,68,78,63|L|4|3|183|Spain|12011
Luna|RB/RW|23|72|77|81,52,63,66,69,83,79,66|R|3|2|184|Spain|12003
Vesga|DM/CM|33|71|71|44,70,67,64,70,72,66,68|L|3|3|191|Spain|23112
Rodrigo Ely|CB|32|71|71|32,31,42,53,72,70,30,75|R|2|2|188|Brazil|12412
Léo Baptistão|RW/ST/AM|33|71|71|70,69,70,73,33,70,72,72|R|2|3|183|Brazil|13132
Miguel de la Fuente|ST|26|71|72|75,69,61,70,37,81,79,73|R|3|3|181|Spain|12014
Stefan Džodić|DM/CM/CB|21|70|82|56,50,60,64,68,80,78,64|R|2|2|190|Serbia|02102
Daijiro Chirino|RB/CB/RW|24|70|73|86,55,62,71,63,81,83,69|R|3|2|187|Curaçao|31011
Áron Yaakobishvili|GK|20|70|79|34,30,55,17,9,50,40,10|R|3|1|187|Hungary|13001
Pulido|CB|35|69|69|34,43,53,50,68,81,82,69|R|3|2|186|Spain|23430
Álex Pozo|RW/RB|27|69|70|74,64,66,72,64,52,72,62|R|3|3|173|Spain|12131
Melamed|LW/AM/ST|25|69|71|74,65,68,72,40,59,58,54|R|3|4|173|Spain|22304
Fernando Martínez|GK|36|68|68|48,35,50,18,15,64,40,12|R|5|1|183|Spain|12114
Gui Guedes|DM/CM|24|68|70|72,59,66,69,63,70,80,60|R|3|3|184|Portugal|13112
Thalys|ST|21|66|75|70,66,57,66,38,74,64,65|L|3|2|184|Brazil|23012
Chumi|CB|27|66|67|54,36,52,51,65,64,46,67|R|3|2|185|Spain|13011
Quim Junyent|CM/AM/DM|19|64|80|76,56,64,70,54,51,59,41|R|5|2|171|Spain|12111
Andrej Popović|CB|20|63|73|52,40,55,58,63,64,58,68|L|3|2|181|Serbia|02301
Jesús López|GK|24|58|60|26,25,35,12,9,46,40,11|R|3|1|187|Spain|13011`,
"LPA":`
Dinko Horkaš|GK|27|74|75|48,32,60,18,18,70,40,13|R|5|1|189|Croatia|12212
Iván Jaime|LW/AM/ST|25|74|77|74,74,71,76,45,63,70,60|R|4|3|180|Spain|12112
Kirian|DM/CM|30|74|74|54,75,74,74,70,73,81,57|R|4|3|178|Spain|22033
Manu Fuster|AM/RW/LW|28|74|74|74,73,77,75,58,59,79,61|R|3|3|169|Spain|23113
Sandro|RW/ST/LW|31|73|73|79,77,71,74,31,69,67,72|R|4|3|175|Spain|21012
Viti Rozada|RB/RW|28|73|73|90,60,66,73,66,73,91,55|R|3|3|171|Spain|13413
Enzo Loiodice|CM/DM/CB|25|73|77|64,64,71,75,69,69,84,58|L|3|3|177|France|13012
Taisei Miyashiro|RW/ST/LW|26|73|74|80,70,67,78,48,79,88,69|R|4|3|178|Japan|2a112
Jesé|ST/RW/LW|33|72|72|76,72,67,73,25,74,79,56|R|4|4|178|Spain|23014
Clemente|LB/CB/DM|27|72|73|83,70,67,72,69,75,82,66|L|2|2|181|Spain|22013
Jeremía Recoba|ST/AM/LW|22|71|78|78,69,70,72,59,76,75,66|R|3|3|177|Uruguay|23313
Jefté|ST|33|71|71|68,70,62,70,32,77,77,74|R|3|3|186|Spain|2a112
Juanma Herzog|CB|22|71|78|74,35,54,54,71,75,65,76|R|3|2|186|Spain|12203
Álex Suárez|CB/RB|33|70|70|74,36,58,59,68,79,70,71|R|3|2|180|Spain|31031
Ale García|LW/ST/RW|23|70|75|85,71,61,71,50,69,83,63|R|4|3|181|Spain|23002
Caro|GK|32|69|69|38,32,54,19,13,76,41,22|R|3|1|184|Spain|12133
Sergio Ruiz|DM/CM|31|69|69|60,63,64,65,66,70,71,51|R|3|2|171|Spain|12013
Nicholas Opoku|CB|28|68|68|60,37,47,52,67,79,70,64|R|4|2|190|Ghana|51011
Marvin|RB/RW|26|68|69|91,54,65,69,59,64,65,42|R|3|3|177|Spain|31010
Giovanni Bonfanti|CB|23|68|74|45,37,56,54,70,69,63,69|L|3|2|187|Italy|03212
Iñaki González|DM/CM|22|68|75|71,60,59,69,64,71,81,47|R|4|2|181|Spain|13111
Edward Cedeño|DM/CM|23|66|73|66,56,57,64,64,77,75,65|R|4|2|188|Panama|3a112
Aboubacar Bassinga|CM/AM/DM|21|63|75|72,59,60,68,57,70,73,54|L|3|3|178|Burkina Faso|51011
Valentín Pezzolesi|RB|19|63|74|78,54,60,66,57,67,62,56|R|3|2|181|Spain|13002
Adam Arvelo|RW/LW|21|61|72|80,58,56,63,40,43,55,38|L|3|3|181|Spain|32001
Adri Suárez|GK|21|61|68|22,26,50,12,9,50,40,11|R|4|1|190|Spain|12010`,
"LEG":`
Morata|ST|33|78|78|77,77,72,76,32,74,64,81|R|4|3|190|Spain|10012
Álvaro Tejero|RB/LB/CM|30|73|73|76,66,73,72,66,67,80,63|R|4|3|174|Spain|12112
Álex Sancris|RW/LW|29|73|73|78,69,70,69,29,61,76,42|R|5|3|181|Spain|22013
Dani Rodríguez|LW/AM/CM|38|72|72|68,68,73,71,60,59,61,56|R|3|3|178|Spain|13012
Yassine Kechta|CM/AM|24|72|75|56,60,72,74,63,63,79,49|L|3|3|174|Morocco|02012
Raúl Fernández|GK|38|71|71|38,32,48,15,18,75,40,13|R|2|1|195|Spain|2a313
Amadou Diawara|DM/CM/CB|29|71|71|60,57,65,71,71,74,72,56|R|3|2|183|Guinea|51012
Atienza|CM/DM|27|71|72|50,62,62,66,67,76,77,42|R|3|3|186|Spain|13011
Ismaël Gharbi|LW/AM/CM|22|71|78|72,64,67,77,41,54,64,45|R|4|3|173|Tunisia|12111
Rubén Peña|RB/RW|35|70|70|69,67,68,70,67,65,67,72|R|3|4|170|Spain|03112
Javi Hernández|LB/CB/DM|28|70|70|68,56,66,66,67,71,76,62|L|2|3|181|Spain|12312
Alex Millán|ST|26|70|71|74,69,60,68,35,75,69,67|R|3|3|182|Spain|02010
Zico Buurmeester|CM/DM/AM|24|70|73|64,63,67,71,64,69,84,60|R|3|3|183|Holland|1a110
Lalo Aguilar|CB/RB/DM|24|70|73|65,32,49,56,71,77,77,70|R|3|2|188|Spain|03312
Melero|CM/AM/DM|32|68|68|37,71,71,63,65,66,47,76|R|3|3|183|Spain|3a012
Patrick Soko|ST/LW/RW|28|68|68|89,67,62,68,34,77,82,60|R|3|3|181|Cameroon|51014
Luca Zidane|GK|28|68|68|40,29,54,17,13,50,40,12|R|3|1|183|Algeria|02332
Franquesa|LB/LW|29|68|68|72,52,63,66,63,62,60,52|L|2|2|175|Spain|12112
Marvel|CB/LB/DM|23|68|72|74,34,55,51,63,85,76,64|L|3|2|184|Spain|51001
Ignasi Miquel|CB|33|67|67|36,35,55,55,66,70,56,68|L|3|2|188|Spain|12112
Roberto López|AM/CM/RW|26|67|68|44,69,70,68,48,56,69,25|L|2|3|178|Spain|22031
Rubén Pulido|CB|25|67|70|62,37,52,61,66,70,54,69|R|3|2|184|Spain|03033
Naim García|LW/RW/LB|24|67|71|78,61,63,67,43,43,68,45|L|3|3|179|Spain|23002
Benjamin Pauwels|LW/RW|21|64|74|82,55,58,67,26,58,63,35|R|3|3|180|Belgium|31011
Unax del Cura|ST/AM/CM|21|64|76|59,64,61,65,46,63,54,59|R|3|3|183|Spain|13110
Andrés Campos|RW/LW/AM|24|63|66|70,61,61,63,32,59,62,57|L|3|3|178|Spain|13012
Marcos Leiva|RB/CM/DM|21|63|73|63,52,61,61,59,66,64,53|R|3|2|174|Spain|1a011
Alfred Gøthler|ST/RW/LW|19|62|79|68,63,58,65,46,51,60,50|R|3|2|181|Denmark|0a501
Gift Siame|AM/CM/RW|20|58|66|62,59,56,58,39,53,56,43|R|4|2|179|Zambia|61012`,
"WOB":`
Maximilian Arnold|DM/CM|32|79|79|62,80,79,76,75,75,78,58|L|2|3|184|Germany|12311
Christian Eriksen|AM/DM/CM|34|77|77|60,74,82,76,53,56,82,49|R|5|4|181|Denmark|13422
Timon Wellenreuther|GK|30|76|76|52,30,50,22,10,71,40,18|R|4|1|188|Germany|0a431
Mattias Svanberg|CM/DM|27|76|77|75,70,74,76,66,73,76,32|R|3|3|185|Sweden|13401
Joakim Mæhle|LB/RB/LW|29|76|76|80,56,69,73,72,75,78,64|R|3|3|185|Denmark|02302
Denis Vavro|CB|30|76|76|68,59,58,57,76,81,73,80|R|2|2|189|Slovakia|12412
Fabian Reese|LW/ST/RW|28|75|75|82,74,69,73,42,78,85,67|R|3|3|187|Germany|13102
Vinicius Souza|DM/CM|27|75|76|64,57,65,68,75,82,77,71|R|3|2|187|Brazil|41112
Saël Kumbedi|RB/RW|21|75|85|77,45,68,76,70,62,75,54|R|3|3|175|France|61000
Yannick Gerhardt|CM/DM|32|74|74|60,70,72,73,70,74,70,57|L|3|3|184|Germany|1a423
Hauke Wahl|CB|32|74|74|56,32,56,64,75,76,79,67|R|3|2|189|Germany|12413
Aaron Zehnter|LB/LW|21|74|83|74,68,74,72,68,63,79,52|L|4|3|180|Germany|13311
Elvis Rexhbeçaj|CM/DM/AM|28|73|73|59,67,70,73,68,74,75,58|L|3|2|181|Kosovo|02313
Alexander Bernhardsson|RW/ST/AM|27|73|74|85,72,65,73,49,71,79,64|L|4|3|185|Sweden|02401
Robert Glatzel|ST|32|72|72|58,72,51,66,30,76,65,81|R|4|2|193|Germany|31012
Fraser Hornby|ST/AM|26|72|73|64,71,63,62,25,77,61,79|R|2|2|195|Scotland|13222
Aster Vranckx|CM/DM|23|72|77|49,65,70,74,70,70,61,67|R|4|3|183|Belgium|31012
Kilian Fischer|RB/CB|25|72|74|82,38,64,67,66,70,76,59|R|3|2|181|Germany|1a312
Bence Dárdai|AM/CM/DM|20|72|79|64,62,69,75,44,58,66,57|R|3|3|189|Hungary|1a100
Muhammed Damar|AM/LW/CM|22|72|76|61,66,71,74,38,61,69,49|R|4|4|185|Germany|24011
Jonas Adjetey|CB|22|70|78|68,23,47,50,71,69,67,67|R|4|2|188|Ghana|61002
Kento Shiogai|ST|21|69|76|84,69,55,70,22,61,67,63|R|4|2|180|Japan|23303
Pavao Pervan|GK|38|69|69|28,28,43,14,16,54,40,15|R|4|1|194|Austria|12112
Rogério|LB/LW|28|69|69|62,53,68,74,69,50,36,61|L|3|3|178|Brazil|41001
Alessio Besio|ST/AM|22|67|74|71,66,56,65,31,67,63,64|L|3|2|186|Switzerland|0a603
Cleiton|CB|23|66|73|58,34,40,47,67,69,55,69|L|2|2|194|Brazil|49010
Mathys Angély|CB/DM|19|61|77|44,30,48,56,62,63,59,62|L|3|2|190|France|35111
Pharell Hensel|CM/DM/AM|19|61|79|64,53,64,62,52,55,49,50|R|2|3|181|Germany|1a302
Eryk Grzywacz|DM/CB/CM|20|60|69|60,45,58,61,57,60,61,56|R|3|2|184|Poland|12201`,
"HDH":`
Patrick Mainka|CB|31|76|76|50,44,51,53,78,82,80,80|R|3|2|194|Germany|12412
Marnon Busch|RB/CB/RW|31|72|72|78,53,64,68,67,74,73,57|R|2|2|181|Germany|2a133
Mathias Honsak|LW/ST/LB|29|72|72|82,69,68,72,57,69,67,55|L|4|3|188|Austria|32112
Budu Zivzivadze|ST|32|72|72|66,72,58,67,35,73,66,73|R|4|2|189|Georgia|10233
Jan Schöppner|DM/CM|27|72|73|65,57,62,63,74,80,90,80|R|3|2|190|Germany|1a311
Julian Niehues|DM/CM|25|72|75|52,61,61,64,73,79,72,71|R|3|2|195|Germany|13232
Leart Paçarada|LB/LW|31|71|71|66,47,73,71,65,68,75,57|L|3|3|184|Kosovo|12312
Jonas Föhrenbach|LB/LW/CB|30|71|71|68,43,60,63,70,72,75,69|L|2|2|184|Germany|13213
Tim Siersleben|CB|26|71|72|62,42,51,55,72,73,56,70|L|1|2|187|Germany|13313
Frank Feller|GK|22|70|75|30,30,52,15,8,41,40,13|R|3|1|183|Germany|1a312
Alessandro Vogt|ST|21|69|80|68,70,47,64,25,73,68,67|R|2|3|186|Switzerland|12204
Thomas Dähne|GK|32|69|69|47,30,48,18,10,68,40,17|R|4|1|193|Germany|0a414
Marcel Costly|RW/RB/ST|30|69|69|88,57,60,70,57,72,92,48|R|3|3|183|Germany|31203
Sirlord Conteh|ST/RW|30|69|69|94,64,56,70,37,63,71,58|R|2|3|179|Germany|61033
Luca Kerber|CM/DM|24|69|72|63,62,65,69,67,72,79,65|R|3|3|180|Germany|14113
Oualid Mhamdi|RB/RW|23|69|76|82,59,62,64,64,69,77,67|R|3|2|186|Morocco|12011
Mikkel Kaufmann|ST/LW/RW|25|68|71|78,67,54,65,25,71,68,63|R|3|3|190|Denmark|02502
Christian Conteh|RW/ST/AM|26|68|69|92,60,51,74,28,58,73,47|R|3|3|181|Germany|51011
Michael Heule|LB/LW|25|68|70|71,53,61,69,61,59,78,48|R|3|2|172|Switzerland|13704
Paul Hennrich|LW/AM/ST|21|67|76|77,62,66,67,38,55,52,46|L|3|3|181|Germany|13504
Maximilian Breunig|ST|25|65|68|58,65,52,62,26,68,61,63|L|3|2|195|Germany|02410
Adam Kölle|CB|20|63|74|46,35,38,41,63,69,53,68|R|3|2|195|Germany|12312
Yannik Wagner|LW/ST|19|60|74|68,60,54,64,30,50,49,51|L|3|3|181|Germany|12213
Marko Zrilić|DM/CM|18|59|74|58,43,52,55,57,67,65,55|R|3|2|181|Croatia|12301
Paul Tschernuth|GK|24|59|62|18,26,42,16,6,41,40,12|R|2|1|186|Austria|13513
Felix Mark|GK|18|58|74|16,26,40,9,7,60,40,11|R|2|1|181|Germany|02401`,
"STP":`
Eric Smith|CB/DM/CM|29|74|74|66,59,67,67,73,76,67,68|R|3|2|192|Sweden|13412
Mathias Rasmussen|CM/AM/DM|28|73|73|70,68,72,77,64,67,76,58|L|3|3|180|Norway|1a301
Joel Chima Fujita|AM/DM/CM|24|73|76|71,61,68,77,62,73,79,50|R|3|3|175|Japan|31002
Mathias Pereira Lage|ST/LW/AM|29|72|72|78,72,74,73,58,67,89,68|R|3|4|180|Portugal|22031
Martijn Kaars|ST|27|72|73|78,71,67,70,36,72,87,65|R|3|3|183|Holland|1a301
Branimir Hrgota|AM/ST/CM|33|71|71|74,72,67,71,25,65,78,51|L|4|3|185|Sweden|12311
Tomoya Andō|CB|27|70|71|60,34,50,53,71,71,69,68|R|2|2|190|Japan|22302
Marcus Mathisen|CB/DM|30|70|70|58,55,60,62,69,80,79,67|R|4|2|185|Denmark|12412
Arkadiusz Pyrka|RB/RW/LW|23|70|76|84,56,60,68,65,63,79,48|R|3|3|177|Poland|13302
Adam Dźwigała|CB/RB|30|69|69|70,44,54,56,67,73,64,66|R|3|2|185|Poland|13112
Dimitar Mitov|GK|29|69|69|60,32,49,19,16,68,40,17|R|3|1|193|Bulgaria|13030
David Nemeth|CB|25|69|72|50,29,47,51,69,76,56,68|R|4|2|191|Austria|13203
Louis Oppie|LB/LW/CM|24|69|72|73,60,65,66,64,78,86,63|L|3|2|184|Germany|13713
Lars Ritzka|LB/CB/LW|28|68|68|70,48,62,65,64,65,68,52|L|3|2|185|Germany|13212
Connor Metcalfe|CM/RW/AM|26|68|69|68,60,66,70,62,73,69,55|L|4|3|183|Australia|0a430
Ricky-Jade Jones|ST/LW|23|68|73|93,64,54,66,29,66,59,61|R|3|3|183|England|54010
Abdoulie Ceesay|ST|22|67|71|70,67,48,65,26,67,63,62|R|3|2|185|Gambia|51012
Taichi Hara|ST/RW/LW|27|67|68|59,65,58,64,26,71,65,70|R|4|2|190|Japan|22002
Ben Voll|GK|25|67|69|24,29,46,13,9,67,40,13|R|3|1|195|Germany|0a332
Erik Ahlstrand|RW/ST/CM|24|65|67|72,56,59,65,36,57,56,32|L|3|3|184|Sweden|0a201
Gísli Þórðarson|DM/CM|21|64|75|70,49,59,62,58,64,65,44|R|3|2|191|Iceland|02401
Scott Banks|RW/LW|24|64|68|76,60,59,63,35,56,67,49|L|4|3|183|Scotland|02301
Rony Jansson|RB/CB/RW|22|64|71|68,33,61,60,59,65,75,56|R|3|3|181|Finland|02502
Sam Klein|CM/DM|22|63|70|66,54,57,61,58,72,72,52|R|3|2|188|Australia|13501
Simon Spari|GK|24|61|64|24,27,43,8,6,63,40,11|R|3|1|196|Austria|12222
Marwin Schmitz|DM/AM/CM|19|59|71|59,34,54,57,57,54,54,50|R|3|2|181|Germany|03311
Nick Schmidt|CM/DM|18|58|72|66,39,57,63,56,49,52,49|R|3|3|181|Japan|22011`,
"BSC":`
Josip Brekalo|LW/AM/CM|28|73|73|74,71,72,77,38,55,67,45|R|4|4|175|Croatia|1a012
Paul Seguin|DM/CM|31|71|71|53,61,72,69,67,73,84,66|R|3|3|186|Germany|23303
Mads Pedersen|LB/RB/LW|29|70|70|72,52,65,71,66,64,62,48|L|3|3|174|Denmark|10413
Jón Dagur Þorsteinsson|LW|27|70|71|80,64,65,73,39,73,80,33|R|4|3|177|Iceland|12510
Márton Dárdai|CB|24|70|74|68,36,68,62,70,73,74,67|L|3|2|188|Hungary|12411
Linus Gechter|CB/RB|22|70|74|64,34,56,52,69,78,75,71|R|3|2|191|Germany|12311
Deyovaisio Zeefuik|LB/RB/CB|28|69|69|82,41,59,64,63,78,81,55|R|3|2|177|Holland|59023
Luca Schuler|ST|27|69|70|84,66,45,63,32,77,76,70|R|2|2|190|Germany|12403
Niklas Kolbe|CB/LB/DM|29|68|68|73,25,42,45,67,75,72,70|L|3|2|196|Germany|02301
Farid Alfa-Ruprecht|RW/LW|20|68|78|90,61,59,69,35,53,60,47|R|3|3|181|Germany|44002
Marius Gersbeck|GK|31|67|67|42,29,46,22,14,57,40,15|L|3|1|187|Germany|1a113
Sebastian Grønning|ST|29|67|67|66,65,54,65,32,74,67,71|R|3|2|188|Denmark|03313
Kevin Sessa|CM/DM/RW|26|67|68|78,63,65,73,61,56,71,58|R|3|3|175|Germany|23012
Julian Eitschberger|RB/RW|22|67|74|77,50,63,67,62,63,74,49|R|3|2|181|Germany|0a501
Pascal Klemens|DM/CB|21|67|78|68,37,57,61,68,71,70,64|R|2|2|186|Germany|12212
Gustav Christensen|LW/RW/RB|21|65|73|76,61,57,68,26,51,63,53|R|2|3|178|Denmark|13402
Konstantin Heide|GK|20|63|71|45,25,49,21,8,51,40,11|R|3|1|189|Germany|02703
Boris Mamuzah Lum|DM/CM|18|62|73|72,40,56,65,61,52,42,52|R|4|2|173|Germany|61001
Selim Telib|CM/DM|20|60|70|60,48,57,61,56,58,55,52|R|3|2|181|Egypt|32001
Tim Goller|GK|21|60|68|22,25,40,10,7,62,40,14|R|2|1|193|Germany|13402
Soufian Gouram|CM/DM|20|58|68|55,48,57,62,49,60,58,49|L|3|2|187|Estonia|13202
Niklas Hildebrandt|ST|18|57|74|56,57,42,55,24,64,52,56|R|3|2|190|Germany|03312
Kian Todorovic|CM/DM|19|57|68|68,53,59,58,51,54,60,50|R|3|2|181|Turkey|12201
Jerome Diallo|CB|17|56|74|62,40,46,45,57,56,57,58|R|3|2|181|Germany|61001
Mayson Grothe|LB/LW|17|56|77|69,44,51,51,53,54,55,54|L|2|2|181|Germany|02401`,
"H96":`
Marcel Hartel|AM/CM/LW|30|76|76|72,73,74,76,59,65,92,53|R|4|3|177|Germany|12131
Benjamin Källman|ST/AM|28|72|72|81,69,59,69,23,80,84,72|R|3|2|181|Finland|02214
Pascal Loretz|GK|23|72|76|44,32,52,22,22,72,40,17|R|3|1|191|Switzerland|03601
Maurice Neubauer|LB/LW/RB|30|72|72|76,50,68,68,66,69,86,54|L|3|2|180|Germany|1a512
Boris Tomiak|CB/DM/CM|27|71|72|72,47,48,45,71,80,76,72|R|3|2|191|Germany|12312
Lars Gindorf|AM/ST|24|70|74|64,76,64,71,37,61,68,54|R|3|3|181|Germany|06512
Mustapha Bundu|RW/AM/ST|29|70|70|84,66,64,71,44,71,73,52|R|4|3|189|Sierra Leone|51022
Virgil Ghiță|CB|28|70|70|70,44,53,52,68,81,82,75|R|2|2|186|Romania|13113
Stefán Teitur Þórðarson|CM/DM|27|70|71|63,66,68,68,66,66,76,59|R|4|2|189|Iceland|16501
Jean Hugonet|CB|26|69|70|66,46,63,61,69,74,81,66|R|3|2|186|France|13023
Kolja Oudenne|LW/RW/AM|24|69|72|76,62,66,70,39,58,67,42|R|3|3|183|Sweden|03431
Ime Okon|CB|22|68|75|77,30,46,59,68,72,65,65|R|3|2|187|South Africa|51013
Benedikt Pichler|ST/AM|29|68|68|72,66,61,64,33,72,71,71|R|3|3|189|Austria|12204
Waniss Taïbi|CM/AM/LW|24|68|71|52,57,68,69,56,67,87,51|R|3|3|183|France|31010
Emir Sahiti|RW|27|68|69|72,65,66,72,41,63,66,52|R|4|3|174|Kosovo|12112
Hayate Matsuda|RW/LW/LB|22|67|71|86,40,59,68,58,49,77,43|L|2|3|173|Japan|2a102
Husseyn Chakroun|LW/AM/ST|21|67|79|76,56,62,71,21,49,68,41|L|4|3|174|Lebanon|13032
Bastian Allgeier|CB/RW/RB|24|67|70|76,39,63,64,65,76,81,60|R|3|2|194|Germany|02111
Leo Weinkauf|GK|30|66|66|35,24,38,11,15,59,40,10|R|3|1|198|Germany|0a413
Franz Roggow|DM/CM/CB|24|65|68|61,59,62,62,63,70,75,66|L|4|2|186|Germany|1a313
Tom Hobrecht|ST/LW|19|62|72|62,65,55,65,20,45,53,62|R|3|2|183|Germany|13501
Noah Engelbreth|DM/CM/CB|21|61|69|55,33,52,52,61,59,45,62|R|3|2|186|Germany|03201
Taycan Etçibasi|ST/AM/LW|19|59|74|68,59,50,64,26,56,60,46|R|3|3|181|Germany|12001
Alexander Vogel|AM/LW/CM|20|59|67|66,49,61,60,36,46,48,42|R|3|2|181|Germany|02401
Denis Husser|ST|18|58|73|60,55,40,53,22,65,58,61|R|3|2|196|Germany|03102
Mwisho Mhango|CM/AM/DM|18|58|70|70,44,55,68,44,48,51,31|R|3|2|167|Malawi|61004
Yunus Ünal|LW/LB/RW|18|58|74|64,54,53,62,40,46,44,39|L|3|2|181|Germany|12001
Jonas Schwanke|GK|19|57|72|30,26,40,14,5,68,40,12|L|3|1|192|Germany|12104
Taycan Kurt|LW/ST/RW|18|55|72|74,48,48,57,25,44,37,40|R|3|2|188|Germany|13301`,
"FCN":`
Maxime Dupé|GK|33|74|74|45,32,53,16,9,71,40,13|R|3|1|188|France|10514
Ibrahima Sissoko|DM/CM|28|74|74|54,60,69,67,71,83,82,70|R|4|3|193|Mali|51023
Frédéric Guilbert|RB/DM|31|73|73|68,47,67,70,71,69,66,69|R|3|3|178|France|1a313
Johann Lepenant|CM/AM/DM|23|73|79|64,60,72,74,72,73,85,53|R|3|3|176|France|13311
Louis Leroux|CM/LB/DM|20|71|81|66,62,68,72,65,63,82,49|L|2|3|184|France|12111
Tylel Tati|CB|18|71|88|69,36,54,56,71,74,65,72|L|2|2|192|France|59102
Kelvin Amian|RB/CB/RW|28|71|71|77,48,58,65,71,77,80,66|R|3|2|181|France|41013
Mathieu Cafaro|LW/RW|29|71|71|74,67,70,73,47,64,76,47|R|3|4|178|France|13012
Ignatius Ganago|ST/LW|27|71|72|78,71,61,74,34,66,56,65|R|3|3|176|Cameroon|54014
Mostafa Mohamed|ST|28|71|71|66,71,58,64,38,76,69,76|R|5|3|185|Egypt|2a012
Killian Corredor|LW/AM/ST|25|71|74|80,69,67,72,27,66,81,60|R|3|4|181|France|03221
Fabien Centonze|RB/LB|30|70|70|67,51,72,68,67,68,64,59|R|3|2|181|France|22012
Lucas Perrin|CB|27|70|71|34,35,51,55,70,77,75,72|R|2|2|188|France|22031
Dehmaine Tabibou|CM/RW/AM|21|69|80|65,56,71,74,54,60,67,55|L|2|4|181|France|41011
Saïdou Sow|CB|24|69|72|58,41,53,60,68,74,43,70|R|3|2|187|Guinea|61014
Balthazar Pierret|DM/CM|26|69|70|66,51,59,65,68,74,74,66|R|3|2|186|France|0a513
Antoine Joujou|LW/RW|23|68|73|70,65,63,71,22,53,44,54|R|3|3|189|France|31032
Wilitty Younoussa|CM/AM|24|66|70|72,49,58,70,67,57,85,62|R|3|2|174|Cameroon|61011
Bahmed Deuff|DM/CM|20|65|76|64,50,59,65,62,74,54,66|R|3|3|196|Mauritania|51201
Lamine Diack|DM/CM/CB|25|65|67|74,59,60,62,63,70,70,59|R|3|2|186|Senegal|61012
Sékou Doucouré|CB|21|64|72|60,24,43,49,65,63,59,68|R|3|2|187|France|49002
Malang Gomes|DM/CM|21|63|75|58,34,54,61,61,62,67,48|R|3|2|175|France|51001
Moustapha Dabo|RW|18|63|77|78,56,58,65,29,44,45,41|L|3|4|181|France|61001
Alexis Mirbach|GK|21|60|68|38,26,38,12,13,53,40,13|R|2|1|192|France|13221
Hugo Lamy|RB|22|60|65|60,36,53,55,58,50,61,47|R|2|2|181|France|12202
Sacha Ziani|DM/CM|22|59|65|60,38,52,63,55,53,63,41|R|3|3|181|France|22002`,
"MET":`
Téji Savanier|AM/CM/DM|34|73|73|58,72,76,76,62,69,68,47|R|5|4|172|France|12032
Jonathan Fischer|GK|24|71|74|44,30,53,22,5,73,40,12|L|3|1|197|Denmark|12301
Nampalys Mendy|DM/CM|34|71|71|55,55,68,72,71,67,58,65|R|3|3|168|Senegal|51024
Jessy Deminguet|DM/CM/CB|28|71|71|66,64,72,71,64,73,86,62|L|3|3|178|France|0a312
Maxime Colin|LB/RB/DM|34|69|69|64,43,61,66,69,69,67,69|R|4|2|180|France|23232
Florian Miguel|LB|29|69|69|66,53,61,67,67,78,80,66|L|2|2|179|France|23011
Alpha Touré|DM/CM|20|68|80|66,51,62,66,67,64,67,58|L|3|2|180|Senegal|51510
Pape Sy|GK|29|68|68|28,27,48,12,12,80,40,12|R|2|1|206|Senegal|51011
Pape Moussa Fall|ST|22|68|72|51,69,46,65,30,74,65,74|R|3|2|203|Senegal|61000
Bouna Sarr|RB/RW|34|68|68|60,65,70,72,65,62,53,64|R|3|3|178|Senegal|51012
Jean Ruiz|CB|28|68|68|76,42,61,63,66,77,78,68|R|3|2|188|France|13412
Cristian Devenish|CB/RB/DM|25|68|70|50,36,45,48,67,74,62,65|R|2|2|192|Colombia|51032
Urie-Michel Mboula|CB|23|67|74|61,24,41,50,69,69,59,63|L|2|2|185|Gabon|59012
Giorgi Abuashvili|LW/RW|23|67|73|74,60,60,73,26,59,68,38|R|3|3|175|Georgia|12213
Morgan Bokele|LW/RW|22|66|73|78,59,59,70,27,55,58,40|R|3|3|175|Cameroon|59012
Nathan Mbala|LW/RW|18|65|82|72,61,61,68,33,58,57,44|L|2|3|179|Congo DR|54031
Ibou Sané|ST|21|65|76|76,64,52,65,22,56,54,67|R|4|2|179|Senegal|64010
Ousmane Ba|GK|24|63|65|28,32,41,14,9,56,40,9|R|2|1|185|Senegal|61001
Idris Mohamed|CB|22|62|67|58,32,38,44,62,70,62,54|R|2|2|181|Comoros|51002
Joseph Mangondo|ST|20|60|68|78,59,49,61,23,60,55,53|L|2|3|185|France|54032
Édouard Soumah-Abbad|LW/RW|23|59|65|72,51,54,60,29,40,46,37|R|3|2|181|France|51002
Jahyann Pandore|CM/DM|18|59|77|65,49,56,65,51,51,61,47|R|3|3|175|France|35001
Tahirys dos Santos|LB|20|58|65|69,34,44,55,55,54,62,36|L|2|2|181|France|51001`,
"STE":`
Jakob Breum|AM/DM/CM|22|75|80|68,72,73,77,38,63,88,48|R|2|3|178|Denmark|13311
Zuriko Davitashvili|LW|25|74|76|90,64,68,77,25,62,79,33|R|3|4|175|Georgia|13130
Gautier Larsonneur|GK|29|73|73|52,36,52,23,15,59,40,14|R|2|1|181|France|12031
Julien Le Cardinal|CB|28|73|73|72,31,63,65,73,77,78,70|R|2|2|184|France|13021
Irvin Cardona|RW|28|72|72|88,71,64,71,30,74,83,72|R|3|3|185|Malta|12411
Augustine Boakye|RW/AM/LW|25|72|75|88,64,62,74,30,61,83,38|L|3|3|178|Ghana|61011
Thierno Ballo|LW/ST|24|71|74|88,64,64,74,50,49,73,42|R|3|4|172|Austria|51011
Chico Lamba|CB|23|71|77|78,43,53,65,69,83,79,68|R|2|2|190|Portugal|61013
Sohaïb Naïr|CB|24|70|74|65,28,49,56,70,74,70,70|R|3|2|186|Algeria|33031
Tamar Svetlin|CM/AM/DM|25|70|74|72,65,68,72,58,66,90,44|R|3|3|177|Slovenia|0a113
Mickaël Nadé|CB|27|70|71|33,30,45,50,70,83,77,68|L|2|2|188|France|61022
Maxime Bernauer|CB/DM|28|70|70|66,53,72,68,69,78,74,68|R|3|2|186|France|12511
Pierre Ekwah|CM/DM|24|70|72|60,66,66,67,66,75,80,53|L|3|3|189|France|54011
João Ferreira|RB/CB/DM|25|70|74|80,41,60,65,67,76,74,65|R|3|2|185|Portugal|12112
Áron Csongvai|CM/DM/CB|25|70|73|60,63,69,63,67,77,83,59|R|3|2|186|Hungary|0a100
Aïmen Moueffek|CM/DM|25|69|72|70,56,66,71,64,70,71,51|R|3|3|179|Morocco|3a011
Mamour Ndiaye|GK|20|68|75|41,29,50,14,15,57,40,13|R|3|1|190|Senegal|61002
Ben Old|LB/LW|23|68|73|84,58,63,71,59,72,78,41|L|2|3|173|New Zealand|13213
Mahmoud Jaber|CM/DM|26|67|68|67,40,61,72,58,65,71,43|R|2|2|181|Israel|2a010
Ebenezer Annan|LB/LW|23|66|71|72,27,53,57,65,70,69,63|L|3|2|178|Ghana|64011
Kévin Pedro|RB/CB/LB|20|65|72|69,28,50,60,64,68,70,62|R|3|2|183|France|69011
Joshua Duffus|ST/RW/AM|21|63|71|78,62,53,67,38,65,68,45|R|2|3|181|England|54013
Nadir El Jamali|CM/RW/AM|19|62|74|70,52,61,65,48,60,63,48|R|4|2|181|France|31011
Lucas Lavallée|GK|23|62|69|30,26,40,14,10,59,40,10|R|3|1|181|France|12302
Djylian N'Guessan|ST|17|61|76|75,60,45,64,24,57,66,60|R|3|3|180|France|32011
Lassana Traoré|LB|19|60|72|72,28,42,52,55,71,78,44|L|2|2|181|Senegal|51011
Strahinja Stojković|RB|19|60|75|61,29,47,53,60,75,65,69|R|3|2|188|Serbia|13102
Paul Eymard|CM/DM|18|58|74|70,53,58,58,55,59,60,57|R|3|3|185|France|54000
Marten-Chris Paalberg|ST|17|57|77|62,56,47,56,25,57,54,55|R|4|2|188|Estonia|02401`,
"MHS":`
Julien Laporte|CB|32|73|73|53,29,46,49,73,79,69,75|R|3|2|185|France|13313
Florian Tardieu|CM/DM/AM|34|70|70|34,59,70,68,66,74,84,65|R|3|3|181|France|13111
Théo Sainte-Luce|LB/LW|27|70|71|76,47,59,69,65,65,76,48|L|2|3|176|France|33011
Enzo Tchato|RB/RW|23|70|74|90,45,60,64,65,71,73,59|R|2|2|181|Cameroon|59012
Simon Ngapandouetnbu|GK|23|69|77|22,28,44,16,6,55,40,25|R|3|1|186|Cameroon|51011
Yassine Benhattab|RW|23|69|75|84,51,65,77,35,41,60,42|L|3|4|170|France|22010
Khalil Fayad|CM/DM/LW|22|69|75|66,59,68,75,63,46,62,44|R|3|3|172|Morocco|23310
Nicolas Pays|RW/ST|23|68|73|92,55,64,67,39,68,73,46|L|2|3|180|France|13313
Daylam Meddah|CB/DM/CM|23|67|74|69,51,62,66,65,73,72,65|R|3|2|187|France|34311
Mamadou Camara|ST/LW/RW|25|67|70|77,65,58,66,27,68,81,71|R|3|3|184|Mali|61010
Mathieu Michel|GK|34|66|66|49,30,44,13,13,63,40,19|R|2|1|189|France|12314
Théo Chennahi|DM/CM|21|65|75|66,56,64,65,59,71,72,39|R|3|3|181|France|1a111
Everson Junior|DM/CM|22|65|69|77,56,61,68,57,72,80,34|R|3|2|181|France|34312
Yanis Issoufou|LW|19|65|81|72,54,62,66,55,61,58,45|L|2|3|181|France|41000
Yaël Mouanga|CB/DM/CM|21|64|73|49,26,44,58,64,67,59,57|R|2|2|183|France|59001
Naoufel El Hannach|RB/CB/DM|19|64|79|66,32,55,58,64,67,64,60|R|3|2|183|Morocco|13000
Wilfried Ndollo Bille|RB|21|63|73|68,32,48,61,59,68,75,49|R|3|2|172|Cameroon|51013
Junior Ndiaye|ST/AM/RW|21|62|71|67,61,51,63,20,64,58,59|L|3|2|181|United Arab Emirates|61001
Noah Vidal-Cartoux|CM/AM/DM|18|61|74|70,42,61,65,62,45,49,45|R|3|3|174|France|13310
Axel Gueguin|RW/LW/CB|21|61|68|76,55,54,67,33,41,46,48|L|2|3|172|France|03210
Nabil Homssa|CM/DM|24|60|63|64,52,57,64,53,70,76,42|R|2|2|181|France|25112
Viktor Džodić|GK|19|58|70|22,25,40,14,10,33,40,12|R|2|1|186|Serbia|13110
Grégory Ayem|CM/AM/DM|20|57|65|66,48,58,57,54,67,64,39|R|3|2|181|France|61001
Daryll Benlahlou|ST/RW/LW|20|57|64|62,56,47,56,17,49,56,55|R|3|2|181|Algeria|32001
Kevin Kamdem|GK|20|57|67|30,23,38,16,8,71,40,10|R|2|1|181|Cameroon|61001`,
"SDR":`
Théo Leoni|CM/DM|26|73|74|70,67,72,72,69,70,82,61|L|3|2|174|Belgium|12112
Daouda Guindo|LB/LW|23|73|79|84,49,62,72,69,69,78,67|L|3|3|183|Mali|59011
Sambou Soumano|ST|25|72|76|70,74,58,72,28,56,58,73|R|3|3|181|Senegal|61022
Oumar Diakité|ST|22|72|77|82,71,57,70,21,71,67,71|R|3|2|181|Côte d'Ivoire|64002
Akieme|LB/LW|28|71|71|80,52,56,68,66,77,89,65|L|3|3|175|Spain|51013
Joseph Okumu|CB|29|71|71|76,41,56,62,69,78,70,76|R|3|2|193|Kenya|61010
Reda Khadra|AM/LW/ST|25|71|74|84,65,67,77,49,67,53,56|R|3|3|175|Germany|34113
Youssef El Kachati|ST|26|70|71|90,72,59,70,30,61,68,55|R|3|3|185|Morocco|22010
Mory Gbane|DM/CM/CB|25|70|73|46,41,59,61,67,81,80,67|R|2|2|188|Côte d'Ivoire|64012
Mohamed Daramy|ST/LW/AM|24|69|71|83,67,65,73,27,66,69,54|R|3|4|180|Denmark|61021
Tom Ritzy Hülsmann|GK|22|68|75|26,28,48,10,8,65,40,10|R|3|1|205|Germany|13201
Yaya Fofana|CM/DM|22|67|74|72,54,62,71,62,62,69,51|R|3|3|181|Côte d'Ivoire|51010
Martial Tia|AM/CM/DM|19|67|78|68,61,65,70,46,63,67,52|R|3|3|178|Mali|61011
Samuel Kotto|CB|22|67|75|70,35,53,57,63,81,68,68|L|2|2|190|Cameroon|51312
Elie N'Tamon|CB|22|66|72|41,33,46,50,66,71,49,67|R|2|2|188|Côte d'Ivoire|69013
Alexis Sauvage|GK|34|66|66|44,28,42,17,11,71,40,12|R|3|1|186|France|10233
Yohan Demoncy|ST/AM/CM|30|66|66|65,61,66,68,57,76,83,63|R|2|3|181|France|12222
Amine Salama|ST/LW/AM|26|66|67|84,64,56,65,24,58,41,66|R|3|3|192|France|31011
John Patrick|CM/DM|22|65|72|74,55,58,67,57,74,80,55|R|3|3|193|Republic of Ireland|45311
Quentin Paris|ST/LW/AM|19|64|78|73,60,52,69,25,57,58,63|R|3|3|187|France|1a110
Hafiz Umar Ibrahim|ST|20|64|74|78,62,44,60,26,66,58,63|L|3|2|190|Nigeria|54001
Armel Zohouri|RB/CB|25|61|65|66,30,52,56,58,64,62,59|R|2|2|181|Côte d'Ivoire|61002
Soumaïla Sylla|GK|22|60|65|50,26,41,15,8,62,40,13|R|2|1|191|Guinea|51000
Tidiane Diarrassouba|RW|17|59|80|68,60,52,60,22,48,54,46|L|3|2|181|France|61001
Jean Mambuku|RB|18|58|74|65,24,50,50,55,57,59,47|R|3|2|181|Italy|61001
John Otomewo|DM/CM|19|57|74|62,36,51,59,53,59,62,51|R|2|2|181|Nigeria|61001
Arone Gadou|ST|17|57|78|64,57,46,53,23,49,53,59|R|3|2|181|France|61001
Edin Omeragić|GK|24|57|60|26,24,38,13,12,62,40,11|R|2|1|181|Switzerland|02202`,
"PIS":`
Mattéo Tramoni|AM/ST|26|74|75|87,70,70,77,53,61,79,60|R|3|3|175|Italy|13413
Simone Zanon|RB/RW|24|72|75|84,61,66,70,65,61,83,50|R|3|3|178|Italy|13211
Stefano Moreo|ST/AM|33|72|72|76,69,65,69,47,78,78,72|R|3|3|191|Italy|1a112
Simone Canestrelli|CB|25|72|76|58,44,52,55,74,78,89,70|R|3|2|192|Italy|12112
Felipe Loyola|CM/DM/AM|25|71|74|60,64,70,70,70,69,67,67|R|3|2|185|Chile|13111
Antonio Caracciolo|CB|36|71|71|42,32,48,58,72,79,77,69|R|3|2|185|Italy|13113
Simone Scuffet|GK|30|71|71|50,34,49,18,15,65,40,18|R|2|1|190|Italy|13013
Mehdi Léris|RW/RB|28|71|71|76,62,67,70,60,72,70,64|R|3|3|186|Algeria|32032
Adrian Šemper|GK|28|71|71|31,32,50,20,13,51,40,12|R|2|1|194|Croatia|12503
Samuele Angori|LW/LB|22|71|78|67,58,69,71,66,69,77,61|L|3|3|184|Italy|12101
Giuseppe Leone|CM/DM|25|70|73|68,60,68,69,66,73,84,62|R|3|2|183|Italy|23002
Andrea Petagna|ST|31|70|70|38,71,66,68,35,77,67,68|L|3|3|190|Italy|23013
Emanuel Vignato|AM/CM|25|70|74|67,63,69,74,39,49,66,51|R|4|4|175|Italy|32002
Filippo Pittarello|ST|29|70|70|72,68,61,65,43,84,75,72|R|3|3|192|Italy|22013
Omar Correia|CM/DM|26|68|69|58,57,63,68,64,74,82,59|R|3|3|187|France|54001
Arturo Calabresi|CB/RB|30|68|68|44,31,58,61,68,69,63,66|R|3|2|186|Italy|14131
Gabriele Piccinini|CM/DM|25|68|71|59,58,67,69,61,66,60,55|R|3|2|184|Italy|12402
Emanuele Rao|AM/ST|20|67|79|76,64,64,68,37,62,71,50|R|3|3|181|Italy|12002
Alessandro Confente|GK|28|67|67|32,28,57,18,12,58,40,13|R|1|1|194|Italy|13300
Tomás Esteves|RB/LB/AM|24|67|70|78,48,60,68,62,64,64,61|R|4|3|181|Portugal|12001
Nicholas Bonfanti|ST|24|67|71|72,69,53,67,29,51,62,69|R|2|3|178|Italy|13410
Malthe Højholt|DM/CM|25|66|68|56,44,58,66,62,56,71,46|R|3|2|181|Denmark|13610
Mateus Lusuardi|CB|22|66|73|47,29,47,50,66,70,62,69|L|3|2|190|Brazil|23321
Tommaso Marras|AM/RW/CM|22|65|71|68,58,63,67,36,61,69,51|L|3|3|183|Italy|13132
Rosen Bozhinov|CB|21|64|71|69,31,50,52,62,64,42,61|L|3|2|193|Bulgaria|13101
İsak Vural|CM/DM|20|63|73|51,58,62,67,51,43,37,55|R|3|2|183|Turkey|13300
Leonardo Loria|GK|27|63|64|26,28,43,16,10,68,40,17|R|3|1|195|Italy|13320
Daniel Denoon|CB|22|62|69|56,33,52,49,60,67,51,57|R|3|2|187|Switzerland|31013
Francesco Coppola|CB|21|62|73|56,26,39,47,63,63,55,68|R|3|2|195|Italy|14101`,
"CRE":`
Sebastiano Luperto|CB|29|75|75|56,48,60,62,77,76,77,76|L|3|2|190|Italy|24032
Federico Baschirotto|CB|29|75|75|64,53,60,58,74,90,87,74|R|3|2|187|Italy|22404
Jari Vandeputte|CM/LW/AM|30|72|72|79,65,72,75,63,58,74,45|R|4|3|177|Belgium|03211
Andrea Fulignati|GK|31|72|72|48,36,54,22,15,60,40,11|R|3|1|190|Italy|13313
Federico Bonazzoli|ST/AM|29|72|72|60,74,64,73,29,63,62,69|L|3|3|185|Italy|12112
Giuseppe Pezzella|LW/LB|28|72|72|77,62,68,69,68,75,85,65|L|3|3|187|Italy|2a032
Salvatore Elia|RB/LB/RW|27|72|73|86,67,66,72,64,67,81,61|R|3|3|183|Italy|13110
Matteo Bianchetti|CB|33|71|71|39,35,57,59,72,73,72,72|R|3|2|189|Italy|12112
Morten Thorsby|CM/AM|30|71|71|48,62,69,72,72,73,71,80|R|3|2|189|Norway|1a511
Michele Collocolo|CM/DM/AM|26|71|72|66,62,69,69,68,76,77,54|R|3|2|188|Italy|13012
Tommaso Barbieri|RB/RW|23|71|75|79,45,61,66,67,62,72,61|R|3|2|181|Italy|12001
Milan Đurić|ST|36|70|70|31,69,55,60,32,83,62,85|R|4|2|198|Bosnia and Herzegovina|13123
Simone Pontisso|CM/DM|29|70|70|64,64,70,69,64,74,76,65|R|3|2|184|Italy|12011
Alessandro Vogliacco|CB|27|70|71|64,36,54,56,71,68,65,68|R|3|2|186|Italy|12212
Tommaso Berti|AM/CM|22|69|77|69,66,69,74,52,59,90,50|R|3|3|171|Italy|13303
Alberto Grassi|CM/DM|31|69|69|44,62,67,70,66,61,70,63|R|3|2|183|Italy|12112
Manuel De Luca|ST|28|69|69|48,69,57,64,37,73,69,74|R|5|2|192|Italy|1a401
David Stückler|ST|21|68|80|75,67,51,68,24,72,74,68|R|3|2|188|Denmark|02501
Fabio Gerli|DM/CM|29|68|68|65,59,68,71,64,58,79,62|R|3|3|173|Italy|1a102
Marco Festa|GK|34|68|68|46,35,58,20,11,80,40,17|R|3|1|190|Italy|12233
Marco Nasti|ST|22|67|72|56,68,58,70,33,55,58,64|R|3|3|179|Italy|12212
Fellipe Jack|CB|20|66|77|70,27,46,49,66,65,55,65|L|1|2|190|Italy|12100
Yuri Rocchetti|LW/LB|23|66|73|68,56,61,66,63,67,70,60|L|3|3|181|Italy|13102
Francesco Folino|CB|24|65|68|52,36,48,47,64,71,51,61|R|3|2|192|Italy|02002
Alessio Brambilla|DM/CM|25|65|68|62,50,65,62,61,66,68,58|R|2|2|184|Italy|13102
Gianluca Saro|GK|26|61|62|22,26,44,10,6,58,40,13|R|3|1|181|Italy|12102
Simone Lottici Tessadri|CM/DM|20|58|65|54,47,60,56,53,57,65,52|R|2|2|175|Italy|13103
Dachi Lordkipanidze|CM/DM|21|56|63|56,45,52,57,49,50,48,50|R|3|2|186|Georgia|13300`,
"VER":`
Suat Serdar|CM/DM|29|75|75|61,72,71,79,74,68,66,70|R|4|4|184|Germany|1a033
Nicola Leali|GK|33|74|74|32,32,54,18,20,65,40,11|R|2|1|195|Italy|10310
Gabriele Zappa|RB/CB/RW|26|73|74|76,60,66,67,69,68,77,62|R|2|2|183|Italy|22022
Antoine Bernede|CM/DM|27|72|73|66,66,70,75,71,67,77,61|R|4|3|178|France|41023
Grigoris Kastanos|AM/CM|28|72|72|74,70,71,73,55,60,56,51|L|4|3|179|Cyprus|12112
Martin Frese|LB/CB|28|72|72|74,64,65,67,69,65,68,61|L|3|3|179|Denmark|12612
Domagoj Bradarić|LB/LW|26|72|73|70,57,67,71,69,57,72,66|L|3|3|178|Croatia|24301
Tomáš Suslov|AM/ST/CM|24|72|75|77,71,71,75,52,65,63,45|L|4|3|173|Slovakia|1a414
Abdou Harroui|CM/AM|28|71|71|63,69,68,75,69,63,59,61|R|4|3|181|Morocco|31012
Amin Sarr|ST/AM|25|71|74|84,70,60,73,33,64,52,65|R|4|3|188|Sweden|31012
Samuele Mulattieri|ST|25|70|73|71,70,60,70,37,71,77,67|R|4|2|183|Italy|1a112
Daniel Mosquera|ST|26|70|71|63,72,58,67,32,72,49,69|R|4|3|183|Colombia|51214
Paweł Dawidowicz|CB|31|69|69|38,48,60,62,69,69,55,68|R|4|2|189|Poland|12202
Tobias Slotsager|CB|20|69|77|64,27,49,61,69,64,50,70|R|3|2|189|Denmark|13001
Dailon Livramento|ST/AM/LW|25|68|71|80,67,56,68,34,64,52,71|R|3|2|185|Cape Verde Islands|31011
Andrias Edmundsson|CB|25|67|69|50,34,47,54,67,70,58,68|L|2|2|193|Faroe Islands|0a601
Seid Korać|CB|24|67|70|53,31,50,55,65,78,65,67|R|3|2|191|Luxembourg|11012
Isaac|ST|22|66|73|61,67,54,67,31,65,54,67|R|4|3|185|Brazil|1a212
Fallou Cham|RB|20|66|73|72,43,54,62,65,68,44,55|R|3|2|185|Gambia|51002
Juan Manuel Cruz|ST|27|66|67|60,67,52,62,28,60,34,68|R|3|2|181|Argentina|13102
Kacper Sezonienko|LW/ST/RW|23|66|73|80,61,59,65,27,64,62,60|R|3|3|190|Poland|13331
Nunzio Lella|CM/AM|26|66|67|80,56,61,66,63,73,70,63|R|3|3|186|Italy|23011
Mattia Compagnon|RW|24|66|68|68,64,59,71,42,48,65,45|L|3|3|171|Italy|13101
Nicolò Calabrese|CB|21|66|74|61,36,48,53,67,63,48,65|R|2|2|183|Italy|11003
Christian Corradi|CB|21|65|74|61,33,48,49,64,64,36,65|R|3|2|181|Italy|13101
Leorat Bega|CM/AM|23|65|72|71,59,59,61,57,71,69,65|R|3|2|194|Switzerland|12102
Daniel Oyegoke|RB/CB/RW|23|65|72|72,43,54,63,64,61,42,61|R|3|2|188|England|51103
Charlys|CM/DM|22|65|71|56,60,61,65,63,67,76,62|R|3|2|188|Brazil|21010
Ioan Vermeșan|ST|19|62|76|62,61,48,60,19,58,46,56|R|3|3|185|Romania|13101`,
"PAL":`
Joel Pohjanpalo|ST|31|76|76|72,77,66,73,42,83,84,77|R|3|3|186|Finland|1a513
Gabriel Strefezza|RW/ST/AM|29|76|76|85,68,73,77,32,45,70,42|R|3|3|168|Brazil|22112
Antonio Palumbo|AM/CM|29|75|75|78,69,75,76,66,76,81,69|L|4|3|181|Italy|10332
Jesse Joronen|GK|33|74|74|46,34,59,18,22,64,40,18|R|3|1|197|Finland|13332
Mattia Bani|CB|32|74|74|54,43,55,58,74,81,78,72|R|3|2|188|Italy|12212
Hernani|DM/CM/AM|32|74|74|56,69,71,72,72,73,68,66|R|4|3|188|Brazil|34131
Tommaso Augello|LB/LW|31|74|74|78,58,72,72,68,74,86,65|L|3|3|181|Italy|1a102
Filippo Ranocchia|CM/DM|25|73|76|83,69,73,74,66,76,81,62|R|4|3|186|Italy|13111
Niccolò Pierozzi|RB/RW/CB|24|73|76|86,65,65,72,67,75,82,62|R|3|3|184|Italy|13101
Pietro Ceccaroni|CB|30|72|72|67,61,66,65,72,75,78,73|L|3|2|188|Italy|1a111
Luca Mazzitelli|CM/DM/CB|30|72|72|42,70,73,72,67,63,48,67|R|4|3|184|Italy|12012
Giangiacomo Magnani|CB|30|72|72|64,42,50,56,72,77,55,70|L|3|2|191|Italy|1a313
Jacopo Segre|CM/AM/DM|29|72|72|80,68,68,71,69,81,92,80|R|4|3|185|Italy|13201
Emmanuel Gyasi|RW/AM/RB|32|71|71|80,63,64,73,50,66,74,55|R|3|3|181|Ghana|61011
Dennis Johnsen|ST/LW/AM|28|71|71|92,70,67,74,42,66,64,50|R|3|4|185|Norway|13521
Nahuel Estévez|CM/DM|30|71|71|62,70,73,73,67,61,54,60|R|3|3|181|Argentina|03403
Claudio Gomes|CM/DM|26|71|72|86,65,70,77,69,69,70,64|R|4|4|171|France|61013
Patryk Peda|CB|24|71|74|74,52,64,63,69,80,70,70|R|3|2|192|Poland|13202
Federico Barba|CB/LB|32|69|69|66,31,59,61,68,72,65,69|L|3|2|187|Italy|12112
Alexis Blin|DM/CM|29|68|68|50,54,64,62,64,78,85,62|R|3|2|186|France|12312
Tommaso Cassandro|CB/RB|26|68|69|62,48,61,62,68,73,78,66|R|3|2|185|Italy|02301
Mattia Fortin|GK|23|67|72|49,28,50,12,6,60,40,13|R|3|1|197|Italy|12401
Andrea Bozzolan|LB/LW|22|65|71|63,44,57,63,61,65,71,59|L|2|3|178|Italy|03402`,
"EMP":`
Gerard Yepes|CM/DM|23|70|77|64,58,67,73,70,53,81,59|R|3|2|170|Spain|12012
Samuele Perisan|GK|28|69|69|46,35,44,18,13,62,40,15|L|3|1|192|Italy|12312
Lars Joseph Ceesay|RW/RB/AM|28|69|69|89,59,60,68,59,72,74,54|R|3|3|184|Gambia|31112
Marco Curto|CB|27|69|70|62,40,49,52,68,77,66,65|R|2|2|191|Italy|12031
Stiven Shpendi|ST/AM|23|69|76|68,70,60,69,34,62,66,69|R|3|2|181|Albania|13112
Simone Romagnoli|CB|36|68|68|40,45,50,55,68,71,54,71|R|2|2|194|Italy|02411
Luca Magnino|DM/CM|28|68|68|78,56,63,66,65,76,66,66|R|3|3|185|Italy|13203
Karim Zedadka|LB/LW|26|68|69|78,58,63,70,64,55,69,61|R|3|3|181|Algeria|24010
Duccio Degli Innocenti|DM/CM|23|68|73|72,57,65,69,64,68,71,58|R|3|2|180|Italy|02302
Bohdan Popov|ST|19|67|78|65,67,53,64,36,71,70,66|R|3|3|193|Ukraine|02401
Cristian Cauz|CB|29|67|67|76,50,59,62,66,69,55,65|L|2|2|188|Italy|0a201
Edoardo Saporiti|AM/CM|24|66|69|70,61,63,67,51,66,67,57|R|3|3|186|Italy|12212
Luca Belardinelli|CM/DM|25|66|69|68,56,63,63,63,69,61,66|R|3|2|190|Italy|14210
Filippo Distefano|ST|22|65|69|74,68,56,69,32,46,67,52|R|3|4|176|Italy|22010
Flavio Bianchi|ST/AM|26|64|65|72,65,48,64,26,54,50,68|R|3|2|176|Italy|12113
Lorenzo Tosto|CB|20|62|74|62,29,42,46,63,63,68,65|L|3|2|181|Italy|13101
Gabriele Indragoli|CB|22|62|68|62,33,48,47,62,64,48,63|R|3|2|188|Italy|02402
Federico Brancolini|GK|25|61|64|26,28,48,8,5,59,40,10|R|1|1|181|Italy|12102
Jacopo Seghetti|GK|21|61|73|35,25,40,12,10,48,40,10|R|3|1|181|Italy|13101
Thomas Campaniello|ST|18|58|74|54,58,45,59,19,44,37,56|L|3|2|181|Italy|02201`,
"SAM":`
Lorenzo Insigne|AM/LW/ST|35|74|74|74,72,75,77,32,42,62,59|R|4|4|163|Italy|21011
Tobias Lauritsen|ST|28|74|74|46,75,56,62,43,79,67,83|R|4|2|196|Norway|03431
Peter Vindahl|GK|28|74|74|35,36,60,28,22,65,40,20|R|3|1|194|Denmark|12401
Yari Verschaeren|AM/RW/CM|25|74|77|68,70,74,79,44,48,70,39|R|3|4|172|Belgium|13402
Salvatore Esposito|DM/CM|25|74|76|69,62,73,75,71,69,92,61|R|5|3|178|Italy|1a301
Björn Meijer|LB/LW|23|73|77|66,62,70,69,70,79,77,74|L|3|3|190|Holland|16410
Luca Ravanelli|CB|29|72|72|58,39,49,55,74,72,68,74|R|3|2|187|Italy|12011
Danel Sinani|AM/RW/ST|29|72|72|69,68,74,73,41,69,79,38|L|3|3|185|Luxembourg|2a030
Antoine Makoumbou|DM/CM|28|72|72|70,59,66,76,67,74,82,57|R|3|3|185|Congo|54012
Oliver Abildgaard|DM/CM/CB|30|71|71|56,62,66,66,68,84,77,74|L|3|2|192|Denmark|13332
Stefan Gartenmann|CB|29|71|71|61,33,61,63,71,78,82,67|R|3|2|187|Switzerland|12221
Mattia Viti|CB|24|71|73|66,35,53,53,72,73,67,72|L|3|2|190|Italy|13332
Gennaro Tutino|ST/AM|29|70|70|78,70,68,72,39,66,68,65|R|3|3|177|Italy|13013
Filippo Delli Carri|CB|27|70|71|40,37,46,49,70,81,74,68|L|3|2|191|Italy|1a101
Alessandro Di Pardo|RB/RW|27|70|71|78,54,65,66,67,65,67,61|R|3|3|181|Italy|13102
Tjaš Begić|AM/RW/LW|23|70|75|82,66,66,72,48,55,69,50|R|3|4|175|Slovenia|03221
Jordan Ferri|DM/CM|34|69|69|52,60,68,71,65,72,76,53|R|2|3|173|France|21213
Alex Ferrari|CB|32|69|69|56,37,52,61,69,76,76,66|R|2|2|191|Italy|0a131
Liam Henderson|CM/DM/AM|30|69|69|72,65,68,70,66,76,80,61|R|3|3|183|Scotland|03202
Fabio Depaoli|RB/RW|29|69|69|73,55,64,65,65,67,78,61|R|3|3|181|Italy|12012
Manuel Cicconi|LB/LW|29|69|69|73,65,69,70,62,64,79,56|L|2|3|181|Italy|1a112
Alessandro Pio Riccio|CB|24|67|69|52,34,48,50,67,71,69,69|R|3|2|187|Italy|12111
Antonino La Gumina|ST|30|66|66|73,66,60,66,36,71,65,63|R|3|3|181|Italy|12112
Nikola Sekulov|ST/AM|24|65|68|64,64,64,68,51,60,66,59|R|3|3|185|Italy|12402`
};
const WORLD=`
Lionel Messi|AM/ST/RW|39|89|89|76,87,89,90,33,63,70,60|L|4|4|169|Argentina|02232|Inter Miami CF
Mohamed Salah|RW/AM/ST|34|87|87|84,83,83,86,45,72,79,59|L|3|4|175|Egypt|35033|Trabzonspor
Diogo Costa|GK|26|86|87|36,36,68,24,19,63,40,11|R|2|1|187|Portugal|33013|FC Porto
Rúben Neves|DM/CM/CB|29|85|85|60,75,87,79,78,80,91,57|R|4|3|180|Portugal|23034|Al Hilal
Victor Osimhen|ST|27|85|86|88,84,65,78,51,86,81,85|R|4|3|186|Nigeria|61511|Galatasaray
Cristiano Ronaldo|ST|41|84|84|66,88,75,78,33,75,70,87|R|4|4|187|Portugal|3a003|Al Nassr
Yann Sommer|GK|37|84|84|51,38,66,26,9,68,45,10|R|4|1|183|Switzerland|2a113|Club Brugge
Robert Lewandowski|ST|37|84|84|66,85,79,80,44,80,74,89|R|4|4|185|Poland|12212|Chicago Fire FC
Antoine Griezmann|ST/AM/CM|35|84|84|72,85,85,87,59,72,74,78|L|3|4|176|France|13513|Orlando City
Sergej Milinković-Savić|CM/DM/AM|31|84|84|61,79,81,80,77,89,90,86|R|5|4|192|Serbia|12134|Al Hilal
Julián Quiñones|ST/LW/AM|29|84|84|91,83,70,81,37,82,89,83|R|4|4|180|Mexico|54023|Al Qadisiyah
Tijjani Reijnders|CM/DM/AM|28|84|84|76,78,81,83,71,76,88,61|R|4|4|185|Holland|33011|Al Qadsiah
Casemiro|DM/CM|34|83|83|35,74,80,69,83,78,68,93|R|3|2|185|Brazil|31003|Inter Miami CF
Konstantinos Fortounis|AM/ST/CM|33|83|83|76,80,84,81,44,74,81,63|R|5|3|183|Greece|13010|Olympiacos FC
Iñigo Martínez|CB/LB|35|83|83|70,56,72,67,82,83,74,82|L|3|2|181|Spain|12232|Al Nassr
Ivan Toney|ST|30|83|83|75,84,71,77,52,84,77,85|R|3|3|187|England|51031|Al Ahli
Rodrigo De Paul|CM/DM/RW|32|83|83|75,77,83,83,75,83,88,58|R|3|4|180|Argentina|13011|Inter Miami CF
Kingsley Coman|RW/LW|30|83|83|87,75,79,87,30,64,72,61|R|3|5|181|France|51012|Al Nassr
N'Golo Kanté|DM/CM|35|83|83|74,65,73,80,83,79,90,57|R|3|2|168|France|60014|Fenerbahçe
Ollie Watkins|ST|30|83|83|78,82,72,78,51,76,81,86|R|4|3|180|England|41001|Al Hilal
Rafael Leão|LW/ST/AM|27|83|84|92,79,79,83,30,73,74,73|R|4|5|188|Portugal|69022|Galatasaray
João Félix|AM/ST/LW|26|83|84|82,81,79,84,45,71,77,69|R|4|5|181|Portugal|23301|Al Nassr
Trincão|AM/RW/CM|26|83|84|80,81,80,84,40,72,85,66|L|2|4|184|Portugal|02121|Al Ahli
Mason Greenwood|RW/AM/ST|24|83|85|83,85,78,84,37,63,79,67|L|5|4|181|England|31023|Fenerbahçe
Ibañez|CB/RB|27|83|84|87,48,58,69,83,86,85,83|R|2|3|185|Brazil|13011|Al Ahli
Karim Benzema|ST|38|82|82|69,81,81,81,37,72,65,81|R|4|4|185|France|12033|Al Hilal
Ángel Di María|RW/AM/ST|38|82|82|72,80,85,85,43,62,63,45|L|2|5|180|Argentina|22001|Rosario Central
Marc-André ter Stegen|GK|34|82|82|44,39,74,26,25,75,40,11|R|4|1|187|Germany|1a113|Ajax
Romelu Lukaku|ST|33|82|82|76,82,75,73,41,78,57,83|L|4|3|191|Belgium|60034|Fenerbahçe
Koen Casteels|GK|34|82|82|45,36,54,18,11,72,44,14|L|2|1|197|Belgium|12111|Al Qadisiyah
Stefan de Vrij|CB|34|82|82|66,42,67,69,85,75,64,81|R|3|2|189|Holland|10111|Panathinaikos
Danilo Pereira|CB|34|82|82|51,64,68,71,82,85,81,84|R|3|3|188|Portugal|60012|Al Ittihad
Kalidou Koulibaly|CB|35|82|82|72,48,62,66,82,83,67,82|R|4|3|186|Senegal|61034|Al Hilal
Leandro Trossard|LW|31|82|82|76,82,79,85,30,59,76,65|R|5|4|171|Belgium|12402|Beşiktaş
Yannick Carrasco|LW/ST|32|82|82|88,81,78,84,58,71,81,56|R|4|4|181|Belgium|2a021|Al Shabab
Sadio Mané|LW/RW/ST|34|82|82|82,81,78,85,44,75,78,78|R|4|4|174|Senegal|61012|Al Nassr
Fabinho|DM/CM/CB|32|82|82|50,69,77,75,81,84,87,74|R|2|3|188|Brazil|40021|Trabzonspor
Yassine Bounou|GK|35|82|82|38,36,58,16,20,69,43,14|L|2|1|195|Morocco|2a000|Al Hilal
Ederson|GK|32|82|82|64,41,78,38,29,78,44,14|L|3|1|188|Brazil|22113|Fenerbahçe
Julian Brandt|AM/CM/DM|30|82|82|69,77,83,84,45,69,83,57|R|4|4|185|Germany|06613|Ajax
Ricardo Horta|AM/LW/RW|31|82|82|78,81,81,82,46,70,81,55|R|4|3|173|Portugal|2a110|SC Braga
Jan Bednarek|CB|30|82|82|50,22,63,70,83,83,79,84|R|2|2|189|Poland|12101|FC Porto
Marco Asensio|AM/CM|30|82|82|74,81,82,82,44,63,75,59|L|3|4|181|Spain|23032|Fenerbahçe
Vangelis Pavlidis|ST|27|82|82|79,82,72,80,47,82,87,80|R|4|3|186|Greece|32012|SL Benfica
Theo Hernández|LB/LW|28|82|82|89,78,78,82,76,83,85,76|L|3|4|184|France|11523|Al Hilal
Pedro Gonçalves|LW/AM|28|82|82|72,82,82,83,63,68,77,59|R|4|4|173|Portugal|2a114|Sporting CP
Orkun Kökçü|CM/DM/AM|25|82|84|72,80,84,80,70,80,90,41|R|5|3|175|Turkey|03123|Beşiktaş
Mohamed Simakan|CB/RB|26|82|83|78,43,66,70,83,83,81,82|R|3|2|187|France|59312|Al Nassr
Luis Javier Suárez|ST|28|82|82|82,82,69,80,42,78,79,77|R|4|3|181|Colombia|33034|Sporting CP
Rodrigo Zalazar|AM/CM/RW|26|82|83|82,83,80,82,66,76,84,54|R|4|3|178|Uruguay|22601|Sporting CP
Jakub Kiwior|CB/LB|26|82|83|70,42,72,76,83,78,74,81|L|3|2|189|Poland|12100|FC Porto
Victor Froholdt|CM/DM/AM|20|82|87|78,76,76,81,78,80,93,68|R|4|3|187|Denmark|1a501|FC Porto
Ivan Perišić|LW/RW|37|81|81|74,80,81,79,68,77,84,76|R|5|4|186|Croatia|12112|PSV
Son Heung Min|ST/LW/AM|34|81|81|81,81,79,80,41,74,85,69|R|5|4|183|Korea Republic|1a002|LAFC
Hans Vanaken|AM/CM/DM|33|81|81|36,80,85,78,60,79,91,85|R|4|4|195|Belgium|0a110|Club Brugge
Nacho Fernández|CB|36|81|81|70,37,68,70,80,79,70,78|R|4|2|180|Spain|12122|Al Qadisiyah
Remo Freuler|DM/CM|34|81|81|48,72,77,77,78,71,85,52|R|3|4|181|Switzerland|12433|Olympiacos FC
Leandro Paredes|CM/DM|32|81|81|70,70,84,79,74,81,85,56|R|4|4|182|Argentina|22012|Boca Juniors
Rui Silva|GK|32|81|81|30,39,53,21,25,76,40,14|L|3|1|191|Portugal|33014|Sporting CP
Anderson Talisca|AM/ST|32|81|81|78,83,80,81,40,73,73,81|L|4|4|191|Brazil|51600|Fenerbahçe
Vedat Muriqi|ST|32|81|81|62,83,66,71,33,83,73,90|L|4|3|194|Kosovo|36013|Fenerbahçe
Lucas Torreira|DM/CM|30|81|81|72,72,78,75,78,76,91,57|R|3|3|166|Uruguay|11501|Galatasaray
Fredrik Aursnes|CM/DM/RW|30|81|81|74,72,78,80,77,82,92,68|R|3|3|179|Norway|10231|SL Benfica
Milan Škriniar|CB|31|81|81|54,52,60,65,83,82,68,83|R|2|2|188|Slovakia|13232|Fenerbahçe
Édouard Mendy|GK|34|81|81|34,32,66,24,10,72,40,10|R|2|1|197|Senegal|64011|Al Ahli
Mattéo Guendouzi|DM/CM|27|81|82|72,73,79,80,77,79,91,67|R|3|4|185|France|15130|Fenerbahçe
Galeno|LW|28|81|81|90,77,76,82,45,70,86,41|R|3|4|179|Brazil|41010|Al Ahli
Mauro Júnior|LB/DM/RB|27|81|82|82,66,76,82,76,60,88,58|L|3|4|171|Brazil|2a001|PSV
Mateo Retegui|ST|27|81|81|75,80,67,77,36,77,75,83|R|3|3|186|Italy|13114|Al Qadisiyah
Dušan Vlahović|ST|26|81|82|76,84,69,75,35,84,75,78|L|4|3|190|Serbia|1a113|Beşiktaş
Maximiliano Araújo|LW/LB|26|81|82|86,69,76,81,71,75,82,62|L|2|4|177|Uruguay|23013|Sporting CP
Bento|GK|27|80|81|40,32,48,12,5,58,40,13|R|2|1|190|Brazil|12411|Al Nassr
Thomas Müller|AM/ST/RW|36|80|80|57,79,82,77,55,65,63,79|R|4|3|185|Germany|12311|Whitecaps FC
Keylor Navas|GK|39|80|80|54,36,57,27,28,75,40,11|R|3|1|185|Costa Rica|32012|Club Universidad Nacional
Nathan Aké|CB/LB/DM|31|80|80|66,53,71,74,82,71,54,80|L|3|2|180|Holland|39102|Fenerbahçe
Otávio|CM/AM/DM|31|80|80|76,69,81,84,69,74,81,65|R|3|4|171|Portugal|12212|Al Qadisiyah
Salem Al Dawsari|LW|34|80|80|86,72,75,83,55,80,88,51|R|5|4|173|Saudi Arabia|41013|Al Hilal
Lucas Zelarayán|AM/ST/CM|34|80|80|78,77,78,82,44,68,82,48|R|3|4|172|Armenia|33113|Belgrano
Rafa|AM/RW|33|80|80|86,75,77,84,48,57,77,49|R|2|4|172|Portugal|12111|SL Benfica
Davinson Sánchez|CB|30|80|80|80,57,62,72,80,86,84,80|R|2|2|187|Colombia|61012|Galatasaray
Leroy Sané|RW/LW|30|80|80|84,79,78,83,29,65,69,49|L|2|4|183|Germany|25013|Galatasaray
Alexander Nübel|GK|29|80|80|48,38,67,34,23,74,40,13|R|4|1|193|Germany|13412|Beşiktaş
Uğurcan Çakır|GK|30|80|80|54,37,70,22,17,69,42,14|R|3|1|191|Turkey|13012|Galatasaray
Kaku|AM/ST/CM|31|80|80|80,74,81,80,54,66,74,32|L|2|4|171|Paraguay|33002|Al Ain FC
Dodi Lukébakio|RW/LW|28|80|80|85,79,75,82,31,65,71,55|L|3|4|187|Belgium|51011|SL Benfica
Mauro Arambarri|CM/DM|30|80|80|68,79,76,78,80,81,90,74|R|3|3|175|Uruguay|21022|River Plate
Jerdy Schouten|CB/DM/CM|29|80|80|57,59,74,78,81,74,73,70|R|3|4|185|Holland|13501|PSV
Youssef En-Nesyri|ST|29|80|80|77,81,62,70,35,81,79,86|L|3|3|188|Morocco|24013|Al Ittihad
Merih Demiral|CB|28|80|80|72,41,53,61,80,83,72,81|R|2|2|190|Turkey|22033|Al Ahli
Ayoub El Kaabi|ST|33|80|80|82,81,62,75,46,77,78,83|L|2|3|181|Morocco|32012|Olympiacos FC
Anatoliy Trubin|GK|25|80|82|44,34,57,21,9,69,40,40|R|2|1|199|Ukraine|1a111|SL Benfica
Gabriel Martinelli|LW|25|80|81|88,76,74,82,46,69,70,72|R|3|4|178|Brazil|12023|Al Hilal
Gonçalo Inácio|CB|24|80|81|76,37,71,73,81,81,82,81|L|2|2|185|Portugal|02013|Sporting CP
Gabri Veiga|CM/AM|24|80|81|76,77,79,80,62,73,72,52|R|4|4|184|Spain|23110|FC Porto
Alan Varela|DM/CM|25|80|82|70,65,75,76,77,80,84,64|R|3|3|177|Argentina|1a032|FC Porto
Andreas Schjelderup|LW|22|80|85|82,75,75,82,42,59,77,39|R|4|3|176|Norway|1a401|SL Benfica
Barış Alper Yılmaz|LW/RW/ST|26|80|81|93,75,72,80,69,86,92,70|R|4|4|186|Turkey|23512|Galatasaray
Gabriel Sara|CM/DM/AM|27|80|81|78,75,83,81,68,76,80,68|L|4|4|177|Brazil|35024|Galatasaray
Samu|ST|22|80|84|79,80,58,70,36,84,74,82|R|3|3|193|Spain|51003|FC Porto
Idrissa Gueye|DM/CM|36|79|79|58,60,72,72,80,69,80,69|R|3|3|174|Senegal|61011|Al Diriyah
Dušan Tadić|AM/LW/ST|37|79|79|56,75,84,80,43,74,76,65|L|3|4|181|Serbia|12112|N.E.C. Nijmegen
Berat Djimsiti|CB|33|79|79|58,39,62,54,81,80,78,82|R|3|2|190|Albania|13312|Al Diriyah
Christian Burgess|CB|34|79|79|30,34,55,54,82,82,79,84|R|3|2|196|England|1a021|KAA Gent
Carles Gil|AM/ST/CM|33|79|79|70,71,79,80,38,62,84,33|L|4|4|170|Spain|1a312|New England
Paulinho|ST/LW|33|79|79|68,78,70,74,44,82,81,82|L|3|3|187|Portugal|22012|Deportivo Toluca
Nabil Fekir|AM/ST/CM|33|79|79|74,77,79,81,39,74,72,49|L|4|4|173|France|22032|Abha Club
Julian Weigl|DM/CM|30|79|79|56,64,75,73,75,74,82,74|R|3|3|186|Germany|22011|Al Qadisiyah
Patrick Berg|DM/CM|28|79|79|74,69,78,73,74,83,94,58|R|3|3|177|Norway|13403|FK Bodø/Glimt
Sofyan Amrabat|DM/CM|29|79|79|72,70,74,76,76,84,80,65|R|2|3|183|Morocco|10032|Fenerbahçe
Denis Bouanga|LW/ST/AM|31|79|79|84,81,71,81,38,79,83,71|R|4|4|181|Gabon|41011|LAFC
Lukáš Haraslín|LW/RW/ST|30|79|79|80,77,73,82,40,60,68,59|R|4|4|181|Slovakia|12312|Al Fateh
Bryan Heynen|DM/CM|29|79|79|55,73,76,76,74,78,92,67|R|4|3|183|Belgium|02211|KRC Genk
Abdülkerim Bardakcı|CB|31|79|79|56,50,70,69,79,85,82,81|L|2|2|185|Turkey|23112|Galatasaray
Kevin Mac Allister|CB|28|79|79|76,49,61,73,79,83,89,76|R|3|2|175|Argentina|22013|R. Union St.-G.
Rasmus Kristensen|RB/CB/RW|29|79|79|68,67,70,72,79,80,79,78|R|4|2|187|Denmark|02500|FC Midtjylland
Aschraf El Mahdioui|DM/CM|30|79|79|68,55,76,75,73,81,90,54|R|4|3|181|Morocco|22011|Al Taawoun
Evander|AM/CM/ST|28|79|79|72,78,79,81,66,71,82,51|R|4|4|178|Brazil|51013|FC Cincinnati
Malang Sarr|CB|27|79|80|60,46,68,65,81,76,67,78|L|3|2|183|France|60004|Neom
Anders Dreyer|RW/LW|28|79|79|80,80,76,79,41,65,80,50|L|3|3|174|Denmark|13132|San Diego FC
Hervé Koffi|GK|29|79|79|56,32,48,20,13,71,40,13|R|3|1|186|Burkina Faso|50033|R. Union St.-G.
Nicolas Raskin|DM/CM|25|79|81|73,69,76,78,75,74,84,73|R|4|3|178|Belgium|1a122|Rangers
Yunus Akgün|AM/RW/LW|26|79|80|86,75,75,81,46,58,81,52|L|3|4|173|Turkey|21111|Galatasaray
Sergiño Dest|RB/LB/RW|25|79|81|87,60,75,83,72,75,88,59|R|5|4|173|United States|3a012|PSV
Lukáš Provod|AM/LW/RW|29|79|79|76,75,79,78,65,83,85,69|L|4|3|191|Czech Republic|12402|Slavia Praha
Azzedine Ounahi|CM/AM/LW|26|79|80|78,73,78,82,68,72,79,58|R|3|4|181|Morocco|31010|Panathinaikos
Santiago Hezze|DM/CM|24|79|81|71,59,68,73,78,82,89,74|R|3|3|181|Argentina|23212|Olympiacos FC
Kerem Aktürkoğlu|LW/ST/AM|27|79|80|86,76,75,79,42,58,86,58|R|3|4|173|Turkey|13302|Fenerbahçe
Adem Zorgane|DM/CM|26|79|80|44,71,78,77,73,84,89,62|R|4|3|184|Algeria|3a022|R. Union St.-G.
Geny Catamo|RW/LW|25|79|82|92,74,69,82,64,62,79,52|L|3|4|173|Mozambique|41003|Sporting CP
Luis Suárez|ST/AM|39|78|78|52,81,74,76,41,75,53,82|R|4|3|181|Uruguay|23504|Inter Miami CF
Fernando Muslera|GK|40|78|78|44,32,56,26,12,68,40,12|R|2|1|190|Uruguay|12300|Estudiantes
Joshua King|ST/LW|34|78|78|78,79,70,77,38,76,72,69|R|3|3|184|Norway|41033|Al Khaleej
İlkay Gündoğan|CM/DM/AM|35|78|78|52,77,80,77,69,64,61,47|R|4|3|180|Germany|13034|Galatasaray
Marco Reus|AM/CM/DM|37|78|78|54,81,81,79,52,61,63,44|R|4|4|180|Germany|02511|LA Galaxy
Nicolás Otamendi|CB|38|78|78|35,57,65,61,79,84,87,80|R|3|2|183|Argentina|13132|River Plate
Sebastián Coates|CB|35|78|78|54,49,49,61,82,79,65,79|R|3|2|196|Uruguay|1a413|Nacional
Stefan Ortega|GK|33|78|78|50,40,68,34,29,71,40,20|R|4|1|185|Germany|13114|Olympiacos FC
Zlatko Tripić|RW/LW|33|78|78|84,76,74,76,57,83,83,59|R|4|3|181|Norway|1a132|Viking FK
Óliver Torres|CM/LW/AM|31|78|78|68,72,79,80,65,63,70,52|R|4|3|178|Spain|13112|CF Monterrey
Gaëtan Laborde|ST/RW|32|78|78|68,78,76,78,40,78,89,84|L|4|3|181|France|12112|Al Diriyah
Thomas Partey|DM/CM|33|78|78|58,71,76,74,77,78,66,68|R|3|3|185|Ghana|61032|Al Shabab
Hany Mukhtar|AM/ST/CM|31|78|78|82,74,77,80,44,62,85,47|R|5|3|173|Germany|31233|Nashville SC
Brandon Mechele|CB|33|78|78|38,40,57,59,81,79,80,79|R|4|2|190|Belgium|12331|Club Brugge
Mario Lemina|DM/CM/CB|32|78|78|73,67,74,74,78,84,76,80|R|4|3|184|Gabon|41514|Galatasaray
Aleksey Miranchuk|AM/CM/RW|30|78|78|71,69,77,81,31,60,71,62|L|2|3|181|Russia|13312|Atlanta United
Ángel Correa|AM/LW/ST|31|78|78|82,79,74,81,50,72,72,71|R|4|4|181|Argentina|22012|River Plate
Diego Carlos|CB|33|78|78|68,46,63,67,79,69,39,77|R|4|2|186|Brazil|31002|Fenerbahçe
Georges-Kévin Nkoudou|LW|31|78|78|92,79,71,81,34,63,76,47|R|3|5|172|Cameroon|61012|Abha Club
Orbelín Pineda|AM/CM|30|78|78|82,73,74,82,73,71,86,69|R|4|4|169|Mexico|32012|CF Monterrey
Steven Bergwijn|AM/LW/CM|28|78|78|81,76,75,82,41,71,70,60|R|1|4|171|Holland|44024|Al Ittihad
Andrei Girotto|CB|34|78|78|48,65,68,68,78,80,72,78|R|3|2|186|Brazil|13212|Al Faisaly
Alejandro Zendejas|RW/LW/AM|28|78|78|84,73,75,82,52,63,78,50|L|3|3|165|United States|23003|Club América
André Onana|GK|30|78|78|56,36,68,33,12,78,40,20|R|3|1|190|Cameroon|51014|Trabzonspor
Gelson Martins|RW/LW|31|78|78|87,69,71,83,51,64,78,51|R|2|4|170|Portugal|59014|Olympiacos FC
Cameron Carter-Vickers|CB|28|78|78|78,33,59,71,77,84,73,75|R|2|2|183|United States|21024|Celtic
Matías Vargas|LW/ST/AM|29|78|78|88,73,71,80,40,68,86,45|R|2|4|168|Argentina|23032|Club Atlético Gimnasia y Esgrima
Nahitan Nández|CM/RW/RB|30|78|78|82,69,75,79,74,83,92,57|R|2|3|172|Uruguay|12113|Al Qadisiyah
Hugo Cuypers|ST|29|78|78|75,78,68,71,44,78,90,77|R|4|3|185|Belgium|1a211|CF Monterrey
Roland Sallai|RB/RW|29|78|78|80,70,72,76,75,77,82,63|R|4|4|183|Hungary|12403|Galatasaray
Houssem Aouar|AM/CM/DM|28|78|78|68,74,75,81,65,67,72,65|R|3|4|175|Algeria|23012|Al Ittihad
Panagiotis Retsos|CB|27|78|79|73,38,64,64,77,78,68,75|R|3|2|184|Greece|13112|Olympiacos FC
Pablo Rosario|DM/CM/CB|29|78|78|62,64,70,74,76,82,84,70|R|3|3|188|Dominican Republic|51010|FC Porto
Marcelino Moreno|AM/ST|31|78|78|88,73,75,81,53,67,76,49|R|2|5|168|Argentina|33032|Lanús
Guus Til|AM/ST/CM|28|78|78|79,77,74,74,65,76,83,77|R|3|3|186|Holland|12202|PSV
Brais Méndez|CM/AM/ST|29|78|78|68,78,79,79,66,72,69,71|L|3|4|187|Spain|33131|Columbus Crew
Juan Brunetta|AM/LW/ST|29|78|78|70,75,82,75,50,64,75,57|R|3|4|172|Argentina|13112|Tigres de la UANL
Roberto Alvarado|RW/LW/AM|27|78|79|80,70,78,75,65,68,82,58|L|4|4|176|Mexico|32002|Club Deportivo Guadalajara
Lutsharel Geertruida|CB/RB/DM|26|78|79|70,62,70,75,78,77,76,79|R|3|2|185|Holland|51033|PSV
Dominik Livaković|GK|31|78|78|56,32,60,24,24,75,40,13|R|2|1|188|Croatia|12102|Fenerbahçe
Pep Biel|AM/ST/RW|29|78|78|70,74,77,79,48,63,78,52|L|3|3|167|Spain|03312|Charlotte FC
Musa Barrow|LW/ST/AM|27|78|79|84,81,71,78,32,66,73,65|R|4|4|183|Gambia|61010|Al Khaleej
Chiquinho|CM/AM/RW|31|78|78|74,75,78,78,69,70,83,70|R|3|4|175|Portugal|12011|Olympiacos FC
Mailson|GK|29|78|78|34,33,58,9,15,80,40,13|R|2|1|200|Brazil|31001|Al Taawoun
Viktor Tsygankov|RW/ST|28|78|78|78,77,77,78,43,61,75,45|L|4|4|178|Ukraine|03312|Ajax
Mykola Shaparenko|CM/AM/DM|27|78|79|80,71,79,79,68,71,77,56|R|3|3|178|Ukraine|1a012|Dynamo Kyiv
Aníbal Moreno|DM/CM|27|78|79|80,68,73,76,76,77,88,70|R|3|4|178|Argentina|04012|River Plate
Santiago Giménez|ST|25|78|80|76,79,70,76,45,68,52,78|L|4|3|185|Mexico|13212|FC Porto
Alexander Bah|RB/RW|28|78|78|88,65,72,75,73,80,80,71|R|4|3|183|Denmark|31022|SL Benfica
Thiago Almada|AM/LW/RW|25|78|80|80,75,78,81,53,58,68,39|R|4|4|171|Argentina|22001|River Plate
Víctor Gómez|RB/RW|26|78|79|84,51,75,78,72,75,86,63|R|4|3|169|Spain|22113|SC Braga
Tsuyoshi Watanabe|CB|29|78|78|74,39,53,61,79,78,73,76|R|3|2|184|Japan|2a002|Feyenoord
Jhon Durán|ST|22|78|84|80,81,62,75,34,80,70,72|L|2|3|187|Colombia|51002|SL Benfica
Ricardo Pepi|ST|23|78|84|72,80,61,73,46,73,75,87|R|2|3|185|United States|23011|PSV
Crysencio Summerville|LW/RW|24|78|80|90,74,70,82,36,54,74,50|R|3|3|169|Holland|59012|Al Hilal
Eduardo Quaresma|CB/RB|24|78|80|81,54,68,74,78,75,69,74|R|3|3|184|Portugal|13102|Sporting CP
Wilfried Singo|CB/RB|25|78|81|82,61,68,74,77,84,80,78|R|2|3|190|Côte d'Ivoire|69001|Galatasaray
Leonardo Fernández|AM/CM|27|78|79|77,80,79,76,40,60,64,38|L|3|4|166|Uruguay|23513|Peñarol
Zeno Debast|CB/DM/CM|22|78|83|70,56,76,74,78,77,81,77|R|4|3|191|Belgium|03330|Sporting CP
Samú Costa|DM/CM|25|78|80|64,66,69,70,77,80,86,78|L|2|2|183|Portugal|32012|Al Nassr
Alistair Johnston|RB/RW|27|78|79|81,59,73,72,73,80,82,66|R|3|2|180|Canada|1a503|Celtic
Mourad Batna|ST/RW/AM|36|78|78|78,79,75,78,36,78,80,66|L|5|4|185|Morocco|3a031|Al Fateh
Georgiy Sudakov|AM/LW|23|78|84|80,76,77,80,60,72,79,68|R|4|3|177|Ukraine|13301|SL Benfica
Richard Ríos|CM/DM/AM|26|78|79|82,69,76,81,72,85,89,70|R|3|3|187|Colombia|34011|Al Ittihad
Musab Al Juwair|CM/AM/DM|23|78|84|76,69,82,76,58,75,85,31|R|4|3|178|Saudi Arabia|31021|Al Qadisiyah
Youri Baas|CB/LB/CM|23|78|84|72,41,72,74,79,73,70,74|L|2|2|188|Holland|1a100|Ajax
Soufiane Rahimi|ST/LW/RW|30|78|78|86,78,71,79,38,68,79,65|R|4|4|181|Morocco|33003|Al Ain FC
Tomás Araújo|CB/RB|24|78|81|82,30,69,72,77,79,75,74|R|2|3|187|Portugal|1a012|SL Benfica
Alberto Costa|RB/RW|22|78|82|82,63,73,70,74,76,88,68|R|2|2|186|Portugal|31002|FC Porto
Dion Drena Beljo|ST|24|78|81|63,80,55,72,31,76,69,79|L|3|4|195|Croatia|12211|Dinamo Zagreb
Danilo Santos|CM/DM|25|78|80|72,70,75,77,74,71,75,60|L|3|3|176|Brazil|59411|Botafogo
Marcos Leonardo|ST/AM|23|78|83|76,77,60,73,27,66,71,80|R|3|3|175|Brazil|33013|Ajax
Anis Hadj Moussa|RW|24|77|80|80,74,69,84,31,61,81,47|L|3|5|176|Algeria|22012|Feyenoord
Raúl Rangel|GK|26|77|78|32,31,62,27,25,70,40,15|R|2|1|191|Mexico|23001|Club Deportivo Guadalajara
Štěpán Chaloupek|CB|23|77|82|74,52,59,69,76,80,79,76|R|3|2|188|Czech Republic|12500|Slavia Praha
William Gomes|RW/LW|20|77|84|84,73,73,79,30,56,64,39|L|3|4|171|Brazil|33012|FC Porto
Luciano Juba|LB/LW|27|77|78|84,70,73,78,70,62,76,66|L|3|4|176|Brazil|42012|Bahia
João Moutinho|CM/DM|39|77|77|36,67,80,75,70,65,75,62|R|4|3|170|Portugal|23110|SC Braga
Anthony Moris|GK|36|77|77|47,36,64,25,21,69,40,19|L|3|1|186|Luxembourg|1a111|Al Khaleej
Jordy Clasie|DM/CM|35|77|77|44,63,79,75,70,67,65,34|R|3|3|170|Holland|03503|AZ
Milan Borjan|GK|38|77|77|46,36,56,26,21,81,42,24|R|2|1|196|Canada|12011|Al Riyadh
Donovan Léon|GK|33|77|77|47,41,64,16,10,78,40,13|R|2|1|187|France|51014|Abha Club
Marko Livaja|ST/AM|32|77|77|62,78,76,76,43,80,73,75|R|4|4|184|Croatia|1a113|Hajduk Split
Alassane Pléa|ST/AM/LW|33|77|77|73,78,80,79,38,69,72,72|R|3|4|181|France|51024|PSV
Filip Kostić|LB/LW|33|77|77|80,71,80,76,71,70,67,60|L|2|3|184|Serbia|12014|PSV
Callum McGregor|DM/CM|33|77|77|74,75,75,79,71,77,92,54|L|4|4|178|Scotland|1a802|Celtic
Rodinei|RW/RB|34|77|77|78,66,73,79,70,76,74,72|R|3|3|177|Brazil|51032|Olympiacos FC
Thomas Strakosha|GK|31|77|77|44,34,48,14,20,75,40,11|R|2|1|193|Albania|13033|AEK Athens
Paul Onuachu|ST|32|77|77|58,78,61,67,45,84,69,86|R|3|3|201|Nigeria|61013|Trabzonspor
Medrán|CM/DM/AM|32|77|77|56,71,80,76,63,73,83,61|R|5|3|178|Spain|1a312|Ettifaq FC
Philip Zinckernagel|RW/LW|31|77|77|82,74,75,77,50,67,74,44|R|4|4|175|Denmark|13432|Chicago Fire FC
Lawrence Shankland|ST/AM|30|77|77|64,78,69,75,28,80,82,76|R|4|2|185|Scotland|1a102|Rangers
Václav Černý|RW/AM/CM|28|77|77|85,72,71,77,39,65,89,43|L|3|4|181|Czech Republic|00521|Beşiktaş
Roger Martínez|ST/AM|32|77|77|80,79,68,78,41,81,80,67|R|4|3|180|Colombia|41014|Al Shabab
Clément Lenglet|CB|31|77|77|52,45,69,66,77,75,67,79|L|4|2|186|France|1a112|SL Benfica
Saïd Benrahma|LW/AM/CM|30|77|77|78,76,74,80,42,63,74,47|R|4|4|172|Algeria|31032|Neom
Philip Billing|CM/DM|30|77|77|63,75,74,74,72,80,82,76|L|3|3|193|Denmark|34531|FC Midtjylland
Andrija Živković|RW/LW|30|77|77|80,73,74,80,56,66,74,47|L|3|4|169|Serbia|13311|PAOK FC
Pau López|GK|31|77|77|48,38,69,30,19,52,42,15|L|3|1|189|Spain|23311|FC Andorra
Dénes Dibusz|GK|35|77|77|26,36,48,18,12,36,40,18|R|3|1|188|Hungary|12512|Ferencvárosi TC
Nikita Haikin|GK|31|77|77|48,36,62,31,20,64,44,19|R|2|1|185|Russia|12131|FK Bodø/Glimt
Wout Weghorst|ST|33|77|77|52,78,61,62,57,85,74,86|R|4|2|197|Holland|13211|FC Twente
Nicolás Fernández|ST|30|77|77|86,76,67,79,40,76,79,68|R|4|3|166|Argentina|33004|Belgrano
Jesús Gallardo|LB/LW|31|77|77|83,68,71,76,72,74,84,66|L|3|3|176|Mexico|32003|Deportivo Toluca
Thilo Kehrer|CB|29|77|77|68,44,65,65,79,77,71,76|R|5|2|186|Germany|29111|Ajax
Kieran Tierney|LB/CB/LW|29|77|77|76,61,75,75,75,72,67,59|L|3|3|180|Scotland|13312|Celtic
Federico Fattori|DM/CM|34|77|77|64,54,69,71,73,86,89,53|R|3|4|177|Argentina|10312|Talleres
Cristian Roldan|DM/RW/CM|31|77|77|76,64,69,73,77,83,86,82|R|3|3|172|United States|3a014|Sounders FC
Nélson Semedo|RB/RW|32|77|77|80,63,71,78,73,73,78,59|R|3|4|177|Portugal|51031|Fenerbahçe
Kasper Dolberg|ST|28|77|77|68,78,66,75,30,67,62,74|R|3|3|187|Denmark|2a501|Ajax
Harold Moukoudi|CB/DM/CM|28|77|77|50,35,57,61,77,87,78,74|R|3|2|191|Cameroon|41034|AEK Athens
Davide Calabria|RB/CM|29|77|77|77,57,70,73,75,66,73,64|R|3|3|177|Italy|12112|Panathinaikos
André Silva|ST|30|77|77|72,77,70,77,46,75,67,82|R|3|4|185|Portugal|23013|FC Porto
Levi García|ST/RW|28|77|77|86,74,70,80,35,79,73,76|L|3|4|181|Trinidad and Tobago|59002|Panathinaikos
Mykola Matviienko|CB/LB/RB|30|77|77|77,58,71,69,78,76,76,76|L|3|2|181|Ukraine|02202|Shakhtar Donetsk
Gonzalo Montiel|RB/RW|29|77|77|78,72,71,74,73,80,82,75|R|3|3|175|Argentina|13012|River Plate
Santiago Ascacíbar|DM/CM/RW|29|77|77|82,74,72,75,73,76,92,62|R|3|3|169|Argentina|11513|Boca Juniors
Luka Jović|ST|28|77|77|73,78,68,76,33,73,65,79|R|4|3|181|Serbia|1a014|AEK Athens
Caio Henrique|LB/LW|29|77|77|76,58,77,77,72,66,80,62|L|2|3|178|Brazil|03231|Ajax
Joaquín Pereyra|CM/LW/RW|27|77|78|66,70,77,75,64,69,87,47|L|3|3|181|Argentina|22011|Minnesota United
Alexis Vega|LW/ST/AM|28|77|77|76,77,75,78,32,72,75,64|R|3|4|173|Mexico|22024|Deportivo Toluca
Sebastián Villa|ST/LW/AM|30|77|77|90,78,74,79,34,72,83,58|R|4|5|179|Colombia|41001|Boca Juniors
Raphael Veiga|AM/CM|31|77|77|78,80,76,78,44,64,71,45|L|3|3|176|Brazil|12112|Club América
Barnabás Varga|ST|31|77|77|71,75,59,72,32,74,70,89|R|4|3|185|Hungary|12432|AEK Athens
Zaydou Youssouf|DM/CM|27|77|78|70,65,73,79,70,82,85,59|L|3|3|181|Comoros|51012|Al Fateh
Germán Berterame|ST/RW/LW|27|77|78|76,77,69,76,34,73,79,78|R|3|2|178|Mexico|2a012|Inter Miami CF
Marcin Bułka|GK|26|77|78|26,30,53,14,15,82,40,10|R|2|1|199|Poland|13504|Neom
Pepê|RW/LW|29|77|77|86,67,70,82,52,61,76,42|R|2|4|173|Brazil|22003|FC Porto
Dennis Man|RW|27|77|78|88,74,71,78,45,72,73,67|L|2|4|183|Romania|13013|PSV
Martín Ojeda|AM/ST/LW|27|77|78|83,75,76,76,34,65,87,59|L|3|4|175|Argentina|22010|Orlando City
Predrag Rajković|GK|30|77|77|28,32,52,13,11,66,40,13|R|2|1|191|Serbia|20112|Al Ittihad
Mehdi Taremi|ST|34|77|77|70,77,72,75,39,67,65,79|R|4|4|187|Iran|3a033|Olympiacos FC
Matěj Kovář|GK|26|77|78|32,34,60,28,12,55,40,11|R|4|1|196|Czech Republic|02312|PSV
Fashion Sakala|LW/ST/AM|29|77|77|90,77,65,77,32,67,83,73|R|4|4|178|Zambia|51012|Al Fayha
Sem Steijn|AM/CM/DM|24|77|80|68,82,74,76,43,70,72,74|R|3|3|173|Holland|1a500|Feyenoord
Patrik Hrošovský|CM/AM/DM|34|77|77|60,76,76,77,71,71,90,57|R|3|3|173|Slovakia|12412|Viktoria Plzeň
Petar Musa|ST/AM|28|77|77|82,76,63,71,41,81,76,73|R|3|3|190|Croatia|13002|FC Dallas
Marcel Ruiz|CM/AM/DM|25|77|79|76,66,76,76,66,68,85,60|R|3|3|180|Mexico|32002|Deportivo Toluca
Michal Sadílek|DM/CM|27|77|78|60,61,75,72,73,79,86,66|L|2|3|170|Czech Republic|12411|Slavia Praha
Leandro Barreiro|CM/DM/AM|26|77|78|80,70,69,79,73,69,85,52|R|3|3|174|Luxembourg|51012|SL Benfica
José Paradela|AM/RW/CM|27|77|78|73,67,78,77,59,63,78,50|L|3|3|179|Argentina|12112|Cruz Azul
Willer Ditta|CB|29|77|77|64,32,51,61,76,84,80,74|R|3|2|180|Colombia|31014|Cruz Azul
Enzo Barrenechea|DM/CM|25|77|79|57,69,72,74,72,73,82,45|R|3|3|186|Argentina|32302|SL Benfica
Jean Lucas|CM/DM|28|77|77|72,71,74,77,73,75,82,67|R|3|3|181|Brazil|51012|Bahia
Enzo Millot|AM/CM/DM|24|77|80|74,69,75,81,61,55,73,44|L|2|4|174|France|41101|Al Diriyah
Jakub Kamiński|LW/AM/RW|24|77|79|84,70,69,79,57,62,87,68|R|3|3|179|Poland|13201|SL Benfica
Brian Rodríguez|LW/ST/AM|26|77|78|85,71,71,79,33,56,61,55|R|3|3|174|Uruguay|03102|Club América
Darwin Núñez|ST/LW|27|77|78|86,76,72,74,49,82,79,76|R|3|3|187|Uruguay|26032|Al Diriyah
Sven Mijnans|AM/CM/DM|26|77|78|54,71,77,77,65,73,88,67|L|3|3|190|Holland|13400|PSV
Oscar Dorley|DM/CM/LW|28|77|77|76,57,75,79,75,72,86,64|L|3|4|174|Liberia|51011|Al Taawoun
Artem Bondarenko|AM/CM/DM|25|77|80|74,71,76,76,63,64,70,62|L|2|3|181|Ukraine|12402|Al Ahli
Lorenzo Pirola|CB/LB|24|77|80|69,45,61,67,77,76,68,77|L|3|2|185|Italy|12302|Olympiacos FC
Erik Lira|DM/CM/CB|26|77|78|79,60,65,70,78,76,90,62|R|3|2|170|Mexico|22013|Cruz Azul
Emmanuel Agbadou|CB|29|77|77|79,50,63,65,76,81,68,75|R|3|2|192|Côte d'Ivoire|59312|Beşiktaş
İsmail Yüksek|DM/CM|27|77|78|74,59,70,75,76,79,85,73|R|3|3|183|Turkey|0a312|Fenerbahçe
Luciano Valente|CM/AM/DM|22|77|82|70,67,78,79,62,75,81,68|R|3|3|189|Holland|13411|Feyenoord
Nikola Vasilj|GK|30|77|77|33,29,52,17,13,72,40,12|R|3|1|193|Bosnia and Herzegovina|12112|Al Diriyah
Alan Lescano|CM/RW/AM|24|77|79|71,72,74,78,66,75,91,59|L|3|4|181|Argentina|23000|Argentinos Jrs.
Wouter Goes|CB|22|77|81|60,31,58,67,77,81,73,75|R|3|2|188|Holland|13110|AZ
Carlos Álvarez|RW/AM/CM|22|77|81|76,73,75,81,40,58,72,45|L|3|3|168|Spain|23104|Club América
Oscar Gloukh|AM/LW/CM|22|77|82|73,74,73,82,34,49,67,52|R|4|4|170|Israel|03112|Ajax
Altimira|DM/CM|24|77|80|68,65,71,73,76,77,75,67|R|3|3|188|Spain|03302|Sporting CP
Kodai Sano|CM/DM|22|77|82|68,62,75,81,70,68,86,51|R|3|3|176|Japan|26201|PSV
Yarek|CB/LB|21|77|83|69,52,65,68,77,76,73,76|L|3|2|192|Spain|04410|PSV
Jacobo Ramón|CB|21|76|85|69,41,54,59,78,73,66,78|R|3|2|196|Spain|2a010|Como 1907
Martim Fernandes|RB/LB/RW|20|76|82|82,56,70,75,71,67,74,55|R|2|2|181|Portugal|06131|FC Porto
Arseniy Batagov|CB|24|76|79|68,40,60,63,77,74,71,75|L|3|2|185|Ukraine|0a311|Trabzonspor
Cláudio Braga|ST/AM/LW|26|76|77|74,76,68,76,47,70,83,74|R|3|3|180|Portugal|1a111|Hearts
Jan Virgili|LW/RW|20|76|82|86,67,69,79,39,51,66,53|R|3|4|168|Spain|13002|Club Brugge
Nahuel Guzmán|GK|40|76|76|48,32,57,28,26,83,40,32|R|3|1|193|Argentina|16132|Tigres de la UANL
Éver Banega|CM/DM/AM|38|76|76|52,72,79,77,70,72,73,55|R|4|4|176|Argentina|31034|Defensa
Éverton Ribeiro|CM/AM/DM|37|76|76|70,75,79,77,52,51,62,64|L|3|4|171|Brazil|22012|Bahia
Taison|LW/AM|38|76|76|82,75,73,81,44,64,68,56|R|3|4|172|Brazil|31012|PAOK FC
Manuel Lanzini|AM/LW/CM|33|76|76|70,72,76,79,51,50,60,53|R|3|4|170|Argentina|13013|Vélez Sarsfield
Alexandre Lacazette|ST/AM|35|76|76|64,80,73,75,44,73,65,73|R|4|4|175|France|41013|Neom
Xherdan Shaqiri|AM/RW/ST|34|76|76|68,79,78,78,40,71,72,45|L|4|5|169|Switzerland|13314|FC Basel 1893
Willian José|ST|34|76|76|62,78,65,70,39,80,65,76|R|4|4|186|Brazil|32012|Bahia
Lars Unnerstall|GK|36|76|76|32,31,46,18,11,82,40,10|R|1|1|198|Germany|16514|FC Twente
Colin Coosemans|GK|33|76|76|44,34,58,23,12,63,40,13|R|4|1|186|Belgium|02112|RSC Anderlecht
Steven Berghuis|RW/AM/CM|34|76|76|62,75,84,76,42,66,73,48|L|2|3|181|Holland|12111|Ajax
Davy Klaassen|CM/DM|33|76|76|42,77,72,70,74,75,73,75|R|3|3|179|Holland|0a511|Ajax
Davy Roef|GK|32|76|76|50,35,56,22,12,70,40,12|R|3|1|187|Belgium|12413|KAA Gent
Stefan Savić|CB|35|76|76|54,35,56,56,78,75,55,79|R|3|2|187|Montenegro|22012|Trabzonspor
Rob Schoofs|CM/DM/AM|32|76|76|49,72,76,74,67,69,82,56|L|4|3|178|Belgium|02331|R. Union St.-G.
Lucas Ocampos|LW/ST/AM|32|76|76|75,76,75,77,57,81,80,75|R|3|4|187|Argentina|13112|CF Monterrey
Emil Forsberg|AM/CM/DM|34|76|76|61,75,79,76,35,61,70,44|R|4|4|177|Sweden|13513|Red Bulls
Albert Rusnák|AM/DM/CM|32|76|76|71,74,76,75,49,64,83,43|R|5|4|175|Slovakia|13213|Sounders FC
Haris Tabaković|ST|32|76|76|65,74,52,67,33,81,78,83|R|2|2|194|Bosnia and Herzegovina|1a013|RB Salzburg
Camilo Vargas|GK|37|76|76|46,36,50,18,23,67,45,27|L|3|1|187|Colombia|22012|Club Atlas
Timo Werner|LW/ST/AM|30|76|76|92,73,68,76,35,66,70,72|R|4|3|180|Germany|1a512|SJ Earthquakes
Alex Telles|LB/LW|33|76|76|73,73,78,75,72,68,77,61|L|2|3|181|Brazil|22012|Botafogo
Abderrazak Hamdallah|ST/AM|35|76|76|54,78,70,74,31,76,65,81|R|3|3|179|Morocco|23012|Al Taawoun
Guido Carrillo|ST|35|76|76|49,77,65,73,45,79,75,83|R|3|4|187|Argentina|23103|Estudiantes
Seko Fofana|CM/DM|31|76|76|68,76,73,75,71,79,75,58|R|4|3|185|Côte d'Ivoire|50031|FC Porto
Allan Saint-Maximin|LW|29|76|76|89,69,69,83,29,67,68,53|R|4|5|173|France|59032|Charlotte FC
Cristian Arango|ST/AM/LW|31|76|76|68,78,69,74,35,70,67,75|R|3|3|178|Colombia|41012|Atl. Nacional
Sebastián Driussi|ST/AM|30|76|76|82,74,72,78,45,72,64,73|R|3|3|178|Argentina|3a004|River Plate
Alfredo Morelos|ST|30|76|76|70,76,66,72,43,77,70,75|R|4|2|177|Colombia|41012|Atl. Nacional
Nahuel Losada|GK|33|76|76|52,36,51,18,18,76,40,20|R|2|1|184|Argentina|22114|Lanús
Franco Cristaldo|AM/CM/LW|29|76|76|78,72,73,76,65,73,84,65|R|3|4|170|Argentina|23003|Talleres
Jeppe Tverskov|DM/CM/CB|33|76|76|50,52,66,68,71,83,86,70|R|4|2|185|Denmark|33504|San Diego FC
Patrick Pflücke|RW/LW/AM|29|76|76|78,67,74,78,51,54,80,45|L|3|4|170|Germany|02602|Sp. Charleroi
Marcos Acuña|LB/LW|34|76|76|72,71,77,80,69,85,90,74|L|3|3|172|Argentina|2a012|River Plate
Gabriel Ávalos|ST|35|76|76|68,75,64,74,45,85,81,77|R|4|3|190|Paraguay|22014|Independiente
Cristian Espinoza|RW/AM/CM|31|76|76|82,70,73,76,48,65,86,45|R|5|4|173|Argentina|13003|Nashville SC
Vincent Janssen|ST/AM/CM|32|76|76|67,74,69,72,48,89,86,73|L|4|3|183|Holland|1a324|Portland Timbers
Daniel Podence|LW/RW|30|76|76|76,69,73,82,33,51,72,42|R|4|4|165|Portugal|1a211|Al Shabab
Hwang In Beom|CM/DM/AM|29|76|76|62,70,76,77,63,65,84,56|R|5|4|178|Korea Republic|2a001|FC Porto
Lucas Martínez Quarta|CB|30|76|76|74,67,70,70,75,83,77,75|R|3|2|183|Argentina|23102|River Plate
Oussama Idrissi|LW|30|76|76|75,76,74,78,35,72,74,48|R|2|4|175|Morocco|22012|Pachuca
Álvaro Montero|GK|31|76|76|43,36,53,19,20,77,45,14|R|2|1|196|Colombia|31011|Boca Juniors
Kaan Kairinen|CM/DM|27|76|77|64,63,77,74,69,73,80,64|L|3|3|185|Finland|13113|AEK Athens
Junya Ito|RW/LW|33|76|76|86,69,72,76,58,70,88,44|R|4|4|176|Japan|2a301|KRC Genk
Jens Petter Hauge|LW/RW|26|76|77|84,72,72,77,44,65,83,49|R|4|4|184|Norway|1a500|FK Bodø/Glimt
Sam Surridge|ST|28|76|76|64,77,57,70,29,75,65,78|R|3|2|191|England|2a510|Nashville SC
Mads Bech Sørensen|CB|27|76|77|76,42,62,60,75,84,78,74|L|3|2|189|Denmark|13414|FC Midtjylland
Jota|LW/RW|27|76|77|83,72,72,80,37,57,59,62|R|4|5|175|Portugal|32611|Celtic
Carlos Rodríguez|CM/DM/AM|29|76|76|78,67,73,78,65,69,88,50|R|3|3|171|Mexico|32002|Cruz Azul
Doğucan Haspolat|DM/CM|26|76|77|61,56,73,72,70,71,77,44|R|3|3|177|Turkey|12013|KVC Westerlo
Răzvan Marin|CM/DM|30|76|76|66,74,78,75,67,74,81,64|R|4|3|175|Romania|12114|AEK Athens
Dimitris Giannoulis|LB/LW|30|76|76|84,55,69,73,70,64,80,49|L|2|3|175|Greece|23012|PAOK FC
Calvin Stengs|AM/CM/RW|27|76|77|64,68,77,77,50,67,65,44|L|3|4|187|Holland|31011|AZ
Oleksandr Zubkov|RW/LW|29|76|76|82,75,73,76,30,70,80,56|L|4|4|181|Ukraine|01503|AEK Athens
Kévin Denkey|ST|25|76|79|74,78,55,73,29,83,81,72|R|3|3|181|Togo|51014|FC Cincinnati
Diego Lainez|RW/AM/CM|26|76|77|86,67,69,81,50,55,77,48|L|2|4|168|Mexico|32002|Tigres de la UANL
Jaminton Campaz|LW/AM/CM|26|76|77|82,73,73,76,30,59,74,39|L|2|3|168|Colombia|51003|Rosario Central
Aboubakary Koita|LW/RW/ST|27|76|77|86,77,70,80,58,70,76,40|R|4|4|175|Mauritania|61013|AEK Athens
Georgios Giakoumakis|ST|31|76|76|74,75,55,68,29,79,69,81|R|3|2|185|Greece|31013|Al Ain FC
Eldor Shomurodov|ST/AM|31|76|76|79,75,68,76,40,72,81,75|R|4|3|190|Uzbekistan|23000|Başakşehir
Fernando Gorriarán|DM/CM|31|76|76|74,69,74,76,73,71,86,57|R|4|3|181|Uruguay|12112|Club Tigres
Miguel Ángel Merentiel|ST|30|76|76|77,75,61,73,37,76,74,71|R|3|3|179|Uruguay|22011|Boca Juniors
Lazar Carević|GK|27|76|77|26,30,49,14,15,57,40,11|R|3|1|195|Montenegro|12132|FC Famalicão
Perr Schuurs|CB|26|76|77|68,64,71,66,78,68,50,75|R|3|2|191|Holland|1a402|N.E.C. Nijmegen
Håkon Evjen|RW/CM/DM|26|76|77|88,66,71,76,63,66,87,46|L|2|4|178|Norway|02311|FK Bodø/Glimt
Luis Romo|DM/CM/CB|31|76|76|68,66,71,67,71,82,81,74|R|4|3|181|Mexico|41004|Club Deportivo Guadalajara
Yacine Adli|CM/AM/DM|26|76|77|72,69,77,75,70,75,73,62|R|3|3|186|France|22012|Al Shabab
Nehuén Pérez|CB|26|76|77|55,37,54,55,78,76,72,74|R|3|2|186|Argentina|2a002|FC Porto
Lovro Majer|AM/CM/RW|28|76|76|70,71,77,78,60,69,80,55|L|3|4|178|Croatia|13403|AEK Athens
Vitalii Buialskii|AM/CM/DM|33|76|76|74,71,74,78,67,55,77,38|R|4|3|175|Ukraine|12501|Dynamo Kyiv
Vitinho|RB/RW|27|76|77|85,45,68,75,69,68,80,59|R|4|3|174|Brazil|41012|Botafogo
Carlos Vicente|RW|27|76|77|79,72,74,75,40,64,70,56|R|3|3|179|Spain|13732|Birmingham City
Matías Palacios|AM/CM/DM|24|76|79|74,71,77,76,51,62,82,48|R|3|4|173|United Arab Emirates|13014|Al Ain FC
Tomáš Holeš|CB/DM|33|76|76|74,58,69,69,75,80,77,77|R|4|2|180|Czech Republic|12602|Slavia Praha
Francisco Moura|LB/LW|26|76|77|74,63,75,75,71,74,79,66|L|2|3|181|Portugal|02113|FC Porto
Israel Reyes|RB/CB/DM|26|76|77|82,65,66,70,76,77,80,69|R|4|2|179|Mexico|13102|Club América
Borja Sainz|LW|25|76|78|82,76,73,76,55,70,83,34|R|3|3|178|Spain|16033|FC Porto
Federico Viñas|ST/RW/LW|28|76|76|77,73,64,76,47,85,84,81|L|3|3|181|Uruguay|14104|Deportivo Toluca
Gift Links|LW/RW/LB|27|76|77|94,64,72,74,68,71,88,61|L|3|4|170|South Africa|41011|AGF
Joe Bell|DM/CM|27|76|77|68,65,73,70,71,81,88,65|R|3|3|181|New Zealand|14302|Viking FK
Lazaros Rota|RB|28|76|76|81,47,66,70,72,76,86,65|R|3|3|180|Greece|12302|AEK Athens
David Zima|CB|25|76|78|76,39,56,67,77,75,71,71|R|4|2|190|Czech Republic|03411|Slavia Praha
Puertas|AM/CM/RW|27|76|77|71,75,77,78,69,77,85,47|R|4|4|178|Spain|22012|Al Qadisiyah
Aral Şimşir|LW/ST/AM|24|76|79|82,69,74,78,36,72,83,40|R|4|5|175|Turkey|13012|Trabzonspor
Lesley Ugochukwu|DM/CM/AM|22|76|80|64,62,70,72,74,76,73,75|R|3|3|191|France|69013|Galatasaray
Lautaro Blanco|LB/LW|27|76|77|85,54,74,73,69,77,83,54|L|2|3|176|Argentina|13012|Boca Juniors
Fotis Ioannidis|ST|26|76|77|77,75,62,77,35,77,75,75|R|4|3|186|Greece|12112|Sporting CP
Jayden Oosterwolde|CB/LB|25|76|78|88,42,64,72,75,81,80,71|L|2|2|192|Holland|31010|Fenerbahçe
Václav Jemelka|CB/LB|31|76|76|66,49,65,68,76,78,73,77|L|2|2|187|Czech Republic|03312|Viktoria Plzeň
Jordan Bos|LB/LW|23|76|81|90,65,68,75,69,80,83,59|L|4|3|180|Australia|13114|Feyenoord
Jarne Steuckers|RW|24|76|78|68,74,77,75,40,67,84,48|L|3|3|179|Belgium|1a111|VfL Bochum 1848
Exequiel Zeballos|LW/RW|24|76|78|85,67,68,80,30,57,74,30|R|3|5|175|Argentina|22001|Boca Juniors
Tiago Palacios|RW/AM/ST|25|76|78|78,71,73,79,47,56,74,48|L|3|4|167|Uruguay|31003|Estudiantes
Pedro Vite|CM/DM/AM|24|76|79|80,61,73,75,73,67,91,49|L|4|3|173|Ecuador|41012|Club Universidad Nacional
Tomás Galván|AM/LW/CM|26|76|77|84,68,73,77,64,69,91,37|R|3|4|172|Argentina|2a001|River Plate
Bart van Rooij|RB/CM|25|76|78|87,51,68,71,69,77,89,52|R|3|2|174|Holland|1a312|FC Twente
Souffian El Karouani|LB/LW|25|76|78|70,58,77,74,70,72,81,55|L|3|3|178|Morocco|2a111|Al Qadisiyah
Darko Nejašmić|DM/CM|27|76|77|60,49,65,69,71,78,88,68|R|4|2|183|Croatia|13212|N.E.C. Nijmegen
Oussama Targhalline|DM/CM|24|76|79|62,64,72,76,74,68,78,64|R|3|3|186|Morocco|11110|Feyenoord
Filipe Relvas|CB|26|76|77|63,44,68,60,76,80,80,75|L|2|2|194|Portugal|12113|AEK Athens
Ernest Poku|RW/LW|22|76|82|90,67,68,77,40,64,77,47|R|5|3|173|Holland|61010|Beşiktaş
Paul Wanner|AM/CM/RW|20|76|84|72,66,74,77,57,66,80,53|L|3|4|185|Austria|03311|PSV
Fresneda|RB/RW|21|76|85|80,51,61,75,72,72,85,62|R|4|3|181|Spain|1a103|Sporting CP
Leandro Lozano|RB/RW|27|76|77|84,58,70,69,72,80,74,64|R|3|2|169|Uruguay|3a013|Boca Juniors
Luís Esteves|CM/AM/DM|28|76|76|76,70,76,79,59,60,78,33|R|3|3|169|Portugal|23031|Club Atlas
Joel Ordoñez|CB|22|76|82|72,26,55,57,75,80,72,73|R|3|2|188|Ecuador|51002|Club Brugge
Leonardo Lelo|LW/LB|26|76|77|82,59,73,75,71,73,90,61|L|3|3|175|Portugal|22002|SC Braga
Arthur Vermeeren|CM/DM|21|76|82|66,55,78,77,66,66,76,54|R|4|3|180|Belgium|0a312|Royal Antwerp FC
Ryan Flamingo|CB|23|76|80|62,63,66,67,75,78,61,75|R|4|3|185|Holland|41011|PSV
Matte Smets|CB|22|76|80|63,33,69,67,77,75,81,70|R|3|2|184|Belgium|0a502|KRC Genk
Gustavo Sá|AM/CM/DM|21|76|82|74,70,75,75,70,76,69,68|R|3|3|189|Portugal|1a302|Olympiacos FC
Givairo Read|RB/RW|20|76|82|80,56,70,73,71,75,73,58|R|3|3|183|Holland|51010|Feyenoord
Lautaro Di Lollo|CB|22|76|81|80,31,45,48,76,85,78,82|R|3|2|187|Argentina|23013|Boca Juniors
Ângelo|CM/LW/RW|21|76|85|86,66,74,82,63,63,66,42|L|2|5|180|Brazil|41013|Al Nassr
Alex Arce|ST|31|76|76|75,78,51,71,23,74,65,80|R|3|2|187|Paraguay|2a002|Ind. Rivadavia
Žan Vipotnik|ST|24|76|79|67,79,60,70,23,70,72,75|R|4|2|185|Slovenia|13123|Swansea City
Alex Luna|AM/ST/LW|22|75|81|86,73,73,74,49,60,75,53|R|3|3|174|Argentina|13002|Instituto
Kings Kangwa|CM/DM|27|75|76|81,75,73,79,62,69,80,55|R|4|4|170|Zambia|61002|Panathinaikos
Sorriso|RW/LW|25|75|77|80,72,68,76,30,52,71,50|R|3|4|176|Brazil|3a510|FC Famalicão
Kees Smit|CM/DM/AM|20|75|84|60,63,74,79,65,69,82,52|R|3|4|180|Holland|03300|AZ
Lautaro Rivero|CB/LB|22|75|81|73,56,67,67,74,82,79,73|L|3|2|185|Argentina|23002|River Plate
Arthur Chaves|CB|25|75|78|80,37,52,54,76,76,79,77|R|4|2|188|Brazil|12312|Botafogo`;
const FIRST=["Jack", "Harry", "Oliver", "George", "Charlie", "Alfie", "Freddie", "Archie", "Theo", "Leo", "Noah", "Kai", "Ethan", "Mason", "Tyler", "Callum", "Rhys", "Liam", "Ryan", "Jamie", "Lucas", "Mateo", "Hugo", "Luca", "Rafael", "Joao", "Tomas", "Nico", "Marco", "Diego", "Kofi", "Kwame", "Tariq", "Malik", "Idris", "Samuel", "Daniel", "Joseph", "Elijah", "Isaac", "Finn", "Oscar", "Ruben", "Sven", "Jonas", "Emil", "Matteo", "Andre", "Yusuf", "Jaden", "Ricky", "Dexter", "Ronan", "Cian", "Declan", "Lewis", "Owen", "Reece", "Zack", "Ben"];
const LAST=["Walker", "Bennett", "Hughes", "Clarke", "Turner", "Hall", "Wright", "Carter", "Mitchell", "Shaw", "Fletcher", "Barker", "Holt", "Price", "Webb", "Hayes", "Ward", "Fox", "Lane", "Grant", "Mendes", "Silva", "Costa", "Moreno", "Navarro", "Rossi", "Bianchi", "Muller", "Jansen", "De Vries", "Mensah", "Owusu", "Diallo", "Traore", "Okafor", "Adeyemi", "Kone", "Sarr", "Bamba", "Ndiaye", "Larsen", "Nilsson", "Berg", "Novak", "Kovac", "Murphy", "Doyle", "Byrne", "Quinn", "Kelly", "Ellis", "Reid", "Pearce", "Doherty", "Sinclair", "Abbott", "Rowe", "Marsh", "Lowe", "Dunne"];
const MGRPOOL=["Pep Guardiola", "Jurgen Klopp", "Arne Slot", "Eddie Howe", "Ange Postecoglou", "Graham Potter", "Kieran McKenna", "Sean Dyche", "Vitor Pereira", "Marco Silva", "Russell Martin", "Nuno Espirito Santo", "Gareth Southgate", "Julen Lopetegui", "Steve Cooper", "Simone Inzaghi", "Antonio Conte", "Stefano Pioli", "Thiago Motta", "Igor Tudor", "Rafa Benítez", "Xavi Hernández", "Ernesto Valverde", "Marcelino", "Imanol Alguacil", "Míchel", "Quique Setién", "Roger Schmidt", "Bo Svensson", "Christophe Galtier", "Rudi Garcia", "Patrick Vieira", "Sérgio Conceição", "Abel Ferreira", "Michael Carrick"];
