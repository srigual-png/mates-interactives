# Pràctica progressiva: els tres temes restants d’Espacial de 1r

Base: `cf941e09bf7c31356d59b366ddfcb5c24813a10b`. Es reutilitza el motor publicat i es conserva la classificació de famílies activa a `assets/js/espacial-1eso-families.js`. Tres casos acreditables per família: els canvis de nombres no creen casos. No s’afegeix cap N3 artificial ni es canvien els generadors i filtres dels exàmens.

| Tema | Famílies N1 | Famílies N2 | Casos N1 → N2 |
|---|---|---|---|
| Quadrilàters | Classificació, suma d’angles, elements | Propietats de diagonals, angle que falta | 9 → 6 |
| Circumferència i cercle | Elements, radi i diàmetre, raó longitud/diàmetre | Longitud directa i inversa | 9 → 6 |
| Visualització i modelització | Model rectangular, quadrat d’un nombre, arrel exacta, producte de fraccions | Distributiva, capes de senars, composició d’àrees | 12 → 9 |

Cada tema desa el progrés per separat. Els errors deixen un cas pendent; el motor alterna famílies fins que no hi hagi alternativa del nivell. N2 s’obre només després de superar tots els casos N1. El resum i el comptador intern de crèdits no afegeixen text durant la pràctica. Els quatre modes (amb pistes o sense; amb opcions o resposta oberta) utilitzen el mateix progrés desat.

Les respostes incorrectes porten a l’apartat que explica el procediment, en particular a la propietat del punt mig de les diagonals en tots els paral·lelograms. L’arc, la corda i el sector es treballen com a elements geomètrics en 1r; els càlculs avançats d’arcs i sectors continuen a l’ampliació de 2n.

Proves: `scripts/comprova-domini-espacial-restants-1eso.cjs` i regressió dels quatre pilots publicats anteriorment. La còpia de prova és autònoma i no es publica; el canvi de producció és el pedaç del repositori.
