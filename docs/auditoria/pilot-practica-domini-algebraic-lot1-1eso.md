# Pràctica per domini · Algebraic de 1r · Segona tanda

Estén el motor de pràctica per domini als tres temes ordinaris que faltaven del Sentit Algebraic de 1r. Conserva els generadors i les ofertes d’examen i deixa les ampliacions opcionals com estaven. No es canvien les famílies validades ni es crea cap nivell artificial.

| Tema | Casos N1 | Casos N2 | Casos totals |
|---|---:|---:|---:|
| Traducció al llenguatge algebraic | 12 | 6 | 18 |
| Patrons numèrics i geomètrics | 9 | 6 | 15 |
| Expressions: termes i coeficients | 15 | 0 | 15 |
| **Total** | **36** | **12** | **48** |

Tres casos diferents per família. El motor alterna casos i famílies del nivell en curs. Un error no fa perdre encerts; el cas torna a quedar pendent. La progressió només obre N2 quan s’ha completat N1; Expressions finalitza en acabar N1. El progrés es desa per tema independentment del suport i el format de la resposta.

Validació: `node scripts/comprova-domini-algebraic-lot1-1eso.cjs` audita els 48 casos, els correctors, les famílies actives i els enllaços teòrics. L’opció `--browser` comprova els quatre modes, el progrés, la represa, el pas de nivell i els exàmens al navegador.
