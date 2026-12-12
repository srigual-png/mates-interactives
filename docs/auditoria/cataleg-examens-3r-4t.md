# Catàleg d’exàmens: 3r i 4t d’ESO

| Curs | Temes curriculars | Ofertes individuals | Agrupacions temàtiques | Ofertes combinades |
| --- | ---: | ---: | ---: | ---: |
| 3r ESO | 41 | 63 | 18 | 26 |
| 4t ESO | 46 | 65 | 15 | 19 |

Cada oferta té 12 preguntes autocorrectives. Una mateixa agrupació pot tenir més d’una oferta (per exemple, N1 i N2). Cada grup combina temes del mateix sentit i reparteix les preguntes equitativament: 6+6, 4+4+4 o 3+3+3+3. També es conserva el Mode Examen existent de 20 preguntes a cada sentit.

## Decisions sobre cobertura

- S’anuncia un nivell fix quan hi ha 12 enunciats únics i almenys tres tipus revisats dins el nivell, en tots els itineraris a què s’ofereix la prova. No es fan passar les variacions d’un únic tipus per un examen N3 variat.
- Una oferta mixta usa el repartiment disponible del banc d’examen. No afegeix nivells inexistents ni reutilitza els bancs de pràctica progressiva.
- Les agrupacions sense un nivell fix prou variat en tots els temes s’ofereixen com a mixtes. La varietat no es guanya rebaixant preguntes sense dir-ho.
- A 4t, les sis entrades curriculars exclusives de Matemàtiques B es reparteixen entre trigonometria i geometria analítica. No apareixen amb el filtre A. Les ampliacions opcionals queden fora del catàleg.
- El catàleg anterior queda intacte: 1r té 42 ofertes individuals i 26 combinades; 2n té 48 ofertes individuals en quatre sentits i l’accés al Mode Examen d’Espacial. Estocàstic de 2n ja té exàmens dins del sentit, però no hi consta com a oferta individual o combinada del catàleg.

## Comprovacions reproduïbles

Executar `node scripts/valida-enllacos-cataleg-examens.cjs` i
`node scripts/comprova-examen-cataleg.cjs` amb Playwright. El primer comprova els
enllaços existents i nous, els nivells, les preguntes i el filtre A/B. El segon
prova l’accés des de la pàgina de curs a mòbil i escriptori, el lliurament i la
nota, el retorn a la pràctica de Matemàtiques B i els enllaços anteriors del cercador.
