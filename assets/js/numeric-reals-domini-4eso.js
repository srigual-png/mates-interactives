/* Banc de pràctica: no depèn dels generadors d’examen. */
(function(root){
  'use strict';
  const topicId='reals4t',key='mi.4eso.numeric.reals4t.domini.v1';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/−/g,'-').replace(/\s+/g,'');
  const sets=['ℕ','ℤ','ℚ','Irracionals'];
  const aliases=[['N','naturals','natural'],['Z','enters','enter'],['Q','racionals','racional'],['I','irracional','R\\Q','ℝ\\ℚ']];
  function scramble(a){
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function family(id,level,familyAnchor,rows){
    return {id,family:id,level,cases:rows.map(([variant,question,correct,options,guide,explain,alternatives=[]])=>({
      id:variant,make:()=>{
        const accepted=new Set([correct,...alternatives].map(norm));
        return {topicId,course:'4t',type:id,familyAnchor,allowOpen:true,question,correct,options:scramble(options.slice()),guide:[guide],solution:[explain],openHint:options===sets?'Escriu N, Z, Q o irracional.':'Escriu només el resultat demanat.',coverageOpenCheck:value=>accepted.has(norm(value))};
      }
    }))};
  }
  const klass=(variant,question,i,guide,explain)=>[variant,question,sets[i],sets,guide,explain,aliases[i]];
  const rows=[
    family('classificacio-directa',1,'mapa',[
      klass('enter-negatiu','Quin és el conjunt més petit que conté −17?',1,'Els naturals no són negatius.','−17 és un enter negatiu; també és racional i real.'),
      klass('decimal-exacte','Quin és el conjunt més petit que conté 2,375?',2,'Un decimal exacte es pot escriure com una fracció.','2,375 = 19/8, que no és enter.'),
      klass('decimal-infinit-no-periodic','Un decimal infinit té blocs d’uns separats per grups de zeros cada vegada més llargs, sense cap període. De quin tipus és?',3,'No confonguis un decimal infinit amb un decimal periòdic.','Un decimal infinit no periòdic és irracional.')
    ]),
    family('pertinenca-i-inclusio',1,'pertinenca',[
      ['enter-dins-racionals','Per escriure −9 com a −9/q i demostrar que és racional, quin denominador enter cal?','1',['1','0','9','−1'],'Multiplicar o dividir per 1 no canvia el valor.','−9 = −9/1: el denominador és un enter no nul.'],
      ['cadena-inclusions','Si ja saps que x és un nombre natural, quin dels conjunts Z, Q, R o irracionals és el primer que el conté a la cadena d’inclusions després de N?','ℤ',['ℤ','ℚ','ℝ','Irracionals'],'Ressegueix la cadena de menor a major.','ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. El següent conjunt és ℤ.',aliases[1]],
      ['irracional-i-real','Un nombre és real i no pertany a Q. Com se’n diu?','Irracional',['Natural','Enter','Racional','Irracional'],'Els nombres reals es divideixen en racionals i irracionals.','No és racional, però és real: per definició és irracional.',aliases[3]]
    ]),
    family('reduir-abans-de-classificar',2,'simplificar',[
      klass('arrel-i-fraccio','Quin és el conjunt més petit que conté −√81 ÷ 3?',1,'Calcula l’arrel i simplifica el quocient.','−√81 ÷ 3 = −9 ÷ 3 = −3, un enter no natural.'),
      klass('cancel-lacio-irracionals','Quin és el conjunt més petit que conté (√5 + 6) − √5?',0,'Agrupa els termes amb la mateixa arrel.','√5 − √5 = 0; el resultat és 6, un nombre natural.'),
      klass('quocient-no-enter','Quin és el conjunt més petit que conté √36 ÷ 8?',2,'Simplifica l’arrel abans de decidir.','√36 ÷ 8 = 6/8 = 3/4: és racional però no enter.')
    ]),
    family('propietat-i-contraexemple',2,'operacions',[
      ['suma-pot-ser-racional','L’afirmació «dos irracionals sempre sumen un irracional» és falsa. Què val (√2 + 3) + (−√2)?','3',['3','0','−3','6'],'Agrupa els sumands que es cancel·len.','Els sumands contenen ±√2 i són irracionals, però plegats sumen 3.'],
      ['producte-dos-irracionals','Quin valor dona √7 · √7, i mostra que el producte de dos irracionals pot ser racional?','7',['7','14','49','√7'],'Un radical positiu per si mateix és el seu quadrat.','(√7)² = 7, un nombre natural i racional.'],
      klass('suma-mixta','Quin grup conté 2/5 + √3 si classifiquem el resultat per separat dels racionals?',3,'Si la suma fos racional, restar la fracció també donaria un racional.','Restant 2/5 de la suma obtenim √3, irracional. Per tant, la suma també és irracional.')
    ]),
    family('reconstruccio-amb-condicions',2,'exemples',[
      ['parametre-fraccio','De les opcions 4, 8, 12 i 16, quin numerador k fa que k/6 sigui enter?', '12',['12','4','8','16'],'Busca un múltiple de 6 en la llista.','12/6 = 2. Els altres numeradors no són múltiples de 6.'],
      ['parametre-arrel','De les opcions 5, 6, 8 i 9, quin k fa que √(k + 10) sigui un enter?', '6',['6','5','8','9'],'Suma 10 i busca un quadrat perfecte.','Amb k = 6, k + 10 = 16 i √16 = 4; 15, 18 i 19 no són quadrats perfectes.'],
      ['dos-valors-amb-inclusio','Quin denominador n d’entre 1, 2, 3 i 4 fa que −6/n sigui racional però no enter?', '4',['4','1','2','3'],'Descarta els divisors enters de 6.','−6/4 = −3/2 no és enter. Amb n = 1, 2 o 3 sí que seria enter.']
    ])
  ];
  root.MINumericRealsMastery4ESO=Object.freeze({tasks:rows,create:()=>root.MIPracticeMastery.create(rows,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
