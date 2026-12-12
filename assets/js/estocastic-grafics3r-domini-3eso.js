(function(root){
  'use strict';
  const {task,bank,r,num,letter}=root.MIEstocastic3ESO.course('grafics3r');
  function chart(values,hist=false){
    const labels=hist?['[0;2)','[2;4)','[4;6)','[6;8)']:['A','B','C','D'],w=45,gap=hist?0:8,n=values.length;
    const rects=values.map((v,i)=>{const x=43+i*(w+gap);return `<rect x="${x}" y="${137-9*v}" width="${w}" height="${9*v}" fill="#6d59c6" stroke="#fff"/><text x="${x+w/2}" y="154" text-anchor="middle" fill="#334155" font-size="12">${labels[i]}</text>`;}).join('');
    const grid=Array.from({length:6},(_,i)=>i*2).map(v=>`<text x="34" y="${141-9*v}" text-anchor="end" fill="#334155" font-size="10">${v}</text><path d="M40 ${137-9*v}H260" stroke="#94a3b8" stroke-opacity=".4"/>`).join('');
    return `<div><svg role="img" aria-label="${hist?'Histograma':'Diagrama de barres'}: ${labels.map((l,i)=>l+' té freqüència '+values[i]).join(', ')}" viewBox="0 0 275 166" style="width:min(275px,100%);height:auto;background:white"><text x="40" y="13" fill="#334155" font-size="10">Freqüència</text>${grid}<path d="M40 26V137H260" fill="none" stroke="#334155"/>${rects}</svg></div>`;
  }
  const tasks=[
    task('triar-representacio',1,'triar',[
      ['categories',1,()=>letter('Volem comparar quants alumnes trien cada esport. Quin gràfic sol facilitar la comparació? A: barres; B: histograma d’altures; C: diagrama de caixa; D: paràbola.','A','Els esports són categories separades.', 'Les barres separen les categories i en mostren els recomptes.')],
      ['dades-continues-agrupades',1,()=>letter('Volem veure la distribució de temps de trajecte agrupats per intervals d’igual amplitud. Quin gràfic convé? A: sectors del color preferit; B: histograma; C: núvol de punts de dues variables; D: pictograma.','B','Els intervals s’encadenen sobre una escala contínua.', 'Les columnes de l’histograma queden juntes perquè les classes també.')],
      ['resum-de-cinc-valors',1,()=>letter('Volem comparar visualment mediana i quartils de dos grups. Quin gràfic convé? A: dos diagrames de caixa en la mateixa escala; B: un sol valor mitjà; C: cap; D: dos mapes geogràfics.','A','Busca la representació que mostra directament la mediana i els quartils.', 'Els diagrames de caixa en una escala comuna permeten comparar els grups.')]
    ]),
    task('llegir-barres',1,'barres',[
      ['lectura-directa',2,()=>{const a=2*r(1,4),b=2*r(1,4),c=2*r(1,4);return num(`Quina freqüència té la categoria B? ${chart([a,b,c])}`,b,[a,c,a+b],'Llegeix l’alçada de la barra de B a l’eix vertical.',`La barra de B arriba a ${b}.`);}],
      ['diferencia-daltures',2,()=>{const a=2*r(3,5),b=2*r(1,2),c=2*r(1,4);return num(`Quants casos més té A que B? ${chart([a,b,c])}`,a-b,[a,b,a+b],'Resta l’alçada de B de l’alçada d’A.',`${a} − ${b} = ${a-b}.`);}],
      ['suma-de-categories',2,()=>{const a=2*r(1,4),b=2*r(1,4),c=2*r(1,4);return num(`Quants casos són A o C? Les categories són disjuntes. ${chart([a,b,c])}`,a+c,[a+b,b+c,a+b+c],'Suma les dues barres que t’interessen.',`${a} + ${c} = ${a+c}.`);}]
    ]),
    task('llegir-histograma',1,'barres',[
      ['interval-directe',3,()=>{const a=2*r(1,5),b=2*r(1,5),c=2*r(1,5);return num(`A l’histograma amb intervals iguals, quina és la freqüència de [2; 4)? ${chart([a,b,c],true)}`,b,[a,c,a+b],'Mira la segona columna, entre 2 i 4.',`L’alçada de la segona classe és ${b}.`);}],
      ['sumar-menys-que-llindar',3,()=>{const a=2*r(1,5),b=2*r(1,5),c=2*r(1,5);return num(`Quants valors són estrictament menors que 4? ${chart([a,b,c],true)}`,a+b,[b,a+b+c,a+c],'Suma les freqüències dels dos primers intervals.',`${a} + ${b} = ${a+b}.`);}],
      ['no-reconstruir-lindividual',3,()=>letter('Un histograma mostra 8 dades a l’interval [2; 4). Què no podem saber només del gràfic? A: que hi ha 8 dades; B: el límit inferior de la classe; C: els 8 valors exactes dins de l’interval; D: el límit superior.','C','Un interval agrupa diversos valors.', 'El gràfic conserva els recomptes, no les mesures originals.')]
    ]),
    task('poligon-de-frequencies',2,'poligon',[
      ['abscissa-marca',4,()=>{const a=r(2,8),d=2*r(2,5);return num(`Al polígon de freqüències, quina abscissa correspon a la classe [${a}; ${a+d})?`,a+d/2,[a,a+d,d],'El punt de la classe es col·loca a la marca de classe.',`La marca és (${a}+${a+d})/2 = ${a+d/2}.`);}],
      ['ordenada-frequencia',4,()=>{const a=r(2,8),d=2*r(2,5),n=r(5,12);return num(`En un polígon de freqüències, l’interval [${a}; ${a+d}) té ${n} dades. Quina ordenada correspon al seu punt?`,n,[a,a+d/2,d],'El valor vertical és la freqüència, no la marca de classe.',`L’ordenada és ${n}.`);}],
      ['comparar-pendent',4,()=>letter('En dos punts consecutius d’un polígon de freqüències, la segona ordenada és més baixa. Què significa? A: l’interval següent té menys freqüència; B: les dades originals disminueixen amb el temps; C: tots els valors han baixat; D: els intervals tenen amplada negativa.','A','L’altura representa un recompte de cada classe.', 'La baixada és de freqüència entre classes, no necessàriament un canvi temporal.')]
    ]),
    task('lectura-comparativa-caixa',2,'caixa',[
      ['comparar-medianes',5,()=>letter('Al grup A la mediana és 10 i al B és 14. Què es pot afirmar? A: totes les dades de B són més grans; B: la mediana de B és més alta; C: tot B supera tot A; D: les mostres tenen la mateixa mida.','B','La mediana resumeix el centre, no l’ordre de tots els valors.', 'Només es pot comparar aquesta mesura de posició.')],
      ['comparar-centre-dispersio',5,()=>letter('Les medianes són iguals, però la caixa de B ocupa un interval més llarg en la mateixa escala. Què indica? A: B té més casos; B: la meitat central de B està més dispersa; C: B té mitjana més alta; D: B té tots els valors iguals.','B','L’amplada de la caixa correspon al rang interquartílic.', 'Amb la mateixa escala, una caixa més llarga significa RIQ més gran.')],
      ['rebutjar-mida-deduida',5,()=>letter('Dues caixes tenen la mateixa amplada. Vol dir que les mostres tenen el mateix nombre de dades? A: sí, sempre; B: no, només mostra el mateix RIQ en la mateixa escala; C: sí, si el color coincideix; D: només si la mitjana és zero.','B','La mida visual de la caixa mesura un interval de valors, no el recompte.', 'Els diagrames poden ser iguals amb mostres de mides diferents.')]
    ]),
    task('lectura-critica-dels-eixos',2,'critica',[
      ['eix-truncat',6,()=>letter('En un gràfic de barres es comparen 95 i 100, però l’eix vertical comença a 90. Quin efecte pot tenir? A: la diferència sembla més gran proporcionalment; B: la diferència real esdevé 90; C: elimina el biaix; D: transforma els valors en percentatges.','A','Truncar l’origen augmenta el contrast visual de les longituds.', 'Les dades segueixen sent 95 i 100, però l’aparença pot exagerar la diferència.')],
      ['escales-no-comunes',6,()=>letter('Dos gràfics fan servir longituds visuals semblants però escales verticals diferents. Què cal fer per comparar? A: comparar només els colors; B: llegir els valors amb les escales de cada gràfic; C: suposar que les alçades són iguals; D: multiplicar sempre per dos.','B','La mateixa alçada en píxels pot representar valors diferents.', 'Pots refer els gràfics amb una escala comuna o llegir directament els números.')],
      ['eix-sense-unitats',6,()=>letter('Un gràfic mostra un augment de 4 a 8 a l’eix vertical, però no hi ha unitats. Què és prudent dir? A: són 4 kg més; B: són 4 persones més; C: el valor representat augmenta, però no podem afirmar la unitat; D: no hi ha cap canvi.','C','Separa la tendència de la magnitud que falta etiquetar.', 'Cal identificar què mesura l’eix abans d’interpretar l’augment físicament.')]
    ])
  ];
  root.MIEstocasticMasteryGrafics3r3ESO=bank(tasks);
})(window);
