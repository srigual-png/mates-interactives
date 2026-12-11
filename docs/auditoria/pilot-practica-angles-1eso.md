# Pilot de pràctica progressiva: Angles de 1r ESO

Base: `c77ae0f320a666e698eb73b15a5fd846402e89fd`. Canvi de pràctica; conserva els generadors originals per a les dues rutes d’examen i els problemes oberts. Les sis famílies provenen de l’inventari validat a la PR #33 i del mapa actiu `assets/js/espacial-1eso-families.js`; no es reclassifica el catàleg ni s’afegeix N3.

| Nivell | Família | Tres casos acreditables | Teoria |
|---|---|---|---|
| N1 | Classificar l’amplitud | Comparar una mesura amb 90°; llegir la marca d’angle recte; interpretar mitja volta | #tipus |
| N1 | Calcular l’angle que falta | Complement a 90°; adjacents sobre una recta; completar una volta | #sumes |
| N1 | Oposats pel vèrtex | Igualtat directa; identificar la parella en un diagrama; descartar la suma de 180° | #oposats |
| N2 | Completar una volta amb diversos angles | Restar tres mesures; repartir el que falta en dues parts iguals; incorporar dos angles rectes com a dades implícites | #sumes |
| N2 | Paral·leles amb transversal | Alterns interns, corresponents i conjugats interns | #paralleles |
| N2 | Angle interior d’un polígon regular | Calcular l’interior; deduir quants costats té a partir de l’interior; distingir càlculs central/interior | #regulars |

Nou encerts diferents completen N1 i obren N2; 18 completen el tema. El motor alterna famílies i deixa els casos fallats pendents, sense restar encerts. El canvi de nombres no crea un cas nou. Els modes amb pistes, sense pistes, amb opcions i de resposta oberta comparteixen el mateix progrés desat, separat d’Elements geomètrics. La teoria existent només rep dues notes curtes pels casos de repartiment i d’inversió.

Proves: `scripts/comprova-domini-angles-1eso.cjs` i regressió `scripts/comprova-domini-elements-1eso.cjs`.
