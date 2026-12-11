# Pilot de pràctica progressiva: Triangles de 1r ESO

Base: `78c41567c204d7d27292d3bf71b05b5229d96a97`. Les deu famílies coincideixen amb el registre validat a la PR #34 i amb el mapa actiu `assets/js/espacial-1eso-families.js`. Es manté N1/N2, sense afegir un N3. Els exàmens i generadors anteriors no canvien.

| Nivell | Família | Tres casos acreditables | Teoria |
|---|---|---|---|
| N1 | Classificar per costats | Tres costats iguals; dues marques iguals al dibuix; tres longituds diferents | #classificacio |
| N1 | Classificar per angles | Tres mesures agudes; marca d’angle recte; existència d’un angle obtús | #classificacio |
| N1 | Angle que falta | Dues mesures conegudes; angle recte implícit al dibuix; detectar una suma impossible | #angles |
| N1 | Mediatriu | Definició, marques en un costat i punts equidistants | #rectes |
| N1 | Bisectriu | Definició, arcs iguals al dibuix i reconstrucció de l’angle complet | #rectes |
| N1 | Mediana | Definició, contrast amb l’altura i càlcul de tota la base | #rectes |
| N1 | Altura | Definició, peu sobre la prolongació i catet com a altura | #rectes |
| N1 | Centres | Circumcentre, incentre i distinció entre baricentre i ortocentre | #centres |
| N2 | Desigualtat triangular | Cas límit d’igualtat, longitud entera mínima i selecció dins un interval estricte | #desigualtat |
| N2 | Angles d’un isòsceles | Repartir els angles de la base, recuperar l’angle del vèrtex i resoldre a partir d’una diferència | #isosceles |

24 casos de N1 abans d’obrir els 6 de N2. Els errors deixen un cas pendent sense restar encerts. El motor existent alterna famílies, desa la represa per tema i funciona en els quatre modes. Els valors aleatoris no compten com a casos addicionals. La teoria rep precisions als apartats existents, sense canviar-ne els ancoratges.

Proves: `scripts/comprova-domini-triangles-1eso.cjs` i regressió de Polígons, Angles i Elements.
