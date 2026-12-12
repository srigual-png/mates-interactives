/* Banc de pràctica: no depèn dels generadors d’examen. */
(function(root){
  'use strict';
  const topicId='irracionals4t',key='mi.4eso.numeric.irracionals4t.domini.v1';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/−/g,'-').replace(/\s+/g,'');
  function scramble(a){
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function family(id,level,familyAnchor,rows){
    return {id,family:id,level,cases:rows.map(([variant,question,correct,options,guide,explain,alternatives=[]])=>({
      id:variant,make:()=>{
        const accepted=new Set([correct,...alternatives].map(norm));
        return {topicId,course:'4t',type:id,familyAnchor,allowOpen:true,question,correct,options:scramble(options.slice()),guide:[guide],solution:[explain],openHint:'Escriu només el resultat demanat.',coverageOpenCheck:value=>accepted.has(norm(value))};
      }
    }))};
  }
  const rows=[
    family('valor-exacte',1,'exacte',[
      ['diagonal-unitaria','Quina és la longitud exacta de la diagonal d’un quadrat de costat 1 cm?','√2',['√2','1,41','2','1'],'Eleva al quadrat i suma els dos catets.','La diagonal compleix d² = 1² + 1² = 2. La seva longitud exacta és √2.',['sqrt(2)']],
      ['cercle','Quin és el perímetre exacte d’un cercle de radi 1 cm?','2π',['2π','6,28','π','3,14'],'Fórmula de perímetre: 2πr.','Amb r = 1, el valor exacte és 2π; 6,28 n’és una aproximació.',['2pi','2·π','2*π']],
      ['radical-amb-factor','Quin valor exacte representa √12 un cop simplificat?','2√3',['2√3','3,46','3√2','6'],'Descompon 12 = 4 · 3.','√12 = √4 · √3 = 2√3.',['2sqrt(3)','2·√3','2*√3']]
    ]),
    family('acotacio-entera',1,'acotar',[
      ['cota-inferior','Quin és l’enter més gran estrictament menor que √27?','5',['5','4','6','27'],'Busca els dos quadrats perfectes que envolten 27.','25 < 27 < 36, per tant 5 < √27 < 6.'],
      ['cota-superior','Quin és l’enter més petit estrictament major que √13?','4',['4','3','5','13'],'Busca el primer quadrat perfecte superior a 13.','9 < 13 < 16 i 3 < √13 < 4.'],
      ['triar-radicand','Quina de les arrels √15, √25, √32 i √36 queda estrictament entre 5 i 6?','√32',['√32','√15','√25','√36'],'Els radicands han de ser estrictament entre 25 i 36.','El 32 és l’únic entre 25 i 36.',['sqrt(32)','4√2','4sqrt(2)']]
    ]),
    family('comparar-positius',1,'comparar',[
      ['arrels-positives','Quin nombre és més gran: √13 o √11?','√13',['√13','√11','Són iguals','No es pot saber'],'L’arrel quadrada conserva l’ordre dels radicands positius.','13 és més gran que 11; per tant √13 és més gran.',['sqrt(13)']],
      ['arrel-i-enter','Quin nombre és més gran: √48 o 7?','7',['7','√48','Són iguals','No es pot saber'],'Compara 48 amb 7².','48 < 49: √48 < 7.'],
      ['arrel-i-decimal','Quin és més petit: 2,8 o √8?','2,8',['2,8','√8','Són iguals','No es pot saber'],'Eleva al quadrat el decimal abans de comparar.','2,8² = 7,84 < 8, així que 2,8 < √8.',['2.8']]
    ]),
    family('comparacio-negatius',2,'comparar',[
      ['canvi-de-signe','Quin és el nombre més gran entre −√7, −√8, −√10 i −√13?','−√7',['−√7','−√8','−√10','−√13'],'Multiplicar per −1 inverteix l’ordre.','√7 és l’arrel positiva més petita; el seu oposat és el més gran.',['-sqrt(7)']],
      ['ordre-mixt','D’entre −√11, −3,5, −3 i 0, quin és el nombre més petit?','−3,5',['−3,5','−√11','−3','0'],'Compara primer 3,5² amb 11.','3,5² = 12,25 > 11, per tant −3,5 < −√11 < −3 < 0.',['-3.5']],
      ['distancia-des-de-negatiu','Des de −√8, camines cap a la dreta fins a −2. Quina distància recorres?','√8 − 2',['√8 − 2','2 − √8','√8 + 2','−2 − √8'],'Resta la coordenada d’origen a la final.','−2 − (−√8) = √8 − 2.',['sqrt(8)-2','2√2-2','2sqrt(2)-2']]
    ]),
    family('refinar-aproximacio',2,'refinar',[
      ['decima','Arrodoneix √5 a una dècima. Pista de dades: 2,2² = 4,84; 2,25² = 5,0625; 2,3² = 5,29.','2,2',['2,2','2,3','2,25','2,0'],'Compara 5 amb el quadrat del punt mitjà 2,25.','√5 queda entre 2,2 i 2,25, així que l’arrodoniment és 2,2.',['2.2']],
      ['cota-centesima','6,24² = 38,9376 i 6,25² = 39,0625. Quin és el truncament a centèsimes de √39?','6,24',['6,24','6,25','6,2','6,26'],'Truncar és conservar les xifres sense arrodonir.','6,24 < √39 < 6,25: a centèsimes, truncar dona 6,24.',['6.24']],
      ['distancia-amb-cota','Sabem que 1,4142 < √2 < 1,4143. Quina és l’aproximació de 2√2 a les centèsimes, arrodonida?','2,83',['2,83','2,82','2,84','2,80'],'Multiplica tots dos límits i arrodoneix el resultat.','2,8284 < 2√2 < 2,8286. Tots els valors d’aquest interval s’arrodoneixen a 2,83.',['2.83']]
    ]),
    family('model-i-posicio',2,'geometria',[
      ['diagonal-rectangle','La diagonal d’un rectangle de costats 2 cm i 3 cm es marca a la recta des de zero. Entre quins enters consecutius cau? Escriu el menor dels dos.','3',['3','2','4','5'],'Calcula el quadrat de la diagonal i després acota.','d² = 4 + 9 = 13 i 9 < 13 < 16. Per tant 3 < d < 4.'],
      ['trasllat','Des de 2, et mous √3 unitats cap a l’esquerra. Quin dels valors següents és el més proper al punt final: −1; 0; 1; 2?','0',['0','−1','1','2'],'Acota √3 entre 1,5 i 2 abans de restar.','Com que 1,5 < √3 < 2, tenim 0 < 2 − √3 < 0,5. El més proper és 0.'],
      ['perimetre','Un triangle rectangle té catets d’1 cm i 2 cm. Entre quins enters consecutius cau el seu perímetre? Escriu el menor dels dos.','5',['5','4','6','3'],'Suma els dos catets a la hipotenusa exacta.','El perímetre és 3 + √5. Com que 2 < √5 < 3, queda entre 5 i 6.']
    ])
  ];
  root.MINumericIrracionalsMastery4ESO=Object.freeze({tasks:rows,create:()=>root.MIPracticeMastery.create(rows,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
