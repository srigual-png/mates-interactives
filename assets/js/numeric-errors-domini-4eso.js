/* Banc de pràctica: no depèn dels generadors d’examen. */
(function(root){
  'use strict';
  const topicId='errors4t',key='mi.4eso.numeric.errors4t.domini.v1';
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
    family('arrodonir-i-truncar',1,'arrodonir',[
      ['redondeig','Arrodoneix 8,264 a les centèsimes.','8,26',['8,26','8,27','8,20','8,30'],'Mira la tercera xifra decimal.','La tercera xifra és 4. Es manté el 6 de les centèsimes.',['8.26']],
      ['truncament','Trunca 17,098 a les dècimes.','17,0',['17,0','17,1','17,09','17,10'],'Truncar és tallar les xifres següents sense augmentar-ne cap.','Conservem una sola xifra decimal: el 0 de les dècimes.',['17.0','17']],
      ['excés','Quin és el menor múltiple de 0,1 que és més gran que 5,91?','6,0',['6,0','5,9','5,92','6,1'],'Tria la primera dècima immediatament superior.','5,91 és entre 5,9 i 6,0. La primera dècima superior és 6,0.',['6.0','6']]
    ]),
    family('error-absolut',1,'absolut',[
      ['aproximacio-inferior','El valor exacte és 8,4 cm i el mesurat és 8,1 cm. Quin és l’error absolut en cm?','0,3',['0,3','−0,3','0,1','0,4'],'Resta les mesures i pren el valor absolut.','|8,1 − 8,4| = 0,3 cm.',['0.3']],
      ['aproximacio-superior','Una longitud de 7,25 m es comunica com a 7,3 m. Quin és l’error absolut en metres?','0,05',['0,05','0,5','0,25','0,3'],'Alinea les xifres decimals.','|7,30 − 7,25| = 0,05 m.',['0.05']],
      ['amb-negatius','Un termòmetre marca −2,6 °C quan la temperatura és −3,1 °C. Quin és l’error absolut en °C?','0,5',['0,5','−0,5','5,7','0,7'],'L’error absolut és la distància entre tots dos nombres.','|−2,6 − (−3,1)| = |0,5| = 0,5 °C.',['0.5']]
    ]),
    family('triar-aproximacio',2,'comparar',[
      ['comparar-a-bandes','El valor exacte és 3,154. Quina aproximació hi és més a prop: 3,13; 3,15; 3,16 o 3,18?','3,15',['3,15','3,13','3,16','3,18'],'Compara sobretot els valors que deixen l’exacte entremig.','Els errors de 3,15 i 3,16 són 0,004 i 0,006. La resta són més lluny.',['3.15']],
      ['mateixa-tolerancia','El valor exacte és 47,2 m i l’error màxim admès és de 0,3 m, inclòs. Quina de les aproximacions 46,8; 47,5; 47,6 o 48 és acceptable?','47,5',['47,5','46,8','47,6','48'],'Comprova la distància de cada resultat a 47,2.','47,5 té error 0,3 m i és vàlid. Les altres diferències superen 0,3 m.',['47.5']],
      ['conversio','El valor exacte és 1,20 m. L’aparell A dona 117 cm i el B, 1,22 m. Quin aparell és més precís en aquesta mesura?','B',['B','A','Empat','No es pot saber'],'Posa tots els valors en centímetres.','El valor exacte és 120 cm. A s’equivoca en 3 cm i B en 2 cm.',['aparell B']]
    ]),
    family('error-relatiu',2,'relatiu',[
      ['percentatge','El valor exacte és 250 g i el mesurat és 245 g. Quin és l’error relatiu en percentatge? Escriu el nombre sense el signe %.','2',['2','5','0,02','20'],'Divideix l’error absolut pel valor exacte i multiplica per 100.','|245 − 250| ÷ 250 · 100 = 2%.',['2%']],
      ['precisio-comparada','A té un error d’1 m en 25 m; B té un error de 2 m en 100 m. Qui té menys error relatiu?','B',['B','A','Empat','No es pot saber'],'Compara 1/25 i 2/100, no només 1 i 2.','A: 4%. B: 2%. B té menys error relatiu.'],
      ['recuperar-error','Una longitud exacta és de 80 cm. El seu error relatiu és del 2,5%. Quin és l’error absolut en cm?','2',['2','0,2','2,5','3,2'],'Converteix el percentatge a decimal i multiplica per la longitud exacta.','80 · 0,025 = 2 cm.']
    ]),
    family('interval-per-arrodoniment',2,'interval',[
      ['centesima-medi','Arrodonint a centèsimes amb la regla de pujar quan la següent xifra és 5, surt 4,25. Quin és el valor mínim compatible?','4,245',['4,245','4,250','4,255','4,240'],'Retrocedeix mitja centèsima des del resultat.','4,25 − 0,005 = 4,245. Des d’aquí s’arrodoneix a 4,25.',['4.245']],
      ['decima-frontera','Arrodonint a dècimes amb la regla de pujar a partir de 5, surt 7,2. Quin dels valors 7,149; 7,150; 7,250 i 7,251 hi és compatible?','7,150',['7,150','7,149','7,250','7,251'],'Comprova les dues fronteres: 7,15 i 7,25.','7,15 s’arrodoneix a 7,2. 7,149 dona 7,1 i 7,25 i més donen 7,3.',['7.150','7.15','7,15']],
      ['reconstruccio-amb-unitat','Una llargada s’ha arrodonit al mig metre més proper i el resultat és 2,5 m. Si els empats s’arrodoneixen cap amunt, quin és el valor mínim compatible?','2,25',['2,25','2,00','2,50','2,75'],'La frontera inferior queda a mig pas de 0,5 m.','2,5 − 0,25 = 2,25 m; aquest valor queda inclòs.',['2.25']]
    ])
  ];
  root.MINumericErrorsMastery4ESO=Object.freeze({tasks:rows,create:()=>root.MIPracticeMastery.create(rows,{key}),restart(){root.MIPracticeMastery.clear(key);return this.create();}});
})(window);
