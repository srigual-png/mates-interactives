# Consolidació de propostes de dificultat — 2n ESO · Sentit de la mesura

**Data:** 17/11/2026. **Estat:** revisió pedagògica documental completada per als 128 tipus. Les famílies i les propostes generals continuen provisionals; els nivells interns de `superficies:8` i `superficies:14` s’han validat i aplicat al mapa.

## Cobertura dels sis lots

| Lot | Tipus o variants amb proposta |
|---|---:|
| Primera matriu de variants mixtes | 20 |
| Unitats i primeres Escales | 20 |
| Escales i primers Pitàgores | 20 |
| Pitàgores i primers Perímetres | 20 |
| Perímetres i Superfícies | 20 |
| Estimació i Problemes | 31 |
| **Total de fitxes** | **131** |

Aquests **131 registres** es corresponen amb els **128 tipus reals** perquè tres tipus de generador estan desdoblats en variants de dificultat. Per això, no és correcte dir que hi ha 131 tipus ni 131 famílies matemàtiques.

| Classificació candidata dels registres | Nombre |
|---|---:|
| N1 | **31** |
| N2 | **83** |
| N1/N2 encara pendent | **17** |
| N3 decidit en aquesta fase | **0** |
| **Total** | **131** |

El recompte **no s'ha d'utilitzar com a distribució definitiva** de la pràctica. És una mostra de les orientacions obtingudes llegint enunciats, ajudes i solucions; no demostra que no hi hagi famílies o variants N3 legítimes. L'objectiu de 5–5–3 és orientatiu i ha de cedir davant l'adequació curricular de 2n ESO.

## Evidència de qualitat

- Les bateries anteriors sumen **6.200 comprovacions independents** dels resultats de **128/128 tipus**, amb oracles aritmètics o contextuals. Són mostres, no demostració exhaustiva.
- Les **72 agrupacions provisionals** de famílies comptabilitzen **129 assignacions** de tipus/variant i encara requereixen deduplicació docent. No es poden identificar automàticament amb les 131 fitxes de nivell.
- Els sis lots de nivell han verificat amb GitHub Actions que cada fitxa remet a una branca real de generador. **CI de l'últim lot:** [#44082019971](https://github.com/srigual-png/mates-interactives/actions/runs/44082019971) — success.
- La qualitat dels distractors, la plausibilitat contextual, les convencions d'arrodoniment i la diferenciació real de famílies queden com a portes pendents.

## Decisions pendents

1. **No aplicar `estimacio:12`** fins que s'aprovi explícitament la proposta d'explicitar l'arrodoniment dels empats cap amunt per a valors positius.
2. Revisar `estimacio:14` per evitar atribuir errors d'unitat amb dades sense unitats explícites.
3. Resoldre les variants de dificultat mixta de `unitats:6`, `pitagores:15` i `superficies:17`.
4. Contrastar les famílies candidates segons **decisió matemàtica real**, no segons context, figura o nombre de passos.
5. Preparar una classificació N1/N2/N3 per **família o variant validada**, sense forçar cap quota ni continguts fora de curs.

**Cap nivell oficial ni família canviats; el mapa intern sí que s’ha actualitzat per `superficies:8/14`. Cap generador no s’ha modificat en aquesta fase. PR #49 oberta en Draft, sense publicar.**


## Reconciliació de propostes · 21/11/2026

S'han revisat sis registres abans oberts o discutits: `perimetres:18`→N1, `superficies:7`→N1, `superficies:8`→N2, `superficies:14`→N1, `superficies:18`→N1 i `superficies:20`→N2. La distribució candidata passa a 31 N1, 83 N2 i 17 N1/N2 (131 registres), sense canviar els recomptes candidats. Les discrepàncies de `superficies:8` (proposta N2) i `superficies:14` (proposta N1) s’han resolt i aplicat a `REVIEWED_LEVELS` el 21/11/2026; la resta de les sis propostes continua pendent de revisió. Cap nivell oficial ni família no s’ha aprovat. `problemes:4` té una proposta pròpia N1/N2 pendent; la semblança procedimental amb `superficies:14` no n’implica la mateixa classificació.

