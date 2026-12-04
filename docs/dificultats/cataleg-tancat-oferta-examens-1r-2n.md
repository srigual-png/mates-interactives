# Catàleg d’oferta d’exàmens — inventari disponible de 1r i 2n ESO

**Estat:** implementat localment a la web: 78 exàmens individuals, 26 paquets combinats i el mode mixt d’Espacial de 2n. L’auditoria base va validar 61 de les 63 cel·les individuals de 1r i 2n numèric; després s’hi han afegit set cel·les espacials i deu de Mesura, totes dues ampliacions amb estatus provisional.
**Abast:** inventari revisat de 1r ESO i 2n ESO numèric, més ampliacions focalitzades de 2n ESO espacial i de mesura. No representa encara l’inventari complet de tots els sentits de 2n ESO ni dels cursos següents.
**Criteri aplicat:** una oferta individual requereix almenys 12 enunciats únics vàlids i 3 famílies diferents. Les xifres de l’auditoria base són límits inferiors observats amb 3.000 intents deterministes per tema, no el total teòric del generador. Les famílies de 2n espacial i de mesura es mantenen com a candidates provisionals fins que se’n completi la revisió formal.

La matriu descriu l’oferta incorporada localment. Els paquets combinats, les 61 cel·les base i les set cel·les espacials conserven les comprovacions prèvies. De Mesura s’hi incorporen deu cel·les candidates: les set inicials i tres nivells N2 afegits després de reavaluar varietat. El mostreig del constructor de les tres noves rutes ha retornat 12 enunciats únics i el nivell previst. La classificació de famílies de les ampliacions continua sent provisional.

## Llegenda

- **I** — examen individual del tema i nivell.
- **C-Bxx** — examen combinat; cal incloure el tema en un dels paquets B indicats.
- **—** — sense oferta: no hi ha exercicis d’aquest nivell o no s’assoleix la varietat mínima per oferir-lo individualment.

Els nivells són ordinaris: **N1 bàsic, N2 intermedi i N3 avançat**. No s’ofereix un examen individual d’un nivell només perquè hi hagi molts enunciats: també cal varietat de famílies.

| Nivell | Individual | Combinat | Sense oferta |
|---|---:|---:|---:|
| N1 | 41 | 15 | 8 |
| N2 | 34 | 23 | 7 |
| N3 | 3 | 20 | 41 |
| **Total** | **78** | **58** | **56** |

## Catàleg de disponibilitat per tema

### 1r ESO — Numèric

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Nombres naturals | I | C-B04 | C-B10 |
| Sistema de numeració decimal | C-B01 | C-B05 | C-B10 |
| Operacions bàsiques | I | I | C-B10 |
| Potències i arrels | I | C-B06 | C-B11 |
| Jerarquia d’operacions | C-B26 | I | C-B11 |
| Divisibilitat | C-B02 | C-B07 | C-B10 |
| MCD i mcm | C-B02 | I | C-B10 |
| Nombres enters | I | C-B08 | C-B12 |
| Nombres decimals | I | I | C-B11 |
| Proporcionalitat directa | I | C-B09 | C-B12 |
| Percentatges | C-B03 | I | C-B12 |
| Fraccions | I | I | C-B11 |

### 1r ESO — Mesura

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Sistema Mètric Decimal | C-B13 | C-B15 | C-B17 |
| Conversions d’unitats | C-B13 | I | C-B17 |
| Mesura del temps | C-B14 | I | C-B18 |
| Perímetres | C-B14 | I | C-B18 |
| Àrees | I | I | C-B18 |
| Mesurament i precisió | I | I | C-B17 |
| Estimació | C-B13 | C-B16 | C-B17 |
| Problemes de context | — | — | C-B18 |

