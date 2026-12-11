(function(root){
  'use strict';
  const {task,bank,r,p,num,pair,letter}=root.MIAlgebraic3ESO.course('funcions');
  const tasks=[
    task('reconeixer-funcio',1,'concepte',[
      ['entrada-unica-sortida',1,()=>letter('Quina assignació és una funció de x? A: x=1 dona y=2 i y=3; B: x=1 dona 5 i x=2 també dona 5; C: cada x dona sempre dos valors diferents; D: x=2 dona y=3 i y=4.','B','Cada entrada ha de tenir una sola sortida, però dues entrades poden compartir sortida.', 'L’opció B no assigna dues sortides diferents a cap entrada.')],
      ['taula-invalidada',1,()=>letter('Una taula conté els parells (1; 4), (2; 5), (1; 6). Per què no defineix y com a funció de x? A: 4 és més gran que 1; B: hi ha tres parells; C: x=1 té dues sortides; D: no hi ha el zero.','C','Compara les files amb la mateixa entrada.', 'Per x=1 hi ha 4 i 6.')],
      ['prova-vertical',1,()=>letter('Una recta vertical talla una gràfica en dos punts diferents. Què indica? A: la gràfica no representa y com a funció de x; B: la funció és constant; C: hi ha dues entrades amb la mateixa sortida; D: el domini és buit.','A','Una recta vertical fixa una mateixa abscissa.', 'Dos punts al mateix x i y diferents trenquen la unicitat.')]
    ]),
    task('variables-i-interpretacio',1,'variables',[
      ['independent',2,()=>letter('El preu total P depèn del nombre n de quaderns que compres. Quina variable fas variar com a entrada? A: P; B: n; C: totes dues alhora sense relació; D: el percentatge.','B','L’entrada és el que pots triar; l’import n’és el resultat.', 'El nombre de quaderns és la variable independent.')],
      ['dependent',2,()=>letter('Mesures l’altura h d’una planta cada dia t. Quina és la variable dependent? A: t; B: h; C: cap; D: el nombre de gràfiques.','B','El valor que registres en funció del temps és la sortida.', 'L’altura depèn del dia de la mesura.')],
      ['parell-en-context',3,()=>letter('Un gràfic associa hores d’aparcament amb euros. Què indica el punt (3; 7)? A: 7 hores costen 3 €; B: 3 hores costen 7 €; C: 3 hores i 7 minuts; D: el preu mínim és 3 €.','B','La primera coordenada és l’entrada (hores).','La segona coordenada n’és l’import en euros.')]
    ]),
    task('avaluar-imatges',1,'imatges',[
      ['formula',4,()=>{const a=r(2,7),b=r(3,8),x=r(2,6);return num(`Si f(x)=${a}x+${b}, quant val f(${x})?`,a*x+b,[a+b,a*(x+b),a*x],'Substitueix x a la fórmula.',`${a} · ${x} + ${b} = ${a*x+b}.`);}],
      ['taula',4,()=>{const a=r(2,7),b=r(3,8);return num(`A la taula, les entrades 0, 1 i 2 tenen sortides ${b}, ${a+b} i ${2*a+b}. Quina és f(2)?`,2*a+b,[a+b,b,2*a],'Localitza la columna amb entrada 2.',`La seva sortida és ${2*a+b}.`);}],
      ['punt-calculat',4,()=>{const a=r(2,7),b=r(3,8),x=r(2,6),y=a*x+b;return pair(`Quin punt del gràfic de f(x)=${a}x+${b} correspon a l’entrada ${x}?`,x,y,[[y,x],[x,a+b],[x,a*x]],'Les coordenades són (entrada; imatge).',`f(${x})=${y}, així que el punt és ${p(x,y)}.`);}]
    ]),
    task('deduir-preimatges',2,'imatges',[
      ['invertir-regla',5,()=>{const a=r(2,7),b=r(3,8),x=r(2,6);return num(`Si f(x)=${a}x+${b}, quina entrada té imatge ${a*x+b}?`,x,[a*x+b,a*x,a+b],'Iguala la fórmula a la imatge i aïlla x.',`(${a*x+b}−${b}) ÷ ${a} = ${x}.`);}],
      ['comptar-preimatges',5,()=>letter('En f(x)=x², hi ha més d’una preimatge de 9? A: no, només 9; B: no, només 3; C: sí, −3 i 3; D: no n’hi ha cap.','C','Una sortida d’una funció pot tenir més d’una entrada.', 'Tant (−3)² com 3² donen 9.')],
      ['cap-preimatge',5,()=>letter('Si f(x)=x² per a x real, quina sortida no té cap preimatge? A: 0; B: 1; C: 16; D: −4.','D','El quadrat d’un nombre real no és negatiu.', 'No hi ha cap x real amb x²=−4.')]
    ]),
    task('domini-i-recorregut',2,'domini',[
      ['domini-finit',6,()=>letter('La taula és (−1; 2), (0; 2), (3; 5). Quin és el domini? A: {2, 5}; B: {−1, 0, 3}; C: {−1, 0, 2, 3, 5}; D: tots els reals.','B','El domini recull les primeres coordenades permeses.', 'Les entrades de la taula són −1, 0 i 3.')],
      ['recorregut-amb-repeticions',6,()=>letter('Si f(0)=3, f(1)=5 i f(2)=3, i no hi ha altres entrades, quin és el recorregut? A: {0, 1, 2}; B: {3}; C: {3, 5}; D: {0, 3, 5}.','C','Inclou una sola vegada cada imatge diferent.', 'Les úniques imatges són 3 i 5.')],
      ['domini-contextual',6,()=>letter('El cost d’n bitllets és C(n)=4n. Quina entrada no té sentit si només es venen bitllets sencers? A: n=0; B: n=1; C: n=3; D: n=2,5.','D','El nombre de bitllets és un recompte enter.', '2,5 es pot calcular com a nombre però no és una entrada admissible.')]
    ]),
    task('tradueix-representacions',2,'representacions',[
      ['taula-a-regla',7,()=>{const a=r(2,6),b=r(1,6);return num(`Una taula lineal dona f(0)=${b}, f(1)=${a+b}, f(2)=${2*a+b}. En el model f(x)=mx+${b}, quant val m?`,a,[b,a+b,2*a],'Mira el canvi de la sortida quan x augmenta una unitat.',`m = ${a+b}−${b} = ${a}.`);}],
      ['verificar-taula-amb-formula',7,()=>{const a=r(2,6),b=r(1,6),x=r(2,6);return pair(`Quina parella (x; y) completa la taula de y=${a}x+${b} a l’entrada ${x}?`,x,a*x+b,[[a*x+b,x],[x,a*x],[x,a+b]],'La taula i la fórmula representen la mateixa relació.',`Substituïm: y=${a*x+b}.`);}],
      ['context-model-no-lineal',7,()=>letter('Quina regla dona l’àrea A d’un quadrat en funció del costat x? A: A=4x; B: A=x²; C: A=2x; D: A=x+4.','B','Multiplica el costat per si mateix.', 'El perímetre seria 4x, però l’àrea és x².')]
    ]),
    task('comprovar-prediccions',2,'concepte',[
      ['detectar-a-la-taula',8,()=>letter('S’ha anunciat f(x)=2x+1. Quina dada no hi encaixa? A: (0; 1); B: (1; 3); C: (2; 6); D: (3; 7).','C','Calcula la sortida que prediu la fórmula per a cada x.', 'Per x=2 el valor és 5, no 6.')],
      ['interpretar-f0',8,()=>letter('El model de cost és C(n)=4n+10. Què representa C(0)=10? A: el preu de cada unitat; B: una quota fixa encara que no hi hagi unitats; C: el límit d’unitats; D: el cost d’11 unitats.','B','Fixa n a zero per aïllar la part que no depèn del consum.', 'Els 10 € són la quota fixa. Serviria per al context si la quota es cobra sense consum.')],
      ['unicitat-no-implica-inversa',8,()=>letter('En una funció totes les entrades tenen una sola imatge. Això implica que cada imatge té una sola preimatge? A: sí, sempre; B: no, una imatge pot correspondre a diverses entrades; C: només si les entrades són positives; D: cap funció té preimatges.','B','Distingim funció de funció invertible.', 'Per exemple, −1 i 1 tenen imatge 1 per la regla x².')]
    ])
  ];
  root.MIAlgebraicMasteryFuncions3ESO=bank(tasks);
})(window);
