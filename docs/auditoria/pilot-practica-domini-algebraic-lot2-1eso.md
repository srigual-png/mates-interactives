# Pràctica per domini · Algebraic de 1r · Primera tanda

Reutilitza `MIPracticeMastery` i les famílies de la fase A ja validades. No reclassifica generadors dels exàmens ni modifica els seus bancs. La pràctica dels altres tres temes i les ampliacions queden com abans.

| Tema | N1: famílies / casos | N2: famílies / casos | Total de casos |
|---|---:|---:|---:|
| Equacions de primer grau | 2 / 6 | 2 / 6 | 12 |
| Simplificació d’expressions | 1 / 3 | 1 / 3 | 6 |
| Pensament computacional | 3 / 9 | 2 / 6 | 15 |
| **Total** | **6 / 18** | **5 / 15** | **33** |

Tres casos acreditables per família. Les variants numèriques d’un mateix cas no sumen crèdits addicionals. Cada cas únic queda pendent fins que s’encerta; el motor alterna casos i famílies quan hi ha alternativa. N2 només s’obre quan s’han encertat tots els casos de N1. No s’introdueix N3. El suport (amb/sense pistes) i el format (opcions/resposta oberta) no alteren els nivells ni el còmput. La barra és l’únic indicador de progrés dins l’exercici; el resum en mostra els detalls. El desament al navegador és independent per tema.

- Equacions: operacions inverses d’un pas; forma amb suma, resta o agrupació en dos passos; modelització en context numèric i geomètric. Repàs a `#inverses`, `#estrategia`, `#resoldre`, `#problemes`.
- Simplificació: coeficient implícit, signes i cancel·lació; agrupació separada de les x i les constants. Repàs a `#x`, `#signes` i `#mixta`. En resposta oberta, s’accepta un ordre equivalent, però cal que l’expressió ja estigui reduïda.
- Pensament computacional: ordre d’instruccions, valor intermedi i comparació; iteracions; pas que falta; selecció de branca i detecció del primer error. Repàs a `#algorisme`, `#iteracio`, `#instruccio`, `#condicio` i `#depuracio`.

Proves: `node scripts/comprova-domini-algebraic-lot2-1eso.cjs` (bancs, inventari de famílies, 200 generacions de cada cas, correctors, ancoratges i motor). Amb `--browser`, Playwright comprova els quatre formats, errors sense pèrdua de punts, desbloqueig, represa, vista estreta, teoria i exàmens. Es pot especificar Chromium amb `MI_BROWSER_EXECUTABLE` i el mòdul amb `MI_PLAYWRIGHT`.