### 1r ESO — Espacial

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Elements geomètrics bàsics | I | — | — |
| Angles: tipus i relacions | I | C-B19 | — |
| Polígons | I | C-B19 | — |
| Triangles | I | C-B19 | — |
| Quadrilàters | I | C-B19 | — |
| Circumferència i cercle | I | C-B19 | — |
| Visualització i modelització geomètrica | I | I | — |

### 1r ESO — Estocàstic

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Recollida i inferència | I | I | — |
| Taules de freqüències | I | I | — |
| Diagrames de barres | I | C-B21 | — |
| Diagrames de sectors | I | I | — |
| Polígons de freqüències | I | C-B21 | — |
| Mitjana aritmètica | C-B20 | C-B22 | — |
| Mediana | C-B20 | C-B22 | — |
| Moda | I | C-B22 | — |
| Probabilitat | I | I | — |

### 1r ESO — Algebraic

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Traducció al llenguatge algebraic | I | C-B24 | — |
| Patrons numèrics i geomètrics | I | C-B25 | — |
| Expressions: termes i coeficients | I | — | — |
| Simplificació d’expressions | C-B23 | C-B24 | — |
| Equacions de primer grau | C-B23 | C-B24 | — |
| Pensament computacional | I | C-B25 | — |

### 2n ESO — Numèric

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Nombres racionals | I | I | I |
| Fraccions amb sentit | I | I | I |
| Operacions amb nombres racionals | I | I | I |
| Potències | I | I | — |
| Aproximacions i errors | I | I | — |
| Proporcionalitat directa | I | I | — |
| Percentatges | I | I | — |
| Recomptes sistemàtics | I | I | — |

### 2n ESO — Espacial (ampliació focalitzada)

Aquesta passada incorpora set ofertes individuals provisionals després de revisar la varietat dels generadors i comprovar que el constructor produeix 12 preguntes per nivell. Les altres 14 cel·les d’aquests set temes continuen sense oferta.

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Semblança i congruència | I | I | — |
| Tales, escales i mesures indirectes | — | — | — |
| Teorema de Pitàgores | I | I | — |
| Poliedres i cossos rodons | I | — | — |
| Desenvolupaments i visualització 3D | — | I | — |
| Coordenades cartesianes | I | — | — |
| Modelització i connexions geomètriques | — | — | — |

Les famílies utilitzades en aquesta selecció són agrupacions candidates del document d’inventari espacial, encara no incorporades a families-validades.json. S’han evitat els temes on la varietat no està prou establerta i el nivell N3; també s’ha exclòs del generador de Semblança el tipus d’exercici marcat com a curricularment dubtós. L’examen mixt de Sentit Espacial continua sent un accés separat al selector de temes i no compta com una oferta individual.

**Comprovació local:** els constructors de les set cel·les ofertes han retornat 12 preguntes cadascun. El selector del mode mixt obre amb set temes de 2n espacial i la passada de navegador no ha detectat errors de pàgina. Aquesta comprovació verifica la generació i el flux, però no substitueix la validació formal de famílies.

### 2n ESO — Mesura (ampliació focalitzada)

S’hi incorporen deu cel·les candidates: les set de la primera ampliació i tres noves de N2 (Unitats, Estimació i Problemes de mesura). El mostreig del constructor de cadascuna d’aquestes tres rutes ha retornat 12 enunciats únics i el nivell previst. La identificació de famílies parteix dels grups candidats del document de revisió; **no equival a validació docent oficial** i queda provisional fins a una revisió formal. No s’ha modificat `families-validades.json`.

| Tema | N1 | N2 | N3 |
|---|---|---|---|
| Unitats i conversions | I | I | — |
| Escales i mesures indirectes | — | I | — |
| Teorema de Pitàgores | — | I | — |
| Perímetres i àrees | I | I | — |
| Superfícies i volums | — | I | — |
| Estimació, precisió i error | I | I | — |
| Problemes de mesura | — | I | — |

