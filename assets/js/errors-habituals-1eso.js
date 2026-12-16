/* Errors habituals dels llistats de teoria de 1r d’ESO. */
(() => {
  'use strict';
  const bySense = {
  "estocastic": {
    "recollida": [
      "Confondre població amb mostra.",
      "Dir que tota variable numèrica és discreta.",
      "Fer una enquesta només a un grup que pot tenir una opinió particular i generalitzar-la.",
      "Formular preguntes que ja suggereixen la resposta.",
      "Acceptar dades impossibles o duplicades sense revisar-les.",
      "Afirmar que una mostra demostra exactament què pensa tota la població."
    ],
    "taules": [
      "Confondre freqüència absoluta amb relativa.",
      "Dividir per la freqüència en lloc de dividir pel total N.",
      "Pensar que les freqüències absolutes han de sumar 1.",
      "Pensar que les relatives han de sumar N.",
      "Llegir la categoria equivocada per no seguir la fila o columna.",
      "Oblidar restar del total quan pregunten quantes dades NO són d’una categoria."
    ],
    "barres": [
      "Llegir l’eix vertical com si fossin categories.",
      "Pensar que l’amplada de la barra representa la freqüència.",
      "No tenir en compte l’escala de l’eix Y.",
      "Dibuixar barres juntes com en un histograma.",
      "Comparar alçades sense llegir els valors de l’escala."
    ],
    "sectors": [
      "Confondre 100% amb 360° en una fórmula.",
      "Multiplicar la freqüència directament per 360 sense dividir pel total.",
      "Pensar que els sectors poden sumar més o menys de 360°.",
      "Confondre un percentatge amb una freqüència absoluta.",
      "No calcular primer el total N."
    ],
    "poligons": [
      "Confondre la coordenada X amb la freqüència.",
      "Pensar que el segment entre dos punts representa una categoria nova.",
      "Llegir la inclinació en lloc de l’alçada del punt.",
      "Oblidar l’escala de l’eix vertical.",
      "Confondre un polígon de freqüències amb un polígon geomètric."
    ],
    "mitjana": [
      "Dividir per un nombre diferent de n.",
      "Oblidar alguna dada en fer la suma.",
      "Confondre la mitjana amb la mediana.",
      "En una taula, sumar només els valors sense tenir en compte les freqüències.",
      "Pensar que la mitjana ha d’aparèixer necessàriament entre les dades."
    ],
    "mediana": [
      "Calcular la mediana sense ordenar les dades.",
      "En un nombre parell de dades, triar només un dels dos valors centrals.",
      "Confondre les posicions amb els valors.",
      "Fer la suma de totes les dades com si fos la mitjana.",
      "Pensar que mediana i mitjana sempre coincideixen."
    ],
    "moda": [
      "Triar el nombre més gran en lloc del més freqüent.",
      "Pensar que la moda només pot ser numèrica.",
      "Afirmar que sempre hi ha una única moda.",
      "Confondre moda amb mediana o mitjana.",
      "No tornar a comptar les freqüències després d’afegir dades."
    ],
    "probabilitat": [
      "Aplicar Laplace quan els resultats no són equiprobables.",
      "Posar els casos possibles al numerador.",
      "Oblidar algun resultat de l’espai mostral.",
      "Donar una probabilitat negativa o superior a 1.",
      "Confondre probabilitat teòrica amb freqüència experimental.",
      "Comparar només nombres de casos favorables si els totals són diferents."
    ]
  },
  "mesura": {
    "metric": [
      "Confondre si cal augmentar o disminuir el valor numèric quan canviem d’unitat.",
      "Aplicar ×10 o ÷10 a la cadena de massa t ↔ kg ↔ g ↔ mg, que en aquesta pràctica canvia de mil en mil.",
      "Oblidar algun pas entre la unitat inicial i la final.",
      "Donar un resultat sense la unitat demanada."
    ],
    "conversions": [
      "Sumar directament quantitats que estan expressades en unitats diferents.",
      "Fer una conversió d’àrea com si fos una conversió de longitud i oblidar que el factor queda al quadrat.",
      "Pensar que dues mesures no es poden comparar només perquè les unitats escrites són diferents.",
      "Fer la conversió correctament però continuar el problema amb una unitat diferent de la que es demana."
    ],
    "temps": [
      "Tractar el temps com si cada hora tingués 100 minuts.",
      "Sumar minuts i no transformar 60 minuts en una hora quan cal.",
      "Restar hores i minuts sense fer la transformació necessària quan els minuts finals són més petits.",
      "Confondre la durada total amb el temps efectiu quan hi ha una parada."
    ],
    "perimetres": [
      "Confondre perímetre amb àrea.",
      "Oblidar algun costat del contorn o sumar un segment interior que no forma part del contorn.",
      "Fer servir π·r en lloc de π·d o 2·π·r per a la longitud de la circumferència.",
      "Donar el perímetre en cm² o m² en lloc d’una unitat de longitud."
    ],
    "arees": [
      "Confondre àrea amb perímetre.",
      "Oblidar dividir per 2 en l’àrea del triangle, del rombe o del trapezi quan correspon.",
      "Multiplicar dimensions que estan en unitats diferents sense convertir-les abans.",
      "Expressar una àrea en cm o m en lloc de cm² o m².",
      "En una figura composta, sumar una part que en realitat s’ha de restar."
    ],
    "mesurament": [
      "Triar un instrument que mesura una magnitud diferent de la que necessites.",
      "Escollir una unitat possible però poc adequada a l’ordre de magnitud.",
      "Aplicar una escala sense conservar la proporció entre dibuix i realitat.",
      "Calcular l’error absolut amb signe negatiu en lloc d’utilitzar el valor absolut.",
      "Confondre error absolut i error relatiu percentual.",
      "Usar 180° com a suma dels angles d’un quadrilàter o 360° com a suma d’un triangle."
    ],
    "estimacio": [
      "Escollir una opció només perquè la unitat és correcta, sense mirar si el valor és raonable.",
      "Confondre grams, quilograms i tones en objectes de mides molt diferents.",
      "Confondre mil·lilitres i litres en recipients quotidians.",
      "En àrees, sumar les dues dimensions en lloc de multiplicar-les."
    ],
    "problemes": [
      "Començar a operar abans d’identificar què demana el problema.",
      "Barrejar unitats incompatibles en una mateixa operació.",
      "Escollir perímetre quan el context parla de cobrir una superfície, o àrea quan parla del contorn.",
      "Ignorar una parada en un problema de temps o restar-la quan es demana el temps total.",
      "Donar un decimal de trossos, persones, vehicles o altres objectes que només poden comptar-se sencers.",
      "Oblidar la unitat o no comprovar si el resultat és raonable."
    ]
  },
  "algebraic": {
    "traduccio": [
      "Confondre el doble d’un nombre amb x + 2.",
      "Escriure 3x + 2 quan el triple afecta la suma x + 2.",
      "Canviar l’ordre en expressions com 50 − x.",
      "Oblidar substituir totes les lletres quan n’hi ha més d’una.",
      "Fer la suma abans que la multiplicació en calcular un valor numèric."
    ],
    "patrons": [
      "Decidir la regla mirant només dos nombres quan n’hi ha més per comprovar.",
      "Confondre «sumar 3» amb «multiplicar per 3».",
      "Aplicar la regla en el sentit contrari en una successió decreixent.",
      "Comptar tots els pals de cada figura sense tenir en compte els costats compartits.",
      "Buscar una fórmula general quan només cal descriure i continuar el patró de 1r ESO."
    ],
    "monomis": [
      "Pensar que el coeficient de −x és 0 o que no existeix.",
      "Incloure el signe d’un terme dins del terme anterior.",
      "Dir que 3x i 3 són termes semblants.",
      "Sumar les lletres: 4x + 3x no és 7x².",
      "Confondre terme independent amb coeficient."
    ],
    "simplificacio": [
      "Sumar o restar coeficients i canviar la lletra.",
      "Ajuntar un terme amb x i un nombre independent.",
      "Perdre el signe menys d’un terme.",
      "Fer 4x + 3x = 7x².",
      "Substituir x massa aviat i complicar un càlcul que es podia simplificar primer."
    ],
    "equacions": [
      "Canviar un terme de costat sense entendre que s’està aplicant la mateixa operació als dos membres.",
      "En ax + b = c, dividir només el terme ax i deixar b sense dividir.",
      "Fer una operació només en un membre de la igualtat.",
      "Oblidar el signe quan l’equació és ax − b = c.",
      "No comprovar la solució final."
    ],
    "computacional": [
      "Executar les operacions en un ordre diferent del que indica l’algorisme.",
      "Aplicar les dues branques d’una condició.",
      "Confondre repetir «suma 3» quatre vegades amb sumar 4.",
      "Comprovar un pas posterior sense haver verificat els anteriors.",
      "Interpretar una seqüència d’instruccions com una única operació sense tenir en compte els passos."
    ]
  },
  "espacial": {
    "elements": [
      "Confondre recta i segment perquè tots dos es dibuixen com una línia.",
      "Dir que una semirecta té dos extrems.",
      "Confondre mediatriu i bisectriu.",
      "Pensar que dues rectes secants són sempre perpendiculars.",
      "Canviar una relació per una altra sense aplicar una regla: si una recta és perpendicular a una de dues paral·leles, és perpendicular a totes dues.",
      "Oblidar que les rectes coincidents comparteixen tots els punts."
    ],
    "angles": [
      "Confondre complementaris (90°) amb suplementaris (180°).",
      "Pensar que els angles oposats pel vèrtex sumen 180° en lloc de ser iguals.",
      "Aplicar les relacions d’alterns i corresponents sense que les rectes siguin paral·leles.",
      "Classificar com a agut un angle de 90° o com a obtús un angle de 180°.",
      "Oblidar repartir la suma interior entre tots els angles quan el polígon és regular."
    ],
    "poligons": [
      "Confondre costat i diagonal.",
      "Pensar que un polígon regular només necessita tenir els costats iguals.",
      "Confondre convex amb còncau.",
      "Fer n−2 per calcular les diagonals des d’un vèrtex; la fórmula és n−3.",
      "Oblidar dividir la suma dels angles interiors entre n quan es demana cada angle d’un polígon regular."
    ],
    "triangles": [
      "Confondre la classificació per costats amb la classificació per angles.",
      "Pensar que un triangle rectangle ha de ser també isòsceles.",
      "Oblidar que els angles interiors sumen 180°.",
      "Acceptar tres costats quan el més llarg és igual o superior a la suma dels altres dos.",
      "Confondre mediatriu, bisectriu, mediana i altura o els seus punts d’intersecció."
    ],
    "quadrilaters": [
      "Pensar que un quadrat no és un paral·lelogram.",
      "Confondre trapezi amb trapezoide.",
      "Dir que tots els paral·lelograms tenen quatre angles rectes.",
      "Dir que un rombe ha de tenir angles rectes.",
      "Oblidar que els angles interiors de qualsevol quadrilàter sumen 360°."
    ],
    "cercle": [
      "Confondre circumferència amb cercle.",
      "Pensar que radi i diàmetre són iguals.",
      "Fer π·r en lloc de 2·π·r per calcular la longitud.",
      "Confondre arc amb corda.",
      "Donar una longitud en cm²."
    ],
    "visualitzacio": [
      "Comptar files i columnes sumant-les en lloc de multiplicar-les.",
      "Confondre n² amb n×2.",
      "Buscar √A dividint A entre 2.",
      "No simplificar el producte de fraccions quan es pot.",
      "Veure el dibuix com a decoració i no relacionar-lo amb l’operació que representa."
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
  window.MITopicMistakes1r=Object.freeze({mount,supports});
})();
