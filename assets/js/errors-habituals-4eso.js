/* Errors habituals dels llistats de teoria de 4t d’ESO. */
(() => {
  'use strict';
  const bySense = {
  "mesura": {
    "angles4t": [
      "Tractar 30′ com si fossin 0,30°: en realitat 30′ = 0,5°.",
      "Sumar minuts o segons sense reagrupar quan arriben a 60.",
      "Confondre complementari (90°) amb suplementari (180°).",
      "Acceptar una estimació visual incompatible amb el tipus d’angle.",
      "Triar un instrument que mesura una magnitud diferent de la que necessitem."
    ],
    "radians4t": [
      "Aplicar L = rθ amb θ en graus.",
      "Substituir π per 3,14 massa aviat i perdre la forma exacta.",
      "Confondre π/3 amb 30°: π/3 són 60°.",
      "Invertir els factors π/180 i 180/π."
    ],
    "pitagores4t": [
      "Fer a²+b² quan el que busquem és un catet i no la hipotenusa.",
      "Triar com a hipotenusa un costat que no és oposat a l’angle recte.",
      "Aplicar Pitàgores en un triangle que no és rectangle.",
      "Arrodonir una arrel a mig problema i acumular error."
    ],
    "semblancaRaons4t": [
      "Comparar costats que no són homòlegs.",
      "Pensar que una raó entre costats canvia quan només ampliem el triangle.",
      "Aplicar proporcionalitat si els angles no són els mateixos.",
      "Confondre raó de longituds k amb raó d’àrees k²."
    ],
    "trigRaons4t": [
      "Identificar l’adjacent mirant la posició del dibuix en lloc de l’angle de referència.",
      "Fer servir tangent quan una de les dades és la hipotenusa.",
      "Tenir la calculadora en RAD quan el problema dona graus.",
      "Confondre sin⁻¹ amb 1/sin: la funció inversa serveix per recuperar l’angle."
    ],
    "resolTriangles4t": [
      "Usar una raó trigonomètrica amb un angle que no correspon als costats etiquetats.",
      "Arrodonir la hipotenusa abans de calcular l’angle i acumular error.",
      "Oblidar que els dos angles aguts sumen 90°.",
      "Donar una hipotenusa menor que un catet sense detectar la incoherència."
    ],
    "mesuresIndirectes4t": [
      "Oblidar sumar l’altura dels ulls.",
      "Mesurar l’angle respecte de la vertical en lloc de l’horitzontal.",
      "Confondre distància horitzontal amb línia de visió.",
      "Arrodonir massa aviat en problemes de dues observacions."
    ],
    "precisioError4t": [
      "Comparar errors absoluts de magnituds molt diferents sense usar error relatiu.",
      "Expressar l’error relatiu amb unitats.",
      "Donar més decimals que els justificats per les dades.",
      "Confondre tolerància ±a amb un interval d’amplada a en lloc de 2a."
    ]
  },
  "numeric": {
    "reals4t": [
      "Tota arrel és irracional.",
      "Un enter no és racional.",
      "Tot decimal infinit és irracional.",
      "Un nombre només pertany a un conjunt."
    ],
    "irracionals4t": [
      "Confondre exacte i aproximat.",
      "Fer √n ≈ n/2.",
      "Comparar negatius com si fossin positius.",
      "Marcar la resposta al gràfic de l’enunciat."
    ],
    "intervals4t": [
      "Posar claudàtor a l’infinit.",
      "Confondre < amb ≤.",
      "Invertir el sentit de la semirecta.",
      "Oblidar revisar els extrems."
    ],
    "errors4t": [
      "Oblidar el valor absolut.",
      "Dividir pel valor aproximat.",
      "Confondre 0,025 amb 0,025%.",
      "Arrodonir en cada pas."
    ],
    "operacions4t": [
      "Substituir sempre un radical per decimal.",
      "Arrodonir massa aviat.",
      "Tractar un patró percentual com una suma constant.",
      "Acceptar qualsevol resultat de calculadora."
    ],
    "comptatge4t": [
      "Sumar quan cal multiplicar.",
      "Multiplicar quan els casos són alternatius.",
      "Mantenir el mateix nombre d’opcions sense repetició.",
      "Ignorar restriccions."
    ],
    "pascal4t": [
      "Sumar els nombres equivocats.",
      "Comptar AB i BA dues vegades.",
      "Pensar que sempre cal usar fórmules.",
      "Canviar la numeració de files a mig exercici."
    ],
    "financera4t": [
      "Sumar percentatges successius.",
      "Aplicar el percentatge sobre la base equivocada.",
      "Confondre interès amb capital final.",
      "Desfer un augment restant el mateix percentatge."
    ]
  },
  "algebraic": {
    "patrons4t": [
      "Usar el primer terme com si fos el coeficient de n.",
      "Confondre la quota fixa amb la variació per unitat.",
      "Aplicar malament la distributiva i multiplicar només un terme del parèntesi.",
      "Acceptar una fórmula perquè funciona en un únic cas sense comprovar-ne la regla general."
    ],
    "equacions2g4t": [
      "Oblidar el ± en una equació del tipus x²=k.",
      "Substituir b sense respectar el seu signe a −b o b².",
      "Dividir només una part del numerador entre 2a.",
      "Acceptar totes les arrels sense interpretar el context."
    ],
    "sistemes4t": [
      "Fer una operació només en un membre de l’equació.",
      "Canviar signes de manera inconsistent quan es resten equacions.",
      "Trobar x i oblidar calcular y.",
      "Confondre rectes paral·leles amb rectes coincidents."
    ],
    "inequacions4t": [
      "No invertir la desigualtat en dividir per un nombre negatiu.",
      "Usar claudàtor amb infinit.",
      "Pintar el semiplà sense provar cap punt.",
      "Oblidar restriccions del context, com quantitats no negatives."
    ],
    "funcionsRep4t": [
      "Confondre imatge amb preimatge.",
      "Pensar que dues x diferents no poden tenir la mateixa y.",
      "Llegir un gràfic sense comprovar l’escala.",
      "Ignorar que el context pot restringir el domini."
    ],
    "linealsQuad4t": [
      "Intercanviar Δy i Δx en el pendent.",
      "Confondre b amb el tall amb l’eix X.",
      "Llegir el vèrtex de y=a(x−h)²+k com (−h,k).",
      "Pensar que qualsevol funció que passa per l’origen és quadràtica o afí sense mirar el patró de variació."
    ],
    "inversaExp4t": [
      "Confondre producte constant amb diferència constant.",
      "Escriure un augment del 8% com a factor 0,08 en lloc d’1,08.",
      "Interpretar a com el factor de creixement en y=a·bˣ.",
      "Extrapolar indefinidament sense valorar si el context ho permet."
    ],
    "analisiFunc4t": [
      "Confondre el valor x on hi ha un màxim amb el valor màxim f(x).",
      "Descriure creixement mirant només dos punts.",
      "Unir punts d’una variable discreta com si tots els valors intermedis fossin possibles.",
      "Fer una extrapolació llunyana i presentar-la com una certesa."
    ]
  },
  "estocastic": {
    "dadesVariables4t": [
      "Confondre la població amb la mostra.",
      "Dir que una variable és discreta només perquè en la taula apareixen decimals o enters; cal pensar en la naturalesa de la variable.",
      "Interpretar (x,y) com dues persones diferents en lloc de dues dades del mateix individu.",
      "Classificar una categoria codificada amb números com si fos quantitativa: un codi 1, 2, 3 pot continuar sent qualitatiu."
    ],
    "taulesRepresentacions4t": [
      "Usar sempre el total general com a denominador.",
      "Sumar una fila quan la pregunta demana una columna.",
      "Usar un núvol de punts per variables purament categòriques.",
      "Acceptar un gràfic sense revisar si l’eix comença a zero o si l’escala és regular."
    ],
    "comparacioDistribucions4t": [
      "Comparar grups només amb la mitjana.",
      "Confondre rang amb màxim.",
      "Calcular RIQ com Q1 − Q3 en lloc de Q3 − Q1.",
      "Dir que “més dispers” significa “pitjor”: la dispersió descriu variabilitat, no qualitat."
    ],
    "estudisMostreig4t": [
      "Pensar que una mostra gran és automàticament representativa.",
      "Confondre aleatorietat amb “preguntar a qui trobo primer”.",
      "Fer una pregunta que suggereix la resposta.",
      "Interpretar correlació observada com a prova causal."
    ],
    "nuvolsRelacio4t": [
      "Dir “positiva” quan el núvol baixa d’esquerra a dreta.",
      "Confondre intensitat amb pendent: una recta molt inclinada no és necessàriament una associació més forta.",
      "Ignorar un valor atípic sense comentar-lo.",
      "Afirmar causalitat només perquè els punts segueixen una tendència clara."
    ],
    "regressioPrediccions4t": [
      "Interpretar la recta com si tots els punts haguessin de caure exactament sobre ella.",
      "Confondre pendent amb ordenada a l’origen.",
      "Extrapolar molt lluny sense advertir la incertesa.",
      "Dir que la recta de regressió demostra causalitat."
    ],
    "espaiMostralRecompte4t": [
      "Aplicar Laplace sense comprovar equiprobabilitat.",
      "Considerar (1,6) i (6,1) el mateix quan l’ordre representa resultats diferents.",
      "Oblidar casos en un recompte fet “a ull”.",
      "Sumar el nombre d’opcions de dues etapes quan cal multiplicar."
    ],
    "experimentsCompostos4t": [
      "Mantenir el denominador igual en una extracció sense reemplaçament.",
      "Sumar probabilitats al llarg d’un únic camí en lloc de multiplicar.",
      "Multiplicar camins alternatius en lloc de sumar-los.",
      "No usar el complement quan simplifica molt un “almenys un”."
    ],
    "contingenciaBatx4t": [
      "Confondre una freqüència conjunta amb una marginal.",
      "Dividir sempre pel total general.",
      "Comparar nombres absoluts quan els grups tenen mides molt diferents.",
      "Pensar que percentatge per fila i percentatge per columna han de coincidir."
    ],
    "correlacioBatx4t": [
      "Dir que r = −0,9 és una correlació “feble” perquè el número és negatiu.",
      "Interpretar r=0 com a absència absoluta de relació.",
      "No mirar el núvol de punts.",
      "Confondre correlació alta amb causalitat."
    ],
    "condicionadaBatx4t": [
      "Invertir P(A|B) i P(B|A).",
      "Mantenir el denominador original després de condicionar.",
      "Pensar que “independents” vol dir que no poden passar alhora.",
      "Aplicar P(A∩B)=P(A)P(B) sense haver justificat la independència."
    ]
  },
  "espacial": {
    "figures4t": [
      "Donar per fet que dues rectes són paral·leles perquè ho semblen.",
      "Aplicar Pitàgores sense saber que el triangle és rectangle, o la conversa sense usar el costat major.",
      "Confondre angle interior i exterior d’un polígon regular.",
      "Dir que el radi és perpendicular a qualsevol corda: la perpendicularitat automàtica és amb la tangent al punt de tangència."
    ],
    "vectors4t": [
      "Confondre direcció amb sentit. “Horitzontal” és direcció; “cap a la dreta” és sentit.",
      "Pensar que dos vectors només són iguals si comencen al mateix punt.",
      "Creure que el mòdul pot ser negatiu.",
      "Considerar AB i BA el mateix vector: són oposats."
    ],
    "components4t": [
      "Fer origen − extrem i obtenir el vector oposat.",
      "Intercanviar component x i component y.",
      "Calcular √(a²)+√(b²) en lloc de √(a²+b²).",
      "Perdre el signe d’una component abans d’elevar-la al quadrat.",
      "Confondre les components amb les coordenades de l’extrem."
    ],
    "operacionsVectors4t": [
      "Sumar el mòdul en lloc de les components.",
      "En una resta, canviar només un dels signes de v.",
      "Pensar que multiplicar per −2 només canvia el sentit: també duplica el mòdul.",
      "Dibuixar u+v com si tots dos vectors haguessin de mantenir el mateix origen sense usar el paral·lelogram."
    ],
    "coordenadesVectors4t": [
      "Aplicar la fórmula de distància sense restar coordenades.",
      "Fer el punt mitjà restant en lloc de sumant.",
      "Decidir alineació perquè els punts “semblen” estar en una recta.",
      "Trobar un quart vèrtex de paral·lelogram sense tenir en compte l’ordre dels vèrtexs."
    ],
    "homotecies4t": [
      "Multiplicar directament les coordenades de P per k quan el centre no és l’origen.",
      "Ignorar el signe de k.",
      "Multiplicar l’àrea per |k| en lloc de k².",
      "Confondre k=−1 amb una reducció: és una simetria central i conserva mides."
    ],
    "geometriaFuncions4t": [
      "Confondre f(x−h) amb un desplaçament cap a l’esquerra.",
      "Dir que tota paràbola té vèrtex a l’origen.",
      "Creure que y=k/x pot tallar els eixos.",
      "Confondre pendent negativa amb una recta “negativa”: el que indica és que decreix."
    ],
    "regions4t": [
      "Pensar que un zero és el tall amb l’eix Y.",
      "Oblidar que una paràbola tangent a l’eix X té un únic zero real doble.",
      "Incloure la frontera quan la desigualtat és estricta.",
      "Fer la unió de regions en un sistema en lloc de la intersecció."
    ],
    "rectesAmpA": [
      "Intentar escriure una recta vertical com y=mx+n.",
      "Calcular la pendent invertint Δx i Δy.",
      "Oblidar parèntesis a la forma punt-pendent quan x₀ o y₀ són negatius.",
      "Considerar diferents dues equacions generals que només difereixen per un factor comú."
    ],
    "elementsRectaAmpB": [
      "Pensar que un vector director és únic.",
      "Usar (A,B) com a vector director de Ax+By+C=0: és normal, no director.",
      "Confondre tall amb X i ordenada a l’origen.",
      "Aplicar m₁m₂=−1 a una recta vertical sense tractar-la a part."
    ],
    "posicioRectesAmpC": [
      "Dir “secants” i “perpendiculars” com si fossin categories incompatibles: perpendicular és un cas especial de secant.",
      "Concloure coincidents només perquè tenen la mateixa pendent.",
      "Usar m₁+m₂=0 com a criteri de perpendicularitat.",
      "No tractar correctament rectes verticals."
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
  window.MITopicMistakes4t=Object.freeze({mount,supports});
})();