S’han triat nivells amb procediments diferenciables: conversions d’unitats, relació volum-capacitat i selecció d’unitats (Unitats N1); conversió composta, càlcul de volums i problemes de canvi d’unitats (Unitats N2); aplicacions de l’escala, àrees a escala i semblança/ombres (Escales N2); aplicacions directes i inverses del teorema, comprovació de triangles i problemes geomètrics de diversos passos (Pitàgores N2); àrees/perímetres bàsics i figures compostes o inversions de fórmules (Perímetres N1/N2); volum, capacitat, àrees laterals i dimensions desconegudes (Superfícies N2); estimació, precisió d’arrodoniment i errors de mesura (Estimació N1); precisió i error relatiu, comparació d’errors i compatibilitat d’intervals (Estimació N2); problemes de relació pitagòrica, àrees compostes i volum/superfície en context (Problemes N2).

Queden fora Escales N1, Pitàgores N1 i Superfícies N1 perquè la seva partició de famílies o nivells és massa ambigua o queda per sota de tres grups candidats clars. S’incorporen Unitats N2, Estimació N2 i Problemes de mesura N2: la reavaluació identifica, respectivament, tres, tres i vuit nuclis candidats diferenciables. En Problemes, les variants de context o de procediment compartit no es compten com famílies separades. No hi ha oferta N3. L’auditoria global cobreix 20 de 128 tipus amb oracle independent i registra zero famílies aprovades; les deu ofertes són, per tant, una ampliació provisional.

### Revisió interna dels nuclis candidats · 03/12/2026

He contrastat els tipus i els exemples de les fitxes de nivell amb la partició de 74 grups. He agrupat les variants de context o de direcció del càlcul abans de comptar procediments; els resultats següents són **nuclis pedagògics candidats**, no famílies aprovades.

| Oferta | Nuclis que poden comptar després d’agrupar variants | Recomanació i punt que cal vigilar |
|---|---|---|
| Unitats N1 | **3**: conversió decimal `U-D1`; equivalència volum-capacitat `U-VC`; tria d’unitat adequada `U-CTX` | Llindar candidat assolit just. No comptar longitud, massa i capacitat com tres famílies diferents dins `U-D1`. |
| Escales N2 | **5 o més**: escala lineal `E-L/E-INV`; factor quadràtic d’àrea `E-AREA`; semblança i mesures indirectes `E-SOMBRA/E-TALES`; diagnòstic d’error `E-ERROR`; perímetre a escala `E-PER` | Llindar candidat amb marge. `E-LIN` (itinerari) no es compta a part de l’aplicació de l’escala sense una decisió específica. |
| Pitàgores N2 | **4**: hipotenusa directa, inclosos els contextos `P-HIP`; catet invers `P-CAT`; comprovació de triangle rectangle `P-VERIF`; aplicació composta `P-COMPOST` | Llindar candidat assolit. Diagonals, rampes, cables i escales recolzades no es compten com famílies separades només pel context. |
| Perímetres N1 | **3 o 4**: àrea directa de figures `PA-FORM`; perímetre de polígon regular `PA-PER`; mesures del cercle `PA-CIRC`; diagnòstic de confusió entre longitud i àrea `PA-CIRC-DIAG` | Llindar candidat fràgil: cal confirmar que el diagnòstic és una decisió diferenciada i aclarir si circumferència i àrea del cercle s’han de separar. |
| Perímetres N2 | **4 o més**: figures compostes `PA-COMP`; sostracció d’àrees excloses `PA-REST`; càlcul invers del radi `PA-CIRC-INV`; apotema/polígon `PA-POL`; corona circular `PA-CORONA` | Llindar candidat amb marge. Les variants de retalls i marcs es compten juntes dins `PA-REST`. |
| Superfícies N2 | **4 o més**: volum/capacitat directa `SV-PRISMA/SV-VOL-CAP`; dimensions inverses `SV-CIL-INV/SV-VOL-INV`; àrees laterals i totals `SV-CIL-LATERAL/SV-CIL-TOTAL`; superfície i xarxa de cares `SV-SUPERF/SV-NET` | Llindar candidat amb marge. La identificació de cares i el càlcul d’àrea no se sumen automàticament si comparteixen només el mateix sòlid. |
| Estimació N1 | **3**: estimació plausible `EST-ORDRE`; arrodoniment `EST-ARROD`; error absolut i diagnòstic `EST-ERRABS` | Llindar candidat assolit just. Cal revisar que el tipus d’error conserva el context de mesura i no és només una operació aritmètica genèrica. |

