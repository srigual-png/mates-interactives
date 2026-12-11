/* Estimació, precisió i error de Mesura de 2n: nuclis didàctics revisats, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.estimacio.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'estimacio',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²³%]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=t===7?[v*100,v/10,v*2,v*10]:u==='%'?[v/100,v*2,v/2,v*10]:[v+1,v+2,v*10,v/10,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,type,make],index)=>[id,()=>{
      const a=r(2,7),b=r(11,26),d=r(3,6);
      const [q,v,u,g]=make(a,b,d);
      return num(type,q,v,u,g,g,{index,id,a,b,d},anchor);
    }])));
  }
  function choices(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,type,q,opts,i,g])=>[id,()=>choice(type,q,opts,i,g,g,{id},anchor)])));
  }
  choices('estimar-magnitud',1,'estimacio',[
    ['llargada-boli',1,'Quina longitud és raonable per a un bolígraf escolar?',['15 cm','15 mm','15 m','15 km'],0,'Compara amb referents coneguts: un bolígraf sol fer aproximadament un pam.'],
    ['ordre-de-magnitud',2,'Una sala fa uns 4 metres d’ample i uns 5 metres de llarg. Quin ordre de magnitud té la seva superfície en metres quadrats?',['Dècimes','Desenes','Centenes','Milers'],1,'Un rectangle de 4 m per 5 m fa uns 20 m²: unes desenes.'],
    ['capacitat-ampolla',3,'Quina capacitat és versemblant per a una ampolla d’aigua individual per portar a classe?',['0,5 ml','50 L','500 ml','500 L'],2,'Mig litre, o 500 ml, és una capacitat habitual per a una ampolla individual.']
  ]);
  choices('mesurar-amb-criteri',1,'instrument',[
    ['eina-taula',4,'Quin instrument et permet mesurar l’amplada d’una taula amb precisió d’1 cm?',['Un cronòmetre','Una cinta mètrica graduada en mil·límetres','Un termòmetre','Una balança de cuina'],1,'Cal mesurar longitud i poder llegir divisions d’1 cm o menors.'],
    ['eina-liquid',4,'Quina eina permet mesurar directament 37 ml d’aigua amb divisions d’1 ml?',['Un regle','Una gerra marcada cada 100 ml','Una proveta graduada cada 1 ml','Un termòmetre'],2,'Una proveta amb divisions d’1 ml mesura volum amb la resolució demanada.'],
    ['precisio-regle',11,'Quin resultat no afirma una precisió superior a la d’un regle amb divisions de 0,1 cm, si la vora coincideix amb la marca de 12,4 cm?',['12,4 cm','12,43 cm','12,401 cm','124,23 mm'],0,'Amb divisions de 0,1 cm i sense interpolar, informa una xifra decimal en centímetres.']
  ]);
  group('arrodonir-lectura',1,'arrodoniment',[
    ['a-decimes',16,(a,b,d)=>['Arrodoneix '+a+','+d+'7 m a les dècimes.',a+(d+1)/10,'m','Mira les centèsimes: el 7 fa pujar una dècima.']],
    ['a-unitats',5,(a,b,d)=>['Arrodoneix '+b+','+d+' kg a la unitat més propera.',b+(d>=5?1:0),'kg','Amb cinc dècimes o més, arrodoneix a la unitat superior.']],
    ['a-centesimes',5,(a,b,d)=>['Arrodoneix '+a+',2'+d+'3 L a les centèsimes.',a+0.2+d/100,'L','El 3 de les mil·lèsimes no fa pujar la centèsima.']]
  ]);
  group('calcular-error-absolut',1,'absolut',[
    ['lectura-per-sobre',6,(a,b)=>['La lectura és '+(b+a)+' cm i el valor de referència és '+b+' cm. Quin error absolut hi ha?',a,'cm','Resta el valor de referència de la lectura i pren el valor absolut.']],
    ['lectura-per-sota',6,(a,b)=>['La lectura és '+(b-a)+' kg i el valor de referència és '+b+' kg. Quin error absolut hi ha?',a,'kg','L’error absolut és la distància entre els valors, mai negativa.']],
    ['corregir-suma',18,(a,b)=>['La lectura és '+(b+a)+' cm i la referència '+b+' cm. Una alumna obté '+(2*b+a)+' cm d’error sumant-los. Quin és l’error absolut correcte?',a,'cm','No sumis: calcula quant se separa la lectura de la referència.']]
  ]);
  group('marge-maxim',1,'arrodoniment',[
    ['pas-deu',10,(a,b)=>['S’arrodoneix una distància a la desena de metres més propera. Quin és el màxim error absolut introduït?',5,'m','La meitat del pas de 10 m és 5 m.']],
    ['pas-decima',10,(a,b)=>['S’arrodoneix una longitud a la dècima de metre més propera. Quin error absolut màxim s’introdueix?',0.05,'m','Calcula la meitat de 0,1 m.']],
    ['pas-determinant',10,(a,b)=>['Una màquina mostra una massa arrodonida a la marca de 2 kg més propera. Quin és l’error màxim degut a aquest arrodoniment?',1,'kg','La separació entre marques és 2 kg. El marge màxim és mig pas.']]
  ]);
  choices('comparar-lectures',1,'comparar',[
    ['coherencia-unitats',14,'Un regle indica 30 cm per al costat curt d’una cartolina. Algú ho copia com 30 m. Quin diagnòstic és correcte?',['Té el mateix valor','La còpia és 100 cops més gran','La còpia és 10 cops més petita','La unitat no canvia el valor'],1,'Expressa les dues mesures en centímetres: 30 m són 3.000 cm.'],
    ['entre-dos-costats',17,'La referència és 40 cm. A mesura 37 cm i B mesura 42 cm. Qui s’acosta més?',['A: s’hi acosta per baix','S’hi acosten igual','B: l’error absolut és de 2 cm','No es pot saber'],2,'Calcula quant se separa cada lectura de 40 cm: 3 cm per a A i 2 cm per a B.'],
    ['errors-iguals',17,'A registra 23 kg i B en registra 27. La referència és 25 kg. Com són els seus errors absoluts?',['El d’A és més petit','El de B és zero','El de B és més gran','Són iguals'],3,'Les lectures queden a la mateixa distància de 25 kg encara que l’una sigui inferior i l’altra superior.']
  ]);
  group('mitjana-lectures',1,'exemples',[
    ['dues-lectures',15,(a,b)=>['Dues mesures són '+(b-a)+' cm i '+(b+a+2)+' cm. Quina és la mitjana?',b+1,'cm','Suma les dues lectures i divideix per dos.']],
    ['tres-lectures',15,(a,b)=>['Tres mesures són '+(b-a)+' cm, '+b+' cm i '+(b+a+3)+' cm. Quina és la mitjana?',b+1,'cm','Suma les tres lectures i divideix la suma per tres.']],
    ['lectura-perduda',15,(a,b)=>['La mitjana de tres mesures és '+b+' cm. Dues lectures són '+(b-a)+' cm i '+(b+2)+' cm. Quina és la tercera?',b+a-2,'cm','Multiplica la mitjana per tres i resta les dues lectures conegudes.']]
  ]);
  group('error-relatiu-decimal',2,'relatiu',[
    ['referencia-menor-lectura',7,(a,b)=>['La longitud de referència és 50 cm i el regle marca '+(50+2*a)+' cm. Quin és l’error relatiu decimal?',2*a/50,'','Calcula l’error absolut i divideix per 50, el valor de referència.']],
    ['referencia-major-lectura',7,(a,b)=>['El valor de referència és 200 g i la balança marca '+(200-2*a)+' g. Quin és l’error relatiu decimal?',a/100,'','Divideix la distància a la referència entre 200, no entre la lectura.']],
    ['deduir-referencia-relativa',7,(a,b)=>['Un objecte de 0,5 m de longitud real es mesura en '+(50+a)+' cm. Quin és l’error relatiu decimal?',a/50,'','Passa els 0,5 m a centímetres abans de comparar i dividir.']]
  ]);
  group('error-en-percentatge',2,'relatiu',[
    ['lectura-i-referencia',8,(a,b)=>['La referència és 250 g i s’obtenen '+(250+5*a)+' g. Quin percentatge d’error hi ha?',2*a,'%','Calcula 100 × error absolut / referència.']],
    ['error-absolut-donat',13,(a,b)=>['L’error absolut és '+a+' g i la massa de referència és 50 g. Quin percentatge d’error representa?',2*a,'%','Divideix l’error absolut per la referència i multiplica per 100.']],
    ['unitats-diferents',13,(a,b)=>['L’error absolut és '+2*a+' cm i la longitud de referència és de 2 m. Quin percentatge d’error representa?',a,'%','Converteix 2 m a 200 cm abans de dividir i convertir a percentatge.']]
  ]);
  choices('comparar-errors-relatius',2,'comparar',[
    ['mateix-error-absolut',9,'A s’equivoca 2 cm en una referència de 20 cm i B s’equivoca 2 cm en una referència de 50 cm. Qui té l’error relatiu més petit?',['A','B','Tenen el mateix error relatiu','Falten dades'],1,'Amb el mateix error absolut, la referència més gran dona una proporció més petita.'],
    ['error-absolut-enganyos',9,'A s’equivoca 3 g sobre 30 g; B, 5 g sobre 100 g. Qui s’equivoca menys en proporció?',['A: fa un error de 3 g','Tots dos igual','B: el seu error és del 5%','No es poden comparar referències diferents'],2,'A té un 10% d’error i B en té un 5%.'],
    ['proporcions-iguals',9,'A s’equivoca 4 cm sobre 80 cm; B, 2 cm sobre 40 cm. Com es comparen els errors relatius?',['A és millor','B és millor','Depèn de si els errors són per excés','Són iguals'],3,'Tant 4/80 com 2/40 valen 0,05.']
  ]);
  choices('interval-compatible',2,'arrodoniment',[
    ['interval-unitat',12,'Hem obtingut 14 cm arrodonint a la unitat més propera. En cas d’empat es tria el valor superior. Quin interval és compatible?',['[13,5; 14,5)','(13,5; 14,5]','[13; 15)','[14; 14,5)'],0,'13,5 s’arrodoneix a 14 i s’inclou. 14,5 passa a 15 i s’exclou.'],
    ['extrem-superior-decima',12,'Una lectura arrodonida a les dècimes és 2,3 m. En cas d’empat es tria el valor superior. Quina mesura NO és compatible?',['2,25 m','2,3 m','2,34 m','2,35 m'],3,'2,35 m és el límit superior i s’arrodoneix a 2,4 m.'],
    ['extrem-inferior-desena',12,'Una distància arrodonida a desenes és 80 m. En cas d’empat es tria la desena superior. Quina és la distància mínima compatible?',['70 m','75 m','79 m','80 m'],1,'75 m és a mig camí de 70 i 80; es tria 80 i l’extrem és inclòs.']
  ]);
  root.MIMesuraMasteryEstimacio2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
