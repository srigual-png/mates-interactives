(function(root){
  'use strict';
  const {task,bank,r,f,num,letter}=root.MIEstocastic3ESO.course('taules3r');
  const tasks=[
    task('frequencia-absoluta-total',1,'frequencies',[
      ['comptar-un-valor',1,()=>{const a=r(2,5),b=r(6,9);return num(`A les dades ${a}, ${b}, ${a}, ${a+1}, ${b}, ${a}, quina és la freqüència absoluta de ${a}?`,3,[2,4,6],'Compta les aparicions del valor demanat.',`${a} apareix tres vegades.`);}],
      ['sumar-fila-frequencies',1,()=>{const a=r(4,8),b=r(6,10),c=r(2,5);return num(`Tres categories tenen freqüències absolutes ${a}, ${b} i ${c}. Quants casos hi ha en total?`,a+b+c,[a+b,b+c,3],'Suma els recomptes de totes les categories.',`${a} + ${b} + ${c} = ${a+b+c}.`);}],
      ['recuperar-casella-per-total',2,()=>{const a=r(4,8),b=r(6,10),c=r(2,5);return num(`El total és ${a+b+c}. Les primeres categories tenen ${a} i ${b} casos. Si només hi ha una tercera categoria més, quants casos ha de tenir?`,c,[a,b,a+b],'Resta els casos ja classificats del total.',`${a+b+c} − ${a} − ${b} = ${c}.`);}]
    ]),
    task('frequencia-relativa',1,'frequencies',[
      ['decimal',3,()=>{const a=r(2,8);return num(`De cada 10 casos, ${a} són del grup A. Quina n’és la freqüència relativa decimal?`,a/10,[a,a/100,(10-a)/10],'Divideix el recompte del grup pel total.',`${a} ÷ 10 = ${f(a/10)}.`);}],
      ['percentatge',4,()=>{const a=r(3,14);return num(`En una mostra de 20 hi ha ${a} casos positius. Quin percentatge són? Escriu el nombre sense el signe %.`,5*a,[a,a/20,100-5*a],'Converteix la freqüència relativa a percentatge multiplicant per 100.',`${a}/20 · 100 = ${5*a}%.`);}],
      ['recuperar-absoluta',4,()=>{const p=5*r(3,14),m=20*r(2,4);return num(`El ${p}% d’una mostra de ${m} casos és a la classe B. Quants casos són?`,p*m/100,[p,m-p,p/100],'Multiplica el total per la freqüència relativa.',`${m} · ${p}/100 = ${p*m/100}.`);}]
    ]),
    task('llegir-intervals-i-marca',1,'intervals',[
      ['pertinenca-duna-frontera',5,()=>letter('En una taula hi ha les classes [0; 5), [5; 10) i [10; 15). On entra una dada que val exactament 5? A: primera classe; B: segona classe; C: tercera classe; D: en cap.','B','L’extrem amb claudàtor s’inclou; el del parèntesi s’exclou.','5 és el límit inferior de la segona classe.')],
      ['amplitud',6,()=>{const a=r(2,8),d=r(3,7);return num(`Quina amplitud té l’interval [${a}; ${a+d})?`,d,[a,a+d,(2*a+d)/2],'Resta l’extrem inferior del superior.',`${a+d}−${a}=${d}.`);}],
      ['marca',7,()=>{const a=r(2,8),d=2*r(2,6);return num(`Quina és la marca de classe (punt mitjà) de [${a}; ${a+d})?`,a+d/2,[d,a,a+d],'La marca és la mitjana dels dos extrems.',`(${a}+${a+d})/2=${a+d/2}.`);}]
    ]),
    task('acumular-i-desar-la-diferencia',2,'acumulades',[
      ['acumular-fins-un-limit',8,()=>{const a=r(3,8),b=r(5,9),c=r(2,6);return num(`Els intervals [0; 5), [5; 10) i [10; 15) tenen freqüències ${a}, ${b} i ${c}. Quants casos valen estrictament menys de 10?`,a+b,[b,a+b+c,a+c],'Suma els dos primers intervals i exclou el que comença a 10.',`${a}+${b}=${a+b}.`);}],
      ['desacumular-casella',9,()=>{const a=r(3,8),b=r(5,9);return num(`L’acumulada fins a la primera classe és ${a}. Fins a la segona és ${a+b}. Quina és la freqüència de la segona sola?`,b,[a,a+b,2*a+b],'Resta l’acumulada anterior de la nova.',`${a+b}−${a}=${b}.`);}],
      ['acumulada-relativa',10,()=>{const a=r(3,8),b=r(5,9),m=20;return num(`De ${m} dades, ${a} són de la primera classe i ${b} de la segona. Quina és la freqüència relativa acumulada fins a la segona?`,(a+b)/m,[b/m,(a+b)/100,a+b],'Primer acumula els recomptes i després divideix pel total.',`(${a}+${b})/${m}=${f((a+b)/m)}.`);}]
    ]),
    task('comprovar-taula-coherent',2,'frequencies',[
      ['revisar-total-relatiu',11,()=>letter('Les freqüències relatives de totes les categories són 0,25; 0,35 i 0,30. Quin problema s’observa? A: sumen 0,90 i en una taula completa haurien de sumar 1; B: el màxim és menor que 1 i és impossible; C: falta una categoria amb valor 0; D: sumen exactament 1.','A','Calcula la suma i compara-la amb el total de la mostra.', 'Falta un 10% o hi ha un error en alguna casella.')],
      ['acumulada-ha-de-creixer',11,()=>letter('Una columna acumulada dona 4, 9, 8 i 12. Què indica? A: és correcta; B: hi ha un error perquè de 9 ha passat a 8; C: hauria de sumar 1; D: la segona classe té exactament 9 casos.','B','En afegir casos, l’acumulada no pot baixar.', 'Un augment de classe aporta un recompte no negatiu.')],
      ['doble-comptatge-frontera',11,()=>letter('Una taula usa [0; 5] i [5; 10] com si fossin classes disjuntes. Quina dada s’hi podria comptar dues vegades? A: 0; B: 3; C: 5; D: 10.','C','Busca l’extrem que les dues classes inclouen.', 'El 5 apareix com a límit tancat a totes dues classes.')]
    ]),
    task('interpretar-limitacio-dades-agrupades',2,'agrupacio',[
      ['no-reconstruir-dades-exactes',12,()=>letter('Una classe [10; 20) conté 12 persones. Què no podem conèixer només amb això? A: el recompte; B: el límit inferior; C: la marca de classe; D: els 12 valors individuals.','D','Agrupar conserva recomptes, no les posicions exactes dins de la classe.', 'Hi ha moltes llistes de 12 valors compatibles amb aquesta casella.')],
      ['informacio-refinada',12,()=>letter('S’ha agrupat l’altura en intervals de 10 cm i es vol saber quants alumnes mesuren exactament 152 cm. Quina alternativa ho permet? A: recuperar les mesures originals; B: suposar que tots tenen la marca de classe; C: multiplicar la marca per la freqüència; D: llegir només el total.','A','L’altura exacta es perd dins de cada interval.', 'Cal consultar les dades sense agrupar.')],
      ['estimar-sense-atribuir-certesa',12,()=>letter('Si substituïm totes les dades d’un interval per la marca de classe, en quin sentit és útil? A: recupera els valors originals; B: serveix per a estimacions però pot introduir error; C: garanteix la mitjana exacta; D: elimina la necessitat de freqüències.','B','La marca és representativa, no el valor real de cadascú.', 'El resultat calculat amb marques és una estimació.')]
    ])
  ];
  root.MIEstocasticMasteryTaules3r3ESO=bank(tasks);
})(window);