**Dictamen d’aquesta passada:** les set cel·les tenen almenys tres nuclis diferenciables com a proposta, amb menys marge a Unitats N1, Estimació N1 i Perímetres N1. Recomano conservar les set com a **oferta local provisional** i no retirar-ne cap per manca de varietat de generadors. En canvi, cap no es pot registrar com a validada encara: les agrupacions estructurades marquen revisió docent pendent i el registre oficial continua sense famílies de Mesura de 2n.

**Revisió docent registrada (03/12/2026):** l’usuari confirma que els nuclis proposats per a Unitats N1 (`U-D1`, `U-VC`, `U-CTX`), Estimació N1 (`EST-ORDRE`, `EST-ARROD`, `EST-ERRABS`) i Perímetres N1 (`PA-FORM`, `PA-PER`, `PA-CIRC` i el diagnòstic `PA-CIRC-DIAG`) són prou diferents per comptar com a famílies candidates. Aquesta decisió resol el dubte de diferenciació d’aquestes tres cel·les; no converteix encara cap agrupació en registre oficial ni valida la resta de nivells. Segons el protocol, `families-validades.json` només s’actualitzarà després de fusionar i validar la PR funcional.

**Verificació local:** el verificador s’ha executat amb Playwright ja disponible al runtime local i Edge instal·lat. Ha confirmat per les set ofertes 12 enunciats únics, almenys tres tipus de generador i el nivell seleccionat; també ha comprovat els filtres i el recompte del catàleg, l’examen combinat, la vista de 390 px i l’absència d’errors JavaScript. La ruta amb query s’ha corregit perquè el verificador obri el fitxer local correctament. Això comprova el flux i la varietat tècnica, però no substitueix la validació formal de famílies: les ofertes continuen provisionals i no s’han publicat.

## Paquets combinats tancats

Cada paquet s’ofereix només al nivell indicat. El nombre entre parèntesis és el recompte de famílies diferents identificades en la unió de temes, després de descomptar famílies compartides.

