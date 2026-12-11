# Pràctica per domini · Estocàstic de 1r · Primera tanda

Reutilitza el motor de pràctica per domini i el mapa de famílies validades de la fase A, sense canviar les ofertes ni els bancs dels exàmens.

| Tema | Casos N1 | Casos N2 | Casos totals |
|---|---:|---:|---:|
| Taules de freqüències | 12 | 15 | 27 |
| Recollida i inferència | 15 | 15 | 30 |
| Diagrames de barres | 21 | 9 | 30 |
| **Total** | **48** | **39** | **87** |

Tres casos diferents per família. El motor alterna casos i famílies del nivell en curs. Un error no fa perdre encerts; el cas torna a quedar pendent. La progressió només obre N2 quan s’ha completat N1. El progrés es desa per tema independentment del suport i el format de la resposta. Els reptes de «Construeix gràfics» són opcionals i no s’han modificat.

Validació: `node scripts/comprova-domini-estocastic-lot1-1eso.cjs` comprova els 87 casos, els correctors, les famílies actives i els enllaços teòrics. Amb `--browser`, s’avaluen els quatre modes, el progrés, la represa, el pas de nivell i els exàmens.
