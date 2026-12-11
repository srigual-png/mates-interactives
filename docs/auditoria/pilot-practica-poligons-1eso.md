# Pilot de pràctica progressiva: Polígons de 1r ESO

Base: `05013ad820bb06f91a29376b006aba13325b37e6`. Les nou famílies coincideixen amb el registre validat a la PR #33 i amb el mapa actiu `assets/js/espacial-1eso-families.js`. Es manté N1/N2, sense afegir un N3 artificial. Exàmens i generadors anteriors no canvien.

| Nivell | Família | Tres casos acreditables | Teoria |
|---|---|---|---|
| N1 | Nom i costats | Nom a partir del recompte; nombre de costats a partir del nom; comptar el contorn d’un dibuix | #noms |
| N1 | Elements | Identificar una diagonal, un costat i un vèrtex | #definicio |
| N1 | Regularitat | Costats iguals no suficients; angles iguals no suficients; totes dues condicions | #regularitat |
| N1 | Convexitat | Diagonal exterior; contorn sense entrant; angle interior superior a 180° | #regularitat |
| N1 | Diagonals des d’un vèrtex | Càlcul directe, lectura visual i recuperació del nombre de costats | #diagonals |
| N1 | Triangulació | Fórmula, recompte de regions dibuixades i càlcul invers | #diagonals |
| N2 | Suma d’angles interiors | Suma directa, recuperació del nombre de costats i càlcul de l’angle que falta en un polígon irregular | #angles |
| N2 | Angle interior regular | Repartir la suma, comparar dos polígons i calcular l’interior a partir del gir exterior | #angles |
| N2 | Angle central | Dos vèrtexs consecutius, recuperar els costats i girar diversos sectors | #construccio |

18 casos de N1 abans d’obrir els 9 de N2. Els errors deixen el cas pendent sense restar encerts. El motor existent alterna famílies, desa la represa per tema i funciona en els quatre modes. Els valors aleatoris no compten com a casos addicionals. Només s’afegeixen precisions curtes als apartats de teoria existents.

Proves: `node scripts/comprova-domini-poligons-1eso.cjs` i regressió d’Angles i Elements.
