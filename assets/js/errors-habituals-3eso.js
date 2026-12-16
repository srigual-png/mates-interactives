/* Errors habituals dels llistats de teoria de 3r d’ESO. */
(() => {
  'use strict';
  const bySense = {
  "estocastic": {
    "dades3r": [
      "Confondre població amb mostra: la població és el conjunt que volem estudiar; la mostra és la part que observem.",
      "Classificar com a contínua una variable només perquè porta decimals. El criteri és si prové d’una mesura i pot prendre valors dins d’un interval.",
      "Pensar que una mostra enorme elimina qualsevol biaix. Si està mal seleccionada, repetir el mateix biaix moltes vegades no el corregeix.",
      "Generalitzar a una població més àmplia que la que el mostreig permet representar."
    ],
    "taules3r": [
      "Confondre freqüència absoluta amb relativa. Una és un recompte; l’altra és una proporció.",
      "Posar una dada que coincideix amb el límit dret dins de l’interval anterior quan s’utilitza [a,b).",
      "Calcular la marca de classe fent b−a; això és l’amplitud. La marca és el punt mig.",
      "Interpretar una acumulada com si fos la freqüència d’una sola fila."
    ],
    "grafics3r": [
      "Utilitzar un histograma per a categories com “cotxe, bus, a peu”.",
      "Deixar espais entre rectangles d’un histograma amb intervals contigus com si fossin categories independents.",
      "Llegir l’alçada d’una barra sense comprovar l’escala de l’eix.",
      "Concloure que una diferència és gran només perquè visualment ocupa molta altura."
    ],
    "centralitzacio3r": [
      "Calcular una mitjana de categories codificant “vermell=1, blau=2...” sense significat numèric real.",
      "Oblidar les freqüències i dividir Σxᵢ entre el nombre de files de la taula.",
      "No ordenar les dades abans de trobar la mediana.",
      "Dir que la mitjana agrupada és exacta: utilitza marques de classe i, per tant, és una aproximació."
    ],
    "quartils3r": [
      "Interpretar Q₁ com el 25 % del valor màxim. Q₁ és el valor que delimita el primer quart de les dades ordenades.",
      "Confondre RIQ amb rang total: RIQ=Q₃−Q₁; rang=màxim−mínim.",
      "Pensar que la caixa conté totes les dades. Conté el 50 % central.",
      "Comparar només la longitud total dels bigotis i ignorar mediana i caixa."
    ],
    "dispersio3r": [
      "Fer la mitjana de les desviacions xᵢ−x̄ i esperar una mesura de dispersió: la suma és 0.",
      "Oblidar el quadrat en la variància.",
      "Confondre variància i desviació típica: la desviació típica és l’arrel de la variància.",
      "Dir que la desviació típica té unitats al quadrat. Les unitats al quadrat corresponen a la variància.",
      "Dividir per nombre de valors diferents en una taula, en lloc de dividir pel total N.",
      "Comparar només σ quan les mitjanes són molt diferents: en aquest cas pot ser més informatiu comparar el coeficient de variació.",
      "Oblidar multiplicar per 100 en expressar el CV com a percentatge."
    ],
    "investigacio3r": [
      "Confondre “moltes respostes” amb “mostra representativa”.",
      "Eliminar un valor només perquè és sorprenent sense comprovar si és un error real.",
      "Comparar percentatges sense conèixer els totals.",
      "Convertir una associació observada en una afirmació causal.",
      "Generalitzar més enllà de la població que el mostreig pot representar."
    ],
    "probabilitat3r": [
      "Aplicar Laplace quan els resultats elementals no són equiprobables.",
      "En “almenys una”, calcular només un dels camins favorables i oblidar els altres; sovint el contrari és més fàcil.",
      "Sense reposició, mantenir el mateix denominador a la segona extracció.",
      "Sumar probabilitats al llarg d’un camí en lloc de multiplicar-les.",
      "Multiplicar camins alternatius en lloc de sumar-los.",
      "Confondre “esperat” amb “segur”: una freqüència esperada és una predicció mitjana, no un resultat obligatori.",
      "En recompte de codis, sumar opcions successives en lloc d’aplicar el principi multiplicatiu."
    ]
  },
  "espacial": {
    "translacions": [
      "Restar el vector quan l’enunciat demana aplicar-lo.",
      "Confondre l’ordre de les components: primer x, després y.",
      "Canviar signes com si fos una simetria.",
      "Pensar que punts diferents poden desplaçar-se amb vectors diferents dins de la mateixa translació."
    ],
    "girs": [
      "Intercanviar bé x i y però oblidar el canvi de signe.",
      "Confondre 270° antihorari amb 90° antihorari: 270° antihorari equival a 90° horari.",
      "Canviar simplement els signes quan el centre del gir no és l’origen.",
      "Interpretar una recta entre P i P′ com el recorregut del punt: el recorregut real és un arc."
    ],
    "simetriaAxial": [
      "Dibuixar l’eix i llegir-hi la resposta sense calcular la mateixa distància a cada costat.",
      "Canviar el signe de la coordenada equivocada.",
      "Aplicar la regla de l’eix Y quan l’eix és x=k amb k≠0.",
      "Oblidar que una simetria axial inverteix l’orientació de la figura."
    ],
    "simetriaCentral": [
      "Canviar només un signe en una simetria central a l’origen.",
      "Confondre el centre amb el punt final.",
      "Fer totes les transformacions a partir del punt original en lloc d’encadenar-les.",
      "Ignorar l’ordre escrit a l’enunciat."
    ],
    "mosaics": [
      "Pensar que qualsevol polígon regular pot tesel·lar el pla.",
      "Confondre angle interior amb angle exterior.",
      "Acceptar una suma de 350° o 370°: qualsevol diferència crea buit o solapament.",
      "Mirar només un dibuix aproximat sense justificar amb angles."
    ],
    "transformacionsCoord": [
      "Memoritzar regles sense comprovar-les amb un punt senzill.",
      "Confondre una preimatge amb una segona aplicació del moviment.",
      "Suposar que multiplicar coordenades per 2 és una isometria: és una homotècia.",
      "Oblidar que una translació suma constants però no intercanvia coordenades."
    ],
    "geoAlgebra": [
      "Escriure (x+a)²=x²+a² i oblidar el terme 2ax.",
      "Confondre àrea amb perímetre.",
      "Factoritzar sense comprovar que en tornar a desenvolupar recuperem l’expressió original.",
      "Tractar x² i x com si fossin termes semblants."
    ],
    "visualitzacio": [
      "Dir que dues rectes paral·leles tenen una solució perquè “gairebé” es tallen.",
      "Confondre l’eix de simetria d’una paràbola vertical amb l’eix X.",
      "Aplicar una fórmula de successió sense identificar què representa n.",
      "Llegir una gràfica sense tenir en compte l’escala dels eixos."
    ]
  },
  "mesura": {
    "volum": [
      "Fer salts de ×10 en unitats cúbiques en lloc de ×1000.",
      "Confondre 1 m³ amb 1 L: en realitat 1 m³ = 1000 L.",
      "Multiplicar dimensions expressades en unitats diferents.",
      "Donar una resposta en m² quan s’està calculant volum."
    ],
    "precisio": [
      "Confondre resolució amb el valor mesurat.",
      "Escriure més decimals dels que l’instrument pot justificar.",
      "Escollir una unitat correcta matemàticament però poc útil per al context.",
      "Pensar que una mesura és exacta només perquè la pantalla mostra molts decimals."
    ],
    "arees": [
      "Sumar àrees quan una part és un buit que cal restar.",
      "Utilitzar perímetres en lloc d’àrees.",
      "Oblidar dividir per 2 en triangles o trapezis.",
      "Fer conversions lineals en unitats quadrades."
    ],
    "semblanca": [
      "Aplicar k a una àrea o un volum sense elevar-lo.",
      "Invertir k a mig problema.",
      "Comparar costats que no són homòlegs.",
      "Confondre una reducció amb una ampliació."
    ],
    "tales": [
      "Barrejar costats que no són homòlegs.",
      "Canviar l’ordre petit/gran entre fraccions.",
      "Aplicar Tales sense comprovar la semblança dels triangles.",
      "Oblidar convertir cm i m abans de plantejar la proporció."
    ],
    "pitagores": [
      "No identificar correctament la hipotenusa.",
      "Fer a+b=c en lloc de treballar amb quadrats.",
      "Restar quadrats quan busques la hipotenusa.",
      "Oblidar l’arrel quadrada al final."
    ],
    "piramides": [
      "Oblidar dividir el volum entre 3.",
      "Fer servir la generatriu en lloc de l’altura al volum.",
      "Calcular l’àrea lateral i oblidar la base quan es demana l’àrea total.",
      "No trobar abans l’apotema o la generatriu quan no venen donades."
    ],
    "errorMesura": [
      "Confondre error absolut i relatiu.",
      "Expressar l’error relatiu amb unitats.",
      "Comparar precisió només amb l’error absolut.",
      "Arrodonir massa aviat en un problema de diversos passos."
    ]
  },
  "algebraic": {
    "patrons": [
      "Confondre el primer terme amb la diferència o amb la raó.",
      "Escriure aₙ=dn+a₁ sense comprovar el desplaçament de la posició.",
      "Aplicar la fórmula geomètrica a una successió que només “sembla” multiplicativa.",
      "Calcular molts termes quan una fórmula permet anar directament a la posició demanada."
    ],
    "expressions": [
      "Reduir termes que no són semblants, com x² i x.",
      "Oblidar canviar tots els signes en restar un polinomi entre parèntesis.",
      "Substituir un nombre negatiu sense parèntesis quan hi ha potències.",
      "Confondre el grau amb el nombre de termes."
    ],
    "identitats": [
      "Escriure (a+b)²=a²+b² i oblidar el doble producte.",
      "Posar b² negatiu a (a−b)²; el quadrat de b és positiu.",
      "Afegir termes centrals a (a+b)(a−b), quan es cancel·len.",
      "No elevar també el coeficient: (3x)²=9x², no 3x²."
    ],
    "factoritzacio": [
      "Intentar una identitat notable abans de mirar si hi ha factor comú.",
      "Confondre suma de quadrats amb diferència de quadrats.",
      "Treure un factor comú però dividir malament algun terme.",
      "No comprovar la factorització desenvolupant el producte."
    ],
    "equacions2": [
      "Oblidar una de les dues solucions en x² = k quan k és positiu.",
      "Identificar malament b quan el terme és −5x.",
      "Oblidar el denominador complet 2a en la fórmula general.",
      "Acceptar una arrel negativa en un problema de longitud sense interpretar-la."
    ],
    "sistemes": [
      "Canviar un terme de membre sense mantenir l’equivalència.",
      "Fer reducció sense multiplicar tota l’equació pel mateix nombre.",
      "Trobar x i oblidar calcular y.",
      "No comprovar la parella a les dues equacions."
    ],
    "funcions": [
      "Pensar que qualsevol conjunt de punts és una funció.",
      "Intercanviar variable dependent i independent.",
      "Llegir f(3) com “f per 3” en lloc d’“imatge de 3”.",
      "Ignorar les restriccions del context quan es parla de domini."
    ],
    "funcions8": [
      "Confondre funció lineal y=mx amb funció afí y=mx+n.",
      "Calcular el pendent invertint només una de les diferències.",
      "Pensar que n és on la recta talla l’eix x; és el tall amb l’eix y.",
      "Reconèixer proporcionalitat inversa perquè “quan una puja l’altra baixa” sense comprovar x·y constant."
    ],
    "quadratica": [
      "Confondre el signe de a amb el signe del valor del vèrtex.",
      "Pensar que el vèrtex sempre és un mínim.",
      "Dir que c és un zero de la funció; c és el tall amb l’eix y.",
      "Oblidar que els zeros són exactament les arrels de l’equació f(x)=0."
    ]
  },
  "numeric": {
    "racionals3r": [
      "Sumar numerador amb numerador i denominador amb denominador.",
      "Oblidar la inversa en una divisió.",
      "Ignorar la jerarquia.",
      "No validar el signe."
    ],
    "generatriu3r": [
      "Confondre periòdic pur i mixt.",
      "Multiplicar per una potència de 10 insuficient.",
      "Restar malament les igualtats.",
      "No simplificar la fracció final."
    ],
    "reals3r": [
      "Pensar que √n sempre és irracional.",
      "Confondre parèntesis i claudàtors.",
      "Posar claudàtor amb infinit.",
      "Classificar només en el conjunt més gran."
    ],
    "aproximacions3r": [
      "Confondre truncament amb arrodoniment.",
      "Intercanviar defecte i excés.",
      "Oblidar la unitat de precisió.",
      "Fer error exacte − aproximat sense valor absolut."
    ],
    "potencies3r": [
      "Pensar que a⁰ = 0.",
      "Fer a⁻³ = −a³.",
      "Sumar exponents en una suma.",
      "Oblidar els parèntesis del signe."
    ],
    "notacio3r": [
      "Acceptar un coeficient com 23,4.",
      "Canviar malament el signe de l’exponent.",
      "Sumar exponents en una suma.",
      "No normalitzar al final."
    ],
    "proporcionalitat3r": [
      "Fer sempre una regla de tres.",
      "Confondre directa i inversa.",
      "Aplicar inversa quan només una magnitud disminueix.",
      "No validar."
    ],
    "recomptes3r": [
      "Comptar una parella dues vegades.",
      "Mantenir el mateix nombre d’opcions sense repetició.",
      "Multiplicar quan les alternatives són excloents.",
      "Ignorar una restricció."
    ]
  }
};
  function getTopics(sense) { return Object.hasOwn(bySense,sense) ? bySense[sense] : null; }
  function supports(sense,topic) {
    const topics=getTopics(sense);
    return !!topics&&Object.hasOwn(topics,topic);
  }
  function mount(slot,sense,topic) {
    if(!slot)return;
    const previous=slot.previousElementSibling;
    if(previous?.id==='errors-habituals')previous.remove();
    if(!supports(sense,topic))return;
    const card=document.createElement('section');
    card.id='errors-habituals';
    card.className='mi-topic-mistakes';
    card.setAttribute('aria-labelledby','mi-topic-mistakes-title');
    const heading=document.createElement('h2');
    heading.id='mi-topic-mistakes-title';
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.textContent='⚠️';
    heading.append(icon,' Errors habituals del bloc');
    const list=document.createElement('ul');
    for(const text of bySense[sense][topic]){
      const item=document.createElement('li');
      item.textContent=text;
      list.append(item);
    }
    card.append(heading,list);
    slot.before(card);
  }
  window.MITopicMistakes3r=Object.freeze({mount,supports});
})();
