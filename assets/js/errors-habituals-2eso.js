/* Errors habituals dels llistats de teoria de 2n d’ESO. */
(() => {
  'use strict';
  const bySense = {
  "numeric": {
    "racionals": [
      "Comparar només numeradors o denominadors.",
      "Oblidar que el percentatge és «sobre 100».",
      "Confondre l'ordre dels nombres negatius.",
      "Pensar que un decimal periòdic no és racional."
    ],
    "fraccionsSentit": [
      "Invertir la fracció quan cal calcular una part del total.",
      "Calcular una part quan el que es demana és recuperar el total.",
      "Confondre una raó entre dues parts amb la fracció del total.",
      "Canviar l’ordre d’una raó.",
      "Oblidar que la fracció que queda és 1 menys la fracció gastada.",
      "Aplicar al total una fracció que es refereix només al que queda.",
      "Interpretar malament una diferència.",
      "Desfer operacions en ordre incorrecte."
    ],
    "operacionsRacionals": [
      "Sumar numeradors i denominadors.",
      "Oblidar la jerarquia.",
      "Perdre el signe d'un nombre negatiu.",
      "Dividir fraccions com si fossin multiplicacions.",
      "Acceptar un resultat sense comprovar-lo.",
      "Aplicar malament els signes en un producte.",
      "Simplificar només una part de la fracció.",
      "Interpretar malament un canvi negatiu."
    ],
    "potencies": [
      "Multiplicar base per exponent.",
      "Ignorar els parèntesis.",
      "Pensar que exponent negatiu vol dir resultat negatiu.",
      "Sumar exponents en una suma.",
      "Aplicar falsament la potència d'una suma."
    ],
    "aproximacions": [
      "Mirar la xifra equivocada en arrodonir.",
      "Confondre arrodoniment amb defecte o excés.",
      "Donar un error absolut negatiu.",
      "Comparar només errors absoluts.",
      "Acceptar qualsevol nombre de decimals."
    ],
    "proporcionalitat": [
      "Aplicar regla de tres sense comprovar la relació.",
      "Invertir una de les raons.",
      "Confondre proporcionalitat directa amb inversa.",
      "Oblidar la constant de proporcionalitat.",
      "No comprovar el resultat."
    ],
    "percentatges": [
      "Confondre percentatge amb quantitat.",
      "Invertir el pas entre decimal i percentatge.",
      "Fer el problema invers com si fos directe.",
      "Calcular la variació percentual sobre el valor final en lloc de l’inicial.",
      "Sumar percentatges successius com si s’apliquessin sobre el mateix total."
    ],
    "recomptes": [
      "Comptar a l'atzar.",
      "No decidir si l'ordre importa.",
      "Oblidar la repetició.",
      "Multiplicar malgrat les restriccions.",
      "Comptar dues vegades el mateix cas."
    ]
  },
  "espacial": {
    "semblanca": [
      "Comparar costats que no corresponen.",
      "Pensar que mateixa àrea vol dir mateixa forma.",
      "Canviar el sentit de la raó a mig problema."
    ],
    "tales": [
      "Barrejar unitats.",
      "Invertir una sola raó.",
      "Aplicar Tales sense paral·lelisme o semblança."
    ],
    "pitagores": [
      "Fer servir Pitàgores en qualsevol triangle.",
      "Confondre un catet amb la hipotenusa.",
      "Oblidar l’arrel quadrada final."
    ],
    "cossos": [
      "Comptar la superfície corba com si fos una cara poligonal.",
      "Oblidar les dues bases d’un prisma.",
      "Confondre prisma i piràmide."
    ],
    "visual3d": [
      "Comptar només les caselles ocupades sense sumar els cubs de totes les alçades.",
      "Confondre vista superior amb alçades.",
      "Acceptar qualsevol xarxa de sis quadrats com a cub."
    ],
    "coordenades": [
      "Intercanviar x i y.",
      "Confondre signes dels quadrants.",
      "Sumar coordenades per trobar una distància."
    ],
    "modelitzacio": [
      "Començar a calcular abans d’interpretar.",
      "Forçar sempre la mateixa eina.",
      "No revisar unitats entre passos."
    ]
  },
  "estocastic": {
    "dades": [
      "Confondre mostra i població.",
      "Pensar que “numèric” sempre vol dir continu.",
      "Creure que una mostra gran sempre és bona."
    ],
    "frequencias": [
      "Acumular sense ordenar.",
      "Dividir pel valor en comptes del total.",
      "Confondre “com a màxim” amb “més de”."
    ],
    "grafics": [
      "Ignorar la llegenda d’un pictograma.",
      "Comparar sectors només “a ull”.",
      "No mirar l’origen de l’eix."
    ],
    "centralitzacio": [
      "Calcular la mediana sense ordenar.",
      "Oblidar les freqüències en la mitjana.",
      "Confondre rang amb màxim."
    ],
    "investigacions": [
      "Confondre correlació amb causa.",
      "Eliminar valors “estranys” sense comprovar-los.",
      "Generalitzar més enllà de la mostra."
    ],
    "probabilitat": [
      "Aplicar Laplace sense equiprobabilitat.",
      "Pensar que 50% implica exactament la meitat en cada sèrie.",
      "Confondre experimental amb teòrica."
    ],
    "experiments": [
      "Comptar només resultats “diferents” ignorant l’ordre.",
      "Pensar que totes les sumes de dos daus són equiprobables.",
      "Confondre almenys un amb exactament un."
    ]
  },
  "algebraic": {
    "patrons": [
      "Fer n salts en lloc de n − 1.",
      "Comprovar la regla només amb un terme.",
      "Confondre el valor del terme amb la seva posició."
    ],
    "expressions": [
      "Sumar termes no semblants.",
      "Aplicar la distributiva només al primer terme.",
      "Perdre un signe negatiu."
    ],
    "equacions": [
      "Canviar un terme de costat sense entendre el signe.",
      "Dividir només una part d’un membre.",
      "No comprovar la solució substituint-la a l’equació inicial."
    ],
    "problemes": [
      "No definir x.",
      "Modelitzar només una part de l’enunciat.",
      "Donar només el valor de x sense respondre la pregunta del problema."
    ],
    "relacions": [
      "Intercanviar x i y.",
      "Pensar que y no es pot repetir.",
      "Confondre qualsevol igualtat amb una funció."
    ],
    "funcionslineals": [
      "Confondre el pendent m amb l’ordenada a l’origen n.",
      "Dir que tota recta és proporcionalitat directa.",
      "Ignorar les unitats del pendent."
    ],
    "computacional": [
      "No respectar l’ordre.",
      "Confondre les dades d’entrada amb el resultat de sortida.",
      "Corregir el resultat però no l’algorisme."
    ]
  },
  "mesura": {
    "unitats": [
      "Tractar m² com si fos m.",
      "Tractar m³ com si fos m.",
      "Convertir sense mirar la magnitud.",
      "Barrejar litres i metres cúbics sense equivalència.",
      "Fer un factor de conversió que no cancel·la la unitat."
    ],
    "escales": [
      "Barrejar centímetres i metres dins la mateixa raó.",
      "Invertir l’ordre de la proporció.",
      "Aplicar l’escala lineal directament a una àrea.",
      "Confondre ampliació i reducció.",
      "Usar semblança sense identificar costats corresponents."
    ],
    "pitagores": [
      "Aplicar Pitàgores en qualsevol triangle.",
      "Triar la hipotenusa pel dibuix.",
      "Restar quan busques la hipotenusa.",
      "Sumar quan busques un catet.",
      "Oblidar l’arrel quadrada final."
    ],
    "perimetres": [
      "Confondre perímetre i àrea.",
      "Posar cm² en un perímetre.",
      "Oblidar dividir per 2 en triangles o trapezis.",
      "Utilitzar el diàmetre com si fos el radi.",
      "Sumar també una zona que s’ha retallat."
    ],
    "superficies": [
      "Confondre àrea amb volum.",
      "Oblidar les bases en l’àrea total.",
      "Utilitzar πr²h per calcular superfície.",
      "Convertir cm³ a L com si fossin cm.",
      "Aïllar una dimensió i mantenir unitats cúbiques."
    ],
    "estimacio": [
      "Confondre error absolut i relatiu.",
      "Oblidar el valor absolut.",
      "Comparar només errors absoluts de magnituds molt diferents.",
      "Donar massa decimals.",
      "Confondre estimació amb resposta aleatòria."
    ],
    "problemes": [
      "Buscar una fórmula abans d’entendre la pregunta.",
      "Operar amb unitats incompatibles.",
      "Arrodonir massa aviat.",
      "No interpretar un nombre de peces o recipients.",
      "No comprovar l’ordre de magnitud."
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
  window.MITopicMistakes2n=Object.freeze({mount,supports});
})();