## Decisions docents de la passada actual · 03/12/2026

L’usuari ha acceptat les 21 recomanacions de diferenciació preparades amb exemples: **8 registres** passen a variants o prerequisits d’un nucli existent, **12** es mantenen com a candidates d’objectiu diferenciat i `problemes:1` queda com a extensió composta d’àrea amb compra i arrodoniment comercial. La traçabilitat membre per membre consta a `MI_2ESO_mesura_reconciliacio_21_decisions_2026-12-03.json`.

Aquesta acceptació fixa els criteris per a la reconciliació, però **no** aprova oficialment les famílies ni els nivells globals. La PR funcional del catàleg individual de Mesura (#83) ja era fusionada a `main` com a `bfaa0842888c90a8a966d22e4fce89d971de023f`; la PR #49 també és fusionada. La branca actual conté únicament documentació provisional per revisar.

### Resultat reconciliat provisional

- **131 assignacions** de generador/variant, que cobreixen **128 tipus subjacents**. Les tres variants explícites són `unitats:6`, `pitagores:15` i `superficies:17`.
- **45 identificadors candidats globals** després d’aplicar els acords docents i les fusions conservadores acceptades anteriorment. És un recompte de candidats per revisar, no un total oficial de famílies validades.
- Nivells candidats calculats: **14 N1, 31 N2 i 0 N3**. L’absència de N3 és una observació provisional; no s’han inventat procediments per completar quotes.
- En comparar el nivell candidat de família amb el màxim dels nivells efectius actuals dels membres, **36** coincideixen i **9** impliquen una reclassificació candidata. El fitxer JSON preserva el nivell vigent de cada membre per separat; aquests nou casos necessiten una revisió docent explícita.
- S’han inclòs **90 exemples resolts**, dos per família candidata, generats de manera determinista a partir dels generadors reals i les seves solucions/passos. Són mostres, no una comprovació exhaustiva de rangs ni una captura visual de navegador.

### Paquet per a la revisió

- Proposta estructurada: `docs/auditoria/propostes/MI_2ESO_mesura_2026-12-03.json`.
- Matriu completa per revisar assignació, procediment i nivell: `MI_2ESO_mesura_matriu_families_candidates_reconciliada_2026-12-03.csv`.
- Decisions docents aplicades membre per membre: `MI_2ESO_mesura_reconciliacio_21_decisions_2026-12-03.json`.
- Overlay amb els 21 acords: `MI_2ESO_mesura_matriu_overlay_docent_21_decisions_2026-12-03.csv`.

El comprovador estructural obligatori de propostes ha donat: `OK … 45 provisional families, 131 generator types; human review pending`. Comprova cobertura i estructura, **no** correcció matemàtica o adequació pedagògica.

### Què cal revisar abans d’autoritzar la fusió

1. A la matriu, comprovar si els 128 tipus/variants estan assignats a la família candidata adequada; parar atenció a fusions entre temes i a les variants que comparteixen un tipus de generador.
2. A la proposta JSON, revisar les **45 definicions**, sobretot els procediments combinats i la distinció respecte de famílies semblants.
3. Revisar els **9 canvis candidats de nivell** i valorar si 14 N1 / 31 N2 / 0 N3 reflecteix la demanda matemàtica de 2n ESO.
4. Revisar si els dos exemples de cada família són prou clars, correctes i representatius del procediment agrupat.

La cobertura comparativa de famílies és parcial; cap revisió visual de les 45 famílies al navegador s’ha considerat completa. Cal corregir qualsevol agrupació o nivell que no comparteixis abans de fer una PR funcional o tocar el registre oficial. No s’ha modificat `families-validades.json`, cap generador ni la classificació efectiva; no s’ha fusionat, publicat ni desplegat aquesta proposta.
