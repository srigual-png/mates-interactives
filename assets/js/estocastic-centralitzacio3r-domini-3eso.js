(function(root){
  'use strict';
  const {task,bank,r,f,num,letter}=root.MIEstocastic3ESO.course('centralitzacio3r');
  const tasks=[
    task('mitjana-simple',1,'mitjana',[
      ['repartir-suma',1,()=>{const a=r(3,10);return num(`Calcula la mitjana de ${a}, ${a+2}, ${a+4}.`,a+2,[a,a+4,3*a+6],'Suma els valors i divideix-los pel nombre de dades.',`(${a}+${a+2}+${a+4})/3=${a+2}.`);}],
      ['mitjana-no-entera',1,()=>{const a=r(3,10);return num(`Calcula la mitjana de ${a}, ${a+1}, ${a+2}, ${a+3}.`,a+1.5,[a+1,a+2,4*a+6],'La mitjana no ha de coincidir amb una dada.',`(${4*a+6})/4=${f(a+1.5)}.`);}],
      ['suma-des-de-mitjana',1,()=>{const n=r(3,7),m=r(5,12);return num(`La mitjana de ${n} dades és ${m}. Quina és la suma de totes les dades?`,n*m,[n+m,m,n],'Desfés la divisió pel recompte.',`${n}·${m}=${n*m}.`);}]
    ]),
    task('mediana',1,'mediana',[
      ['senar-desordenat',2,()=>{const a=r(3,10);return num(`Troba la mediana de ${a+6}, ${a}, ${a+4}, ${a+7}, ${a+2}.`,a+4,[a+2,a+6,a+7],'Ordena les cinc dades i pren la tercera.',`Ordenades, la posició central val ${a+4}.`);}],
      ['parell',2,()=>{const a=r(3,10);return num(`Troba la mediana de ${a}, ${a+2}, ${a+5} i ${a+6}.`,a+3.5,[a+2,a+5,a+3],'Fes la mitjana de les dues posicions centrals.',`(${a+2}+${a+5})/2=${f(a+3.5)}.`);}],
      ['mediana-amb-frequencies',2,()=>{const a=r(3,10);return num(`El valor ${a} apareix 2 cops, ${a+3} apareix 4 cops i ${a+7} apareix 1 cop. Quina n’és la mediana?`,a+3,[a,a+7,4],'Situa la quarta observació de les set, no la quarta modalitat.',`La quarta observació és ${a+3}.`);}]
    ]),
    task('moda-i-categories',1,'moda',[
      ['valor-dominant',3,()=>{const a=r(3,10);return num(`Quina és la moda de ${a}, ${a+5}, ${a}, ${a+1}, ${a+5}, ${a}?`,a,[a+5,a+1,3],'Compta aparicions de cada valor.',`${a} apareix tres vegades; és el més freqüent.`);}],
      ['bimodal',3,()=>letter('En una taula, A apareix 6 cops, B apareix 6 cops i C apareix 2 cops. Quina és la moda? A: només A; B: només B; C: A i B; D: C.','C','No cal que la freqüència màxima sigui única.', 'A i B tenen la mateixa freqüència màxima.')],
      ['qualitativa',3,()=>letter('Hem registrat el color preferit. Quina mesura de centralització té un significat directe? A: la mitjana dels tons; B: la mediana de noms de color; C: la moda; D: l’arrel de la variància.','C','Busca la categoria més freqüent, sense números artificials.', 'La moda és aplicable a categories.')]
    ]),
    task('mitjana-ponderada-i-agrupada',2,'ponderada',[
      ['pesos-diferents',4,()=>{const a=r(2,7);return num(`El valor ${a} apareix tres cops i el valor ${a+4} un cop. Quina és la mitjana?`,a+1,[a+2,a+3,a+4],'Multiplica cada valor per la seva freqüència i divideix pel total.',`(3·${a}+${a+4})/4=${a+1}.`);}],
      ['marca-de-classe',5,()=>{const a=r(2,7);return num(`Hi ha 3 dades a [${a}; ${a+4}) i 1 dada a [${a+4}; ${a+8}). Quina mitjana estimes a partir de les marques de classe?`,a+3,[a+2,a+4,a+6],'Les marques són a+2 i a+6; pondera-les amb freqüències 3 i 1.',`(3·${a+2}+${a+6})/4=${a+3}.`);}],
      ['pes-dun-grup-no-es-igual',4,()=>letter('Els grups tenen 10 i 30 dades i les seves mitjanes són 5 i 9. Per què no fem simplement (5+9)/2? A: perquè els grups tenen mides diferents; B: perquè les mitjanes no es poden sumar; C: perquè la resposta ha de ser sencera; D: perquè una mitjana només val per grups petits.','A','Una mitjana conjunta ha de donar el mateix pes a cada dada, no a cada grup.', 'Calcula (10·5 + 30·9)/40 = 8.')]
    ]),
    task('recuperar-dada-desconeguda',2,'mitjana',[
      ['dada-falta',6,()=>{const m=r(4,10);return num(`La mitjana de ${m-2}, ${m}, ${m+3} i x és ${m}. Quant val x?`,m-1,[m,m+1,m+2],'Calcula la suma necessària i resta la suma coneguda.',`4·${m}−(${m-2}+${m}+${m+3})=${m-1}.`);}],
      ['afegir-i-calcular-nova-mitjana',6,()=>{const m=r(4,10),n=r(3,7);return num(`Hi ha ${n} mesures amb mitjana ${m}. Se n’afegeix una de valor ${m+n+1}. Quina és la nova mitjana?`,m+1,[m,m+n+1,2*m],'Recupera la suma inicial, afegeix la dada i canvia també el divisor.',`(${n*m}+${m+n+1})/(${n}+1)=${m+1}.`);}],
      ['revisar-canvi',6,()=>letter('Afegim a una llista un valor exactament igual a la mitjana que ja tenia. Què passa amb la mitjana nova? A: puja; B: baixa; C: queda igual; D: esdevé zero.','C','El nou valor té el mateix nivell que l’equilibri actual.', 'La suma augmenta en una mitjana i el nombre de dades augmenta en una.') ]
    ]),
    task('triar-centre-i-interpretar',2,'triar',[
      ['valor-extrem',7,()=>letter('En comparar sous, n’hi ha un d’excepcionalment alt. Quina mesura centra millor el salari habitual, amb menys influència d’aquest extrem? A: el màxim; B: la mitjana; C: la mediana; D: el rang.','C','Busca una mesura que depengui de l’ordre més que de la mida de l’extrem.', 'La mediana és més robusta davant sous molt extrems.')],
      ['interpretar-resultat-no-observat',7,()=>letter('En una classe, el nombre mitjà de germans és 1,4. És impossible? A: sí, una mitjana sempre ha de ser una observació; B: no, una mitjana de recomptes pot ser decimal; C: sí, perquè els recomptes són negatius; D: només si hi ha una persona.','B','Una mitjana és un repartiment teòric d’una suma.', 'Indica 1,4 germans per persona de mitjana, no un recompte individual.')],
      ['comparar-mateix-centre',7,()=>letter('Dos grups tenen la mateixa mitjana. Què no podem concloure només amb això? A: la mitjana coincideix; B: els dos grups poden tenir dades; C: els dos grups tenen la mateixa dispersió; D: es pot fer una comparació addicional.','C','El centre no resumeix l’escampament de les dades.', 'Es pot compartir mitjana i tenir rangs o dispersions diferents.')]
    ])
  ];
  root.MIEstocasticMasteryCentralitzacio3r3ESO=bank(tasks);
})(window);