| Codi | Nivell | Temes que s’inclouen | Famílies diferents | Preguntes úniques observades |
|---|---|---|---:|---|
| B01 | N1 | Sistema de numeració decimal + Nombres naturals | 5 | 3950 observades |
| B02 | N1 | Divisibilitat + MCD i mcm | 4 | 1072 observades |
| B03 | N1 | Proporcionalitat directa + Percentatges | 5 | 485 observades |
| B04 | N2 | Nombres naturals + operacions bàsiques | 4 | 1658 observades |
| B05 | N2 | Sistema de numeració decimal + Nombres decimals | 11 | 1330 observades |
| B06 | N2 | Potències i arrels + jerarquia d’operacions | 4 | 2063 observades |
| B07 | N2 | Divisibilitat + MCD i mcm | 4 | 811 observades |
| B08 | N2 | Nombres enters + operacions bàsiques | 4 | 1581 observades |
| B09 | N2 | Proporcionalitat directa + Percentatges | 5 | 2267 observades |
| B10 | N3 | Nombres naturals + Sistema de numeració decimal + Operacions bàsiques + Divisibilitat + MCD i mcm | 5 | 876 observades |
| B11 | N3 | Potències i arrels + Jerarquia d’operacions + Nombres decimals + Fraccions | 5 | 1147 observades |
| B12 | N3 | Nombres enters + Proporcionalitat directa + Percentatges | 3 | 793 observades |
| B13 | N1 | Sistema Mètric Decimal + Conversions d’unitats + Estimació | 4 | 814 observades |
| B14 | N1 | Mesura del temps + Perímetres | 3 | 261 observades |
| B15 | N2 | Sistema Mètric Decimal + Conversions d’unitats | 5 | 2315 observades |
| B16 | N2 | Estimació + Àrees | 12 | 2071 observades |
| B17 | N3 | Sistema Mètric Decimal + Conversions d’unitats + Mesurament i precisió + Estimació | 4 | 868 observades |
| B18 | N3 | Mesura del temps + Perímetres + Àrees + Problemes de context | 4 | 631 observades |
| B19 | N2 | Angles: tipus i relacions + Polígons + Triangles + Quadrilàters + Circumferència i cercle | 10 | 837 observades |
| B20 | N1 | Mitjana aritmètica + mediana | 4 | 1894 observades |
| B21 | N2 | Taules de freqüències + diagrames de barres + polígons de freqüències | 5 | 424 observades |
| B22 | N2 | Mitjana aritmètica + mediana + moda | 4 | 1603 observades |
| B23 | N1 | Simplificació d’expressions + equacions de primer grau | 3 | 511 observades |
| B24 | N2 | Traducció al llenguatge algebraic + Simplificació d’expressions + Equacions de primer grau | 5 | 1177 observades |
| B25 | N2 | Patrons numèrics i geomètrics + pensament computacional | 4 | 605 observades |
| B26 | N1 | Jerarquia d’operacions + operacions bàsiques | 4 | 1887 observades |

**Resultat de l’auditoria de paquets combinats (25/11/2026):** s’han fet 3.000 intents deterministes per tema per als 26 paquets. Tots han produït almenys 12 enunciats vàlids únics i han assolit exactament el recompte declarat de famílies; per tant, els 26 paquets superen provisionalment el criteri de volum i varietat en aquesta mostra. Les xifres de la taula són límits inferiors observats, no el total de preguntes possibles.

**Resultat de l’auditoria individual base (29/11/2026):** amb 3.000 intents deterministes, 61 de les 63 cel·les individuals han assolit almenys 12 enunciats únics i 3 famílies. El resultat és N1: 34/35; N2: 24/25; N3: 3/3. Les dues excepcions són «Problemes de context»: N1 ha produït 28 enunciats i 1 família; N2, 1.391 enunciats i 2 famílies. Per això es retiren de l’oferta individual en aquests nivells. Les xifres són límits inferiors de mostra, no el total possible del generador.

## Regles d’oferta

1. L’examen individual apareix només per a les cel·les **I**.
2. Per a les cel·les **C**, l’alumne parteix del tema escollit i se li ofereix el paquet indicat. Els paquets poden incloure un tema que també disposa d’examen individual.
3. Els paquets no combinen cursos ni sentits matemàtics diferents.
4. Les cel·les **—** no es mostren com a nivells d’examen ni s’omplen amb preguntes d’un altre nivell.
5. Si una família apareix en més d’un tema del mateix paquet, només compta una vegada per comprovar la varietat.
6. Si en el futur s’afegeixen o es retiren exercicis, es recalcula l’elegibilitat a partir de les famílies i preguntes vigents. El paquet només es conserva si continua complint el criteri; no s’hi afegeixen exercicis automàticament.

## Estat i límits de la decisió

La matriu de famílies es basa en l’inventari validat. Les auditories dels paquets combinats i de les 61 cel·les individuals base provenen de mostres deterministes de 3.000 intents; els recomptes són mínims observats. Les set ofertes espacials s’han comprovat amb el constructor, però la seva classificació per famílies és provisional i pendent de revisió formal. «Problemes de context» N1 i N2 queden sense oferta individual per no arribar a 3 famílies. Els altres temes i nivells no inclosos queden fora fins que se’n revisi la cobertura.
