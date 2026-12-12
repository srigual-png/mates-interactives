(function(root){
  'use strict';
  const {task,bank,r,f,num,letter}=root.MIEstocastic3ESO.course('dispersio3r');
  const tasks=[
    task('rang',1,'rang',[
      ['extrems-desordenats',1,()=>{const a=r(2,8),d=r(6,11);return num(`Quin rang tenen ${a+3}, ${a+d}, ${a+1} i ${a}?`,d,[a+d,a,a+d-1],'Identifica mínim i màxim i resta’ls.',`${a+d}−${a}=${d}.`);}],
      ['extrem-negatiu',1,()=>{const a=r(2,8),b=r(3,10);return num(`Quin rang tenen −${a}, 0, 1 i ${b}?`,a+b,[b-a,-a,b],'Resta el mínim negatiu del màxim.',`${b}−(−${a})=${a+b}.`);}],
      ['recuperar-maxim',1,()=>{const a=r(2,8),d=r(6,11);return num(`El mínim és ${a} i el rang és ${d}. Quin és el màxim?`,a+d,[a-d,d,a],'Suma el rang al mínim.',`${a}+${d}=${a+d}.`);}]
    ]),
    task('desviacio-per-dada',1,'desviacions',[
      ['desviacio-signada-negativa',2,()=>{const a=r(10,20),d=r(2,6);return num(`La mitjana és ${a}. Quina desviació signada (dada menys mitjana) té el valor ${a-d}?`,-d,[d,0,a-d],'Resta la mitjana de la dada, conservant el signe.',`${a-d}−${a}=−${d}.`);}],
      ['desviacio-signada-positiva',2,()=>{const a=r(10,20),d=r(2,6);return num(`La mitjana és ${a}. Quina desviació signada té la dada ${a+d}?`,d,[-d,0,a+d],'La dada queda per damunt de la mitjana.',`${a+d}−${a}=${d}.`);}],
      ['quadrar-desviacio',2,()=>{const a=r(10,20),d=r(2,6);return num(`La dada ${a-d} s’allunya de la mitjana ${a}. Quant val el quadrat de la seva desviació?`,d*d,[-d*d,d,2*d],'Eleva al quadrat la diferència, també si és negativa.',`(−${d})²=${d*d}.`);}]
    ]),
    task('variancia-i-unitats',1,'variancia',[
      ['mitjana-de-quadrats',3,()=>{const a=r(8,15),d=r(2,6);return num(`Les dades són ${a-d} i ${a+d}, amb mitjana ${a}. Quina és la variància poblacional (dividint entre 2)?`,d*d,[2*d*d,d,0],'Les dues desviacions tenen el mateix quadrat.',`(${d*d}+${d*d})/2=${d*d}.`);}],
      ['dades-repetides',3,()=>letter('Totes les dades valen exactament 8. Quina variància tenen? A: 0; B: 8; C: 64; D: depèn del nombre de dades.','A','Totes les desviacions respecte de la mitjana són zero.','La mitjana dels quadrats nuls és 0.')],
      ['unitat-variancia',3,()=>letter('Si les dades són longituds expressades en metres, quina unitat té la variància? A: m; B: m²; C: m³; D: cap.','B','La variància és la mitjana dels quadrats de desviacions.', 'Quadrar metres dona m².')]
    ]),
    task('desviacio-tipica-i-transformacions',2,'transformacions',[
      ['arrel-de-variancia',4,()=>{const a=r(2,7);return num(`Si la variància és ${a*a}, quant val la desviació típica?`,a,[a*a,2*a,a*a/2],'La desviació típica és l’arrel quadrada de la variància.',`√${a*a} = ${a}.`);}],
      ['sumar-constant',4,()=>letter('A totes les dades hi sumem 20. Què passa amb la desviació típica? A: puja 20; B: baixa 20; C: queda igual; D: es multiplica per 20.','C','Es desplacen totes les dades i la mitjana en la mateixa quantitat.', 'Les distàncies de les dades a la mitjana no canvien.')],
      ['multiplicar-escala',4,()=>{const a=r(2,7),k=r(2,5);return num(`La desviació típica és ${a}. Multipliquem totes les dades per ${k}. Quina és la nova desviació típica?`,a*k,[a+k,a*k*k,a],'Cada distància a la mitjana s’escala pel mateix factor.',`${a} · ${k} = ${a*k}.`);}]
    ]),
    task('calcular-variancia-ponderada',2,'frequencies',[
      ['frequencies-iguals',5,()=>{const a=r(6,12),d=r(2,6);return num(`Les dades tenen tres valors: ${a-d} apareix 1 cop, ${a} apareix 2 cops i ${a+d} apareix 1 cop. Quina és la variància poblacional?`,d*d/2,[d*d,2*d*d,d],'El terme del mig té desviació zero; són quatre dades en total.',`(${d*d}+0+0+${d*d})/4=${f(d*d/2)}.`);}],
      ['repeticio-dels-extrems',5,()=>{const a=r(6,12),d=r(2,6);return num(`Les dades són ${a-d}, ${a-d}, ${a+d}, ${a+d}. Quina és la variància poblacional?`,d*d,[4*d*d,2*d*d,d],'Cada desviació absoluta és d i el divisor és 4.',`4·${d*d}/4=${d*d}.`);}],
      ['divisor-compta-observacions',5,()=>letter('Dues modalitats tenen freqüències 3 i 7. Quan calcules la variància poblacional ponderada, per quin nombre divideixes la suma ponderada? A: 2; B: 3; C: 7; D: 10.','D','El nombre de dades és la suma de les freqüències.', 'N = 3 + 7 = 10.')]
    ]),
    task('comparar-dispersio-relativa',2,'cv',[
      ['coeficient-en-percentatge',6,()=>{const p=r(2,8),a=r(2,5)*100;return num(`Si la mitjana és ${a} i la desviació típica ${a*p/100}, quin és el coeficient de variació en percentatge? Escriu el nombre sense %.`,p,[p/100,100-p,p*10],'Divideix la desviació típica per la mitjana i multiplica per 100.',`(${a*p/100}/${a})·100=${p}%.`);}],
      ['comparar-amb-mitjanes-distintes',6,()=>letter('A té mitjana 20 i desviació típica 4. B té mitjana 100 i desviació típica 10. Quin és menys dispers en proporció a la seva mitjana? A: A; B: B; C: empat; D: no es pot decidir.','B','Compara σ/mitjana, no només σ.', 'A té un 20%; B té un 10%.')],
      ['homogeneitat-mateix-centre',6,()=>letter('Dos grups tenen mitjana 40. A té desviació típica 2 i B en té 8. Quin és més homogeni segons la desviació típica? A: A; B: B; C: empat; D: depèn de l’ordre de les dades.','A','Amb el mateix centre i unitats, menys desviació indica menys dispersió.', 'A té desviacions típiques més petites.')]
    ])
  ];
  root.MIEstocasticMasteryDispersio3r3ESO=bank(tasks);
})(window);
