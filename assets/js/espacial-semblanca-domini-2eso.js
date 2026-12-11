/* Semblança i congruència de 2n: nuclis didàctics provisionals, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.semblanca.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'semblanca',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²³%°]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=u==='°'?[180-v,90-v,v+10,2*v,v+20]:v<1?[1/v,1-v,1+v,v/2]:[v+1,v+2,v*2,v/2,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(3,6),b=r(7,10),k=[2,2.5,4][r(0,2)];
      const [q,v,u,g]=make(a,b,k);
      return num(t,q,v,u,g,g,{id,a,b,k},anchor);
    }])));
  }
  function choices(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  group('trobar-rao-amb-sentit',1,'rao',[
    ['de-menor-a-major',2,(a,b,k)=>['Un costat passa de '+a+' cm a '+dec(a*k)+' cm. Quina és la raó de l’original a la còpia ampliada? Escriu-la en decimal.',k,'','Divideix la longitud final per la inicial.']],
    ['de-major-a-menor',3,(a,b,k)=>['Un costat fa '+dec(a*k)+' cm en la figura gran i '+a+' cm en la petita. Quina és la raó de la gran a la petita? Escriu-la en decimal.',1/k,'','Divideix la mida de destí (petita) per la d’origen (gran).']],
    ['rao-unitats-diferents',2,(a,b,k)=>['El mateix costat fa '+10*a+' mm a l’original i '+dec(a*k)+' cm a l’ampliació. Quina és la raó d’ampliació, en decimal?',k,'','Expressa les dues mides en centímetres abans de dividir.']]
  ]);
  group('igualtat-angles',1,'que-vol-dir',[
    ['vèrtex-explicit',6,a=>['Dos triangles són semblants i el vèrtex A correspon a D. Si l’angle A mesura '+10*a+'°, quant mesura l’angle D?',10*a,'°','Els angles corresponents es conserven.']],
    ['llegir-ordre',6,a=>['Els triangles ABC i DEF són semblants, amb vèrtexs corresponents en el mateix ordre. Si l’angle E mesura '+10*a+'°, quant mesura l’angle B?',10*a,'°','B i E són els segons vèrtexs: es corresponen.']],
    ['ignorar-rao',6,(a,b,k)=>['Una figura s’amplia per una raó '+dec(k)+'. Un angle de l’original mesura '+10*a+'°. Quant fa el mateix angle a la còpia?',10*a,'°','La raó multiplica les longituds, no els angles.']]
  ]);
  choices('propietats-congruencia',1,'congruencia',[
    ['posicio-i-mida',7,'Dues figures tenen exactament la mateixa forma i mida. Una està en una altra posició. Quina afirmació és correcta?',['Són congruents','No es poden comparar','No poden ser congruents','La mida ha de ser diferent'],0,'Una altra posició no canvia la forma ni la mida.'],
    ['mateixa-forma-mida-diferent',8,'La còpia d’una figura manté els angles i duplica totes les longituds. Quina relació tenen?',['Són congruents','Són semblants però no congruents','No són semblants','Tenen el mateix perímetre'],1,'La forma es conserva, però la mida canvia.'],
    ['implicacio',8,'Si dues figures són congruents, quina afirmació sobre la semblança és certa?',['No són semblants','Només són semblants si són triangles','Són semblants amb raó 1','Són semblants amb raó 2'],2,'La congruència correspon a una semblança amb la mateixa mida.']
  ]);
  group('perimetre-i-rao',1,'rao',[
    ['perimetre-ampliat',10,(a,b,k)=>['Una figura té perímetre '+a*b+' cm. La seva còpia té raó d’ampliació '+dec(k)+'. Quin perímetre té la còpia?',a*b*k,'cm','Multiplica el perímetre per la raó lineal.']],
    ['perimetre-petit',10,(a,b,k)=>['La figura ampliada té perímetre '+dec(a*b*k)+' cm i la raó d’ampliació és '+dec(k)+'. Quin perímetre té l’original?',a*b,'cm','Desfés l’ampliació dividint el perímetre per la raó.']],
    ['rao-des-perimetres',10,(a,b,k)=>['Dues figures semblants tenen perímetres de '+a*b+' i '+dec(a*b*k)+' cm. Quina és la raó de la petita a la gran, en decimal?',k,'','La raó dels perímetres és la mateixa que la dels costats.']]
  ]);
  group('costat-homoleg',2,'exemples',[
    ['costat-rectangle',4,(a,b,k)=>['Un rectangle fa '+a+' cm × '+b+' cm. Un rectangle semblant té el costat corresponent al de '+a+' cm de '+dec(a*k)+' cm. Quin valor té l’altre costat?',b*k,'cm','Divideix els costats corresponents coneguts i aplica la raó a l’altre costat.']],
    ['costat-triangle-invers',9,(a,b,k)=>['Dos triangles semblants tenen una parella de costats corresponents de '+a+' cm (petit) i '+dec(a*k)+' cm (gran). Un altre costat del gran fa '+dec(b*k)+' cm. Quant mesura l’homòleg del petit?',b,'cm','Troba la raó d’ampliació i divideix-hi el costat conegut del triangle gran.']],
    ['costat-rectangle-diferencia',4,(a,b,k)=>['Un rectangle té dimensions '+a+' cm × '+b+' cm. En un rectangle semblant, l’homòleg del costat de '+a+' cm fa '+dec(a*k)+' cm. Quants centímetres AFEGEIX l’ampliació a l’altre costat?',b*(k-1),'cm','Troba el costat ampliat i resta-li el costat original.']]
  ]);
  choices('comprovar-proporcions-planes',2,'que-vol-dir',[
    ['dues-raons-no-coincideixen',5,'Compara els costats corresponents de dos rectangles: 3 × 5 cm i 6 × 11 cm. Quina afirmació és correcta?',['Són congruents','Són semblants amb raó 2','No són semblants: les dues raons són diferents','No es pot saber perquè falten els angles'],2,'Als rectangles els angles són rectes. Les raons de costats 6/3 i 11/5 no coincideixen.'],
    ['reconeixer-rao-comuna',5,'Dos rectangles tenen costats de 4 × 6 cm i 6 × 9 cm, en ordre corresponent. Quina afirmació és correcta?',['Són semblants amb raó 1,5','Són semblants amb raó 2','No són semblants','Són congruents'],0,'6/4 i 9/6 donen la mateixa raó: 1,5.'],
    ['comparar-costat-curt-i-llarg',5,'Un rectangle té costats de 3 i 5 cm. Quin rectangle és semblant, fins i tot si s’ha col·locat amb l’altra orientació?',['8 × 6 cm','10 × 6 cm','9 × 6 cm','10 × 7 cm'],1,'Compara sempre curt amb curt i llarg amb llarg: 6/3 = 10/5.']
  ]);
  choices('distingir-congruencia-amb-dades',2,'congruencia',[
    ['igualtat-amb-ordre-canviat',1,'Dos rectangles tenen costats 4 × 7 cm i 7 × 4 cm. Com són?',['Semblants amb raó 1,75','Ni semblants ni congruents','Congruents','Semblants però no congruents'],2,'Tenen les mateixes dimensions. L’ordre en què s’escriuen no altera la figura.'],
    ['ampliacio-no-congruent',1,'Dos rectangles tenen costats 2 × 6 cm i 5 × 15 cm. Quina relació tenen?',['Ni semblants ni congruents','Congruents','Només tenen la mateixa àrea','Semblants però no congruents'],3,'Les dues raons valen 2,5, però les mides no són les mateixes.'],
    ['mateixa-area-no-congruent',1,'Dos rectangles fan 2 × 12 cm i 4 × 6 cm. Tenen la mateixa àrea. Com són?',['Ni semblants ni congruents','Congruents perquè tenen igual àrea','Semblants amb raó 2','Semblants amb raó 0,5'],0,'La igualtat d’àrea no implica la mateixa forma: 4/2 no coincideix amb 6/12.']
  ]);
  choices('comparar-prismes',2,'espai',[
    ['confirmar-les-tres-raons',11,'Dos prismes rectangulars fan 2 × 3 × 4 cm i 4 × 6 × 8 cm, en ordre corresponent. Quina relació tenen?',['Semblants amb raó 2','Semblants amb raó 4','Congruents','No semblants'],0,'Comprova les tres raons: totes són 2.'],
    ['tercera-dimensio-diferent',11,'Dos prismes fan 2 × 3 × 4 cm i 4 × 6 × 10 cm, en ordre corresponent. Quina afirmació és correcta?',['Semblants amb raó 2','No semblants: la tercera raó és diferent','Congruents','No es pot saber amb tres dimensions'],1,'Les dues primeres raons són 2, però 10/4 = 2,5.'],
    ['triar-tercera-dimensio',11,'Un prisma fa 2 × 3 × 5 cm. Un altre fa 6 × 9 × x cm. Quin valor de x els fa semblants, en ordre corresponent?',['10 cm','12 cm','15 cm','18 cm'],2,'Les dues dimensions conegudes indiquen raó 3. Multiplica-hi 5.']
  ]);
  root.MIEspacialMasterySemblanca2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
