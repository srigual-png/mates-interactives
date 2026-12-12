/* Pràctica de 4t, separada del banc dels exàmens. */
(function(root){
  'use strict';
  const topicId='intervals4t',key='mi.4eso.numeric.intervals4t.domini.v1';
  const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/−/g,'-').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/\s+/g,'').replace(/;(?![^[]*\[)/g,',');
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  function family(id,level,familyAnchor,hint,rows){
    return {id,family:id,level,cases:rows.map(([variant,question,correct,wrong,guide,explain,alternatives=[]])=>({
      id:variant,make:()=>{
        const accepted=new Set([correct,...alternatives].map(norm));
        return {topicId,course:'4t',type:id,familyAnchor,allowOpen:true,question,correct,options:shuffle([correct,...wrong]),guide:[guide],solution:[explain],openHint:hint,coverageOpenCheck:value=>accepted.has(norm(value))};
      }
    }))};
  }
  const int='Escriu l’interval amb parèntesis o claudàtors; usa ∞ si cal.';
  const exp='Escriu la desigualtat; pots usar <= o >=.';
  const num='Escriu només el nombre.';
  const tasks=[
    family('desigualtat-a-interval',1,'notacio',int,[
      ['obert','Escriu en forma d’interval el conjunt −4 &lt; x &lt; 2.','(−4, 2)',['[−4, 2]','[−4, 2)','(−4, 2]'],'Cap desigualtat és inclusiva.','Ni −4 ni 2 formen part del conjunt: els dos extrems són oberts.'],
      ['semiobert','Un sensor funciona quan −2 ≤ T &lt; 5. Quin és l’interval de temperatures?','[−2, 5)',['(−2, 5)','(−2, 5]','[−2, 5]'],'Comprova si cadascun dels dos valors límit està permès.','−2 està inclòs i porta claudàtor; 5 està exclòs i porta parèntesi.'],
      ['sense-sostre','Un ascensor admet com a mínim 0 kg de càrrega. Si només apliquem aquesta condició, quin interval queda?','[0, ∞)',['(0, ∞)','(−∞, 0]','(−∞, 0)'],'«Com a mínim» inclou el valor indicat.','La càrrega pot ser zero o superior; l’infinit no s’inclou.',['[0,+∞)']]
    ]),
    family('interval-a-desigualtat',1,'simbols',exp,[
      ['tancat','Escriu una desigualtat doble equivalent a [−3, 5].','−3 ≤ x ≤ 5',['−3 < x < 5','−3 < x ≤ 5','−3 ≤ x < 5'],'Els dos claudàtors indiquen inclusió.','x pot ser −3, 5 o qualsevol valor que hi hagi entremig.',['5≥x≥−3']],
      ['cota-superior','Descriu (−∞, 4) amb una desigualtat en x.','x < 4',['x ≤ 4','x > 4','x ≥ 4'],'El conjunt s’estén cap als nombres més petits.','4 queda fora i tots els nombres menors que 4 hi pertanyen.',['4>x']],
      ['cota-inferior','Descriu [−6, ∞) amb una desigualtat en x.','x ≥ −6',['x > −6','x < −6','x ≤ −6'],'El conjunt inclou −6 i creix cap a la dreta.','−6 és el mínim i admetem tots els valors superiors.',['−6≤x']]
    ]),
    family('pertinenca',1,'pertinenca',num,[
      ['extrems','Quin d’aquests extrems pertany a (−2, 6]? Pren com a candidats −2, 6, −6 i 2 i tria només un extrem inclòs.','6',['−2','−6','2'],'Els dos extrems són −2 i 6; mira el símbol de cadascun.','6 és l’extrem amb claudàtor. El 2 és interior, no un extrem.'],
      ['interior','D’entre −5, −1, 0 i 3, quin nombre pertany a (−5, 0)?','−1',['−5','0','3'],'Descarta els límits oberts i els valors de fora.','−1 és estrictament entre −5 i 0.'],
      ['semirecta','D’entre −3, 0, 3 i 5, quin nombre NO pertany a (−∞, 5)?','5',['−3','0','3'],'El límit superior només compta si l’extrem és tancat.','Tots els candidats menys 5 són estrictament menors que 5.']
    ]),
    family('recta',2,'recta',int,[
      ['de-recta','En una recta, hi ha un punt ple a −1 i un punt buit a 3. Només s’ha pintat el segment entre els dos punts. Quin interval s’hi representa?','[−1, 3)',['(−1, 3]','(−1, 3)','[−1, 3]'],'Punt ple vol dir inclòs i punt buit vol dir exclòs.','El punt −1 entra; el punt 3 no entra.'],
      ['orientacio','A la recta, el traç comença amb un cercle buit a −2 i continua cap a l’esquerra sense límit. Quin interval queda?','(−∞, −2)',['(−∞, −2]','(−2, ∞)','[−2, ∞)'],'Cap a l’esquerra vol dir valors menors.','Prenem els valors menors que −2, però no el mateix −2.'],
      ['reconstruccio','S’ha de pintar una semirecta cap a la dreta. El mínim admès és la solució de x + 3 = 1 i es marca amb punt ple. Quin interval en resulta?','[−2, ∞)',['(−2, ∞)','(−∞, −2]','[2, ∞)'],'Troba primer el mínim i interpreta el sentit de la fletxa.','x = 1 − 3 = −2. Com que el punt és ple, es representa amb claudàtor.',['[−2,+∞)']]
    ]),
    family('pertinenca-irracional',2,'irracionals','Escriu el nombre tal com es presenta, o la seva forma exacta equivalent.',[
      ['acotar-arrel','Quin dels nombres √3, √5, √10 i √16 és dins de (2, 3)?','√5',['√3','√10','√16'],'Compara els radicands amb 2² i 3².','Només 5 està estrictament entre 4 i 9.',['sqrt(5)']],
      ['arrel-negativa','Quin valor pertany a [−4, −3): −√16, −√9, −√17 o √10?','−√16',['−√9','−√17','√10'],'Calcula els quadrats exactes i recorda que el signe negatiu inverteix l’ordre.','−√16 = −4, extrem inclòs. −√9 = −3, extrem exclòs; −√17 és menor que −4 i √10 és positiu.',['−4','-sqrt(16)']],
      ['irracional-pi','Amb π ≈ 3,1416, quin dels nombres π, √10, 22/7 i 3,13 pertany a (3,14; 3,142)?','π',['√10','22/7','3,13'],'Compara decimals amb prou precisió.','3,14 < π < 3,142. √10 ≈ 3,1623, 22/7 ≈ 3,142857 i 3,13 és inferior a 3,14.',['pi']]
    ]),
    family('combinar-condicions',2,'exemples',int,[
      ['ambdues-condicions','Un líquid s’ha de mantenir per sobre de −3 °C i no pot superar els 4 °C. Escriu l’interval que compleix les dues condicions.','(−3, 4]',['[−3, 4]','(−3, 4)','[−3, 4)'],'«Per sobre de» exclou; «no pot superar» inclou.','−3 queda fora i 4 s’hi inclou; les temperatures intermèdies també hi entren.'],
      ['restriccio-afegida','Un sensor accepta [−2, 8). El mode nocturn exigeix també x ≤ 3. Quin interval permet el mode nocturn?','[−2, 3]',['[−2, 8)','(−2, 3]','[−2, 3)'],'Queda’t només amb els valors admesos per les dues regles.','La restricció x ≤ 3 redueix l’extrem superior a 3, que s’inclou. El −2 encara hi pertany.'],
      ['rang-des-dos-limits','Una màquina només pot operar en (−2, 7]. La peça demana que la mesura x sigui superior a 1. Quin interval és possible?','(1, 7]',['[1, 7]','(−2, 7]','(1, 7)'],'Primera condició: fins a 7 inclòs. Segona: més que 1.','El límit inferior passa a 1, que queda exclòs. L’extrem 7 es manté inclòs.']
    ])
  ];
  root.MINumericIntervalsMastery4ESO=Object.freeze({tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
