/* Fraccions amb sentit: tres situacions de cadascuna de les quinze famílies validades. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.fraccionsSentit.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const frac=(a,b)=>{const g=gcd(a,b);return (a/g)+'/'+(b/g);};
  const dec=n=>String(n).replace('.',',');
  const norm=s=>String(s).trim().toUpperCase().replace(/\s+/g,'').replace(/[−–]/g,'-');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([id,make])=>({id,make}))});
  function rational(s){const m=norm(s).match(/^(\d{1,10})\/(\d{1,10})$/);return m&&+m[2]>0&&gcd(+m[1],+m[2])===1?[+m[1],+m[2]]:null;}
  function checkPart(s,t){
    if(t.includes('/')){const a=rational(s),b=rational(t);return !!a&&!!b&&a[0]*b[1]===b[0]*a[1];}
    return /^\d{1,10}(?:[.,]\d{1,6})?$/.test(norm(s))&&Number(norm(s).replace(',','.'))===Number(t.replace(',','.'));
  }
  function ex(type,question,correct,wrong,guide,solution,kind,facts){
    correct=String(correct);
    const check=kind==='label'?s=>norm(s)===correct:s=>{
      const a=norm(s).split(';'),b=correct.split(';').map(x=>x.trim());
      return a.length===b.length&&a.every((v,i)=>checkPart(v,b[i]));
    };
    const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {topicId:'fraccionsSentit',course:'2n',type,question,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,
      openHint:kind==='label'?'Indica només la lletra.':kind==='fraction'?'Escriu la fracció irreductible.':kind==='pair'?'Escriu els valors en l’ordre demanat, separats per punt i coma.':'Escriu només el nombre.'};
  }
  function integer(t,q,v,h,s,f){return ex(t,q,v,[Math.max(0,v-1),v+1,v+2,v+3],h,s,'number',f);}
  function number(t,q,v,h,s,f){return ex(t,q,dec(v),[dec(v+0.5),dec(v+1),dec(v+2),dec(v*10)],h,s,'number',f);}
  function fraction(t,q,a,b,h,s,f){return ex(t,q,frac(a,b),[1,2,3,4].map(i=>frac(a+i,b)),h,s,'fraction',f);}
  function pair(t,q,x,y,h,s,f){
    const shift=v=>v.includes('/')?frac(Number(v.split('/')[0])+1,Number(v.split('/')[1])):dec(Number(v.replace(',','.'))+1);
    x=String(x);y=String(y);
    return ex(t,q,x+'; '+y,[shift(x)+'; '+y,x+'; '+shift(y),shift(x)+'; '+shift(y),y+'; '+x],h,s,'pair',f);
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const letters=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((o,j)=>'<b>'+letters[j]+'.</b> '+o).join('<br>')+'<br>Escriu o tria la lletra.',
      letters[i],letters,guide,solution,'label',facts);
  }
  function division(mode){
    const d=r(4,8),k=r(2,5),a=mode===0?r(1,d-1):mode===1?d+r(1,d-1):r(2,d-1)*k,b=mode===2?d*k:d;
    return fraction(mode===2?2:1,mode===2?'Escriu '+a+' ÷ '+b+' com a fracció irreductible.':
      'Repartim '+a+' litres entre '+b+' persones a parts iguals. Quina fracció irreductible de litre rep cadascuna?',
      a,b,'Divideix la quantitat que es reparteix pel nombre de parts i simplifica.',a+' ÷ '+b+' = '+frac(a,b)+'.',{oracle:'fraction',a,b});
  }
  function operator(mode){
    const a=mode===2?5:r(2,3),b=mode===2?4:mode===1?4:r(5,8),k=r(3,10),T=mode===1?4*k+1:b*k;
    return mode===1?number(3,'Calculem '+a+'/'+b+' de '+T+' litres. Quants litres són? Dona el resultat exacte.',T*a/b,
        'No arrodoneixis el valor d’una part: el resultat pot tenir decimals.',T+' × '+a+'/'+b+' = '+dec(T*a/b)+' L.',{oracle:'operator',a,b,T}):
      integer(3,'Calcula '+a+'/'+b+' de '+T+(mode===2?' (és més d’una unitat sencera).':'.'),T*a/b,
        'Divideix pel denominador i multiplica pel numerador.',T+' ÷ '+b+' × '+a+' = '+T*a/b+'.',{oracle:'operator',a,b,T});
  }
  function inverse(mode){
    const b=r(5,8),a=r(2,b-2),k=r(4,12),part=a*k,T=b*k,rem=(b-a)*k;
    if(mode===1){
      return choice(15,'Si '+a+'/'+b+' d’una quantitat són '+part+', quin càlcul reconstrueix el total?',
        [part+' × '+a+'/'+b,part+' ÷ '+b+' × '+a,part+' ÷ '+a+' × '+b,part+' + '+b],2,
        'El nombre conegut correspon a les parts del numerador, no al total.','Una part val '+k+' i el total és '+T+'.',{oracle:'choice',i:2});
    }
    return integer(4,mode===0?a+'/'+b+' d’un grup són '+part+' persones. Quantes persones formen el grup?':
      'Hem gastat '+a+'/'+b+' de les fitxes inicials i en queden '+rem+'. Quantes n’hi havia al principi?',
      T,'Troba primer quantes parts del total representa la quantitat coneguda.',
      'Un grup de parts val '+k+' per part. El total té '+b+' parts: '+T+'.',{oracle:'inverse',value:mode===0?part:rem,parts:mode===0?a:b-a,b});
  }
  function share(mode){
    const n=r(3,9),b=r(4,11),T=n+b;
    const a=mode===0?n:mode===1?b:T;
    return fraction(5,mode===0?'En un grup de '+T+' persones, '+n+' duen ulleres. Quina fracció irreductible del grup duu ulleres?':
      mode===1?'En un equip de '+T+' persones, '+n+' han acabat la tasca. Quina fracció irreductible del grup encara no l’ha acabada?':
      'Totes les '+T+' persones d’un equip han acabat la tasca. Expressa la part que ha acabat com a fracció irreductible (també si val una unitat).',
      a,T,'El denominador és el nombre total, i el numerador és la part demanada.',
      'El grup complet és de '+T+' persones i la part demanada n’inclou '+a+': '+frac(a,T)+'.',{oracle:'fraction',a,b:T});
  }
  function residual(mode){
    const d=r(4,8),a=r(1,d-1),k=r(3,9),T=d*k;
    if(mode===1)return integer(6,'D’un total de '+T+' fitxes se’n gasta '+a+'/'+d+'. Quantes fitxes queden?',(d-a)*k,
      'Calcula la fracció que queda i aplica-la a la quantitat inicial.','Queda '+(d-a)+'/'+d+' del total: '+(d-a)*k+' fitxes.',{oracle:'operator',a:d-a,b:d,T});
    return fraction(6,mode===0?'Quina fracció irreductible queda si es gasta '+a+'/'+d+' del total?':
      'D’un pot ple de '+T+' litres es treuen '+a*k+' litres. Quina fracció irreductible del contingut inicial queda?',
      d-a,d,'Resta la part gastada d’una unitat sencera.','Es conserven '+(d-a)+' de les '+d+' parts: '+frac(d-a,d)+'.',{oracle:'fraction',a:d-a,b:d});
  }
  function ratio(mode){
    const a=r(3,9),b=r(8,15),x=r(2,5),A=a+(mode===2?x:0);
    const q=mode===0?'Quina raó vermelles/blaves hi ha?':mode===1?'Quina raó blaves/vermelles hi ha?':'S’hi afegeixen '+x+' de vermelles. Quina és ara la raó vermelles/blaves?';
    return fraction(7,'En una capsa hi ha '+a+' fitxes vermelles i '+b+' de blaves. '+q+' Escriu-la com a fracció irreductible.',mode===1?b:A,mode===1?A:b,
      'En una raó part/part, el segon terme és l’altra part, no el total.',
      'En l’ordre indicat, la raó és '+frac(mode===1?b:A,mode===1?A:b)+'.',{oracle:'fraction',a:mode===1?b:A,b:mode===1?A:b});
  }
  function doubleRatio(mode){
    const a=r(4,12),b=r(15,23),T=a+b;
    const f=mode===1?frac(b,a):frac(a,b),g=mode===1?frac(b,T):frac(a,T);
    if(mode===2)return fraction(8,'La raó blaves/vermelles és '+b+':'+a+'. Quina fracció irreductible del total és vermella?',a,T,
      'Hi ha '+a+' parts vermelles i '+b+' de blaves. Suma-les per obtenir el total.','Les vermelles són '+a+' de '+T+' parts.',{oracle:'fraction',a,b:T});
    return pair(8,'Hi ha '+a+' fitxes vermelles i '+b+' de blaves. Escriu, en aquest ordre, la raó '+(mode===1?'blaves/vermelles i la fracció blava':'vermelles/blaves i la fracció vermella')+' del total. Simplifica les dues fraccions i separa-les amb punt i coma.',
      f,g,'Les dues fraccions tenen el mateix numerador de partida, però no el mateix denominador.','Les raons són '+f+' i '+g+'.',{oracle:'pair',a:mode===1?b:a,b:mode===1?a:b,T});
  }
  function scale(mode){
    const a=r(2,5),b=r(6,9),k=r(3,8),part=a*k,T=b*k;
    return integer(9,mode===0?'Si '+a+' de cada '+b+' persones fan esport, quantes en fan en un grup proporcional de '+T+' persones?':
      mode===1?'Una proporció de '+a+' de cada '+b+' es manté. Si la part escollida és de '+part+' persones, quin és el total?':
      'La proporció original és '+a+' de cada '+b+'. La part del nou grup és '+part+' i el total és '+T+'. Per quin nombre s’ha multiplicat tota la proporció?',
      mode===0?part:mode===1?T:k,'El numerador i el denominador s’escalen pel mateix factor.',
      a+'/'+b+' = '+part+'/'+T+'; el factor és '+k+'.',{oracle:'scale',mode,a,b,part,T});
  }
  function compare(mode){
    const a=mode===2?3:r(2,3),b=mode===2?r(7,9):r(5,7),p=mode===1?60:50;
    const A=mode===1?'3/5':a+'/'+b,B=p+'%',C='0,4';
    if(mode===2){
      const opts=[A,B,C],v=[a/b,p/100,0.4];
      const ix=v.indexOf(Math.min(...v));
      return choice(10,'Quin grup té la proporció més baixa: A = '+A+', B = '+B+' o C = '+C+'?',
        ['Grup A','Grup B','Grup C','Tots iguals'],ix,'Compara les tres fraccions amb la mateixa unitat de referència.',
        'Les proporcions en decimal són '+opts.map((t,i)=>t+' = '+dec(v[i])).join('; ')+'.',{oracle:'compare',v,rule:'min'});
    }
    const v=[mode===1?0.6:a/b,p/100],ix=v[0]===v[1]?2:v[0]>v[1]?0:1;
    return choice(10,'El grup A té una proporció de '+A+' i B, de '+B+'. Quin grup té la proporció més alta?',
      ['Grup A','Grup B','Són iguals','No es pot saber'],ix,'Transforma tots dos valors en fraccions o decimals.',
      'Comparem '+A+' i '+p+'/100 sobre la mateixa escala.',{oracle:'compare',v,rule:'max'});
  }
  function mixRatio(mode){
    const a=r(2,4),b=r(5,8),k=r(2,7);
    if(mode===2)return number(11,'Una barreja té una raó suc/aigua de '+a+':'+b+'. Si hi posem '+dec(a*1.5)+' L de suc, quants litres d’aigua calen?',b*1.5,
      'Calcula el factor encara que no sigui enter.','El factor és 1,5, i l’aigua és '+dec(b*1.5)+' L.',{oracle:'mix',a,b,known:a*1.5});
    return integer(11,'Una barreja té una raó suc/aigua de '+a+':'+b+'. Si tenim '+(mode===0?a*k+' L de suc, quants litres d’aigua calen?':b*k+' L d’aigua, quants litres de suc calen?'),
      mode===0?b*k:a*k,'Conserva la raó inicial escalant els dos termes amb el mateix factor.',
      'Multipliquem cada terme per '+k+'; la nova raó és '+a*k+':'+b*k+'.',{oracle:'mix',a:mode===0?a:b,b:mode===0?b:a,known:mode===0?a*k:b*k});
  }
  function divideShares(mode){
    const a=r(2,4),b=r(5,7),c=r(2,4),k=r(4,9),T=(a+b+(mode===2?c:0))*k;
    if(mode===2)return integer(12,'Distribuïm '+T+' punts en la raó A:B:C = '+a+':'+b+':'+c+'. Quants rep el grup C?',c*k,
      'Amb tres parts, el divisor és la suma dels tres termes.','Una part val '+k+' punts i C en rep '+c*k+'.',{oracle:'share',T,a,b,c,index:2});
    const head='Reparteix '+T+' premis en la raó A:B = '+a+':'+b+'. ';
    if(mode===1)return pair(12,head+'Indica el repartiment A i B, separat per punt i coma.',a*k,b*k,
      'Troba el valor d’una part i calcula tots dos grups.','Una part són '+k+' premis: A en rep '+a*k+' i B en rep '+b*k+'.',{oracle:'share',T,a,b,c:0,index:-1});
    return integer(12,head+'Quants premis rep A?',a*k,'Divideix el total per la suma dels termes de la raó.',
      'A rep '+a+' parts de '+k+': '+a*k+'.',{oracle:'share',T,a,b,c:0,index:0});
  }
  function successive(mode,reverse=false){
    const a=r(1,2),b=r(3,5),c=r(1,2),d=r(3,6),k=r(4,12);
    const T=b*d*k,left=(b-a)*(d-c)*k,after=(b-a)*d*k;
    if(!reverse){
      const text='D’un total de '+T+' fitxes, se’n gasten '+a+'/'+b+'. Després es gasten '+c+'/'+d+' de les que queden. ';
      const solution='Després del primer pas en queden '+after+'; després del segon, '+left+'.';
      if(mode===0)return fraction(13,text+'Quina fracció irreductible del total es conserva?',left,T,
        'Multiplica les fraccions que es conserven: el segon canvi actua sobre el restant.',solution,{oracle:'successive',a,b,c,d,T,mode});
      return integer(13,text+(mode===1?'Quantes fitxes queden?':'Quantes fitxes s’han gastat en total?'),mode===1?left:T-left,
        'Calcula cada canvi sobre la quantitat que hi ha en aquell moment.',solution+(mode===2?' Se n’han gastat '+(T-left)+'.':''),{oracle:'successive',a,b,c,d,T,mode});
    }
    const f=mode===0?0:mode===1?r(2,6):-r(1,Math.min(6,left-1)),final=left+f;
    return integer(17,'Es treu '+a+'/'+b+' d’un dipòsit i després '+c+'/'+d+' del que hi quedava. '+(f>0?'Tot seguit s’hi afegeixen '+f+' L. ':f<0?'Tot seguit se’n treuen '+(-f)+' L més. ':'')+
      'Finalment hi queden '+final+' L. Quants litres hi havia inicialment?',T,
      'Desfés els canvis en ordre invers; desfés cada fracció dividint per la part conservada.',
      ['Abans del darrer moviment fix hi ha '+left+' L.','Desfem la segona retirada: '+left+' ÷ ('+(d-c)+'/'+d+') = '+after+' L.','Desfem la primera retirada: '+after+' ÷ ('+(b-a)+'/'+b+') = '+T+' L.'],
      {oracle:'inverseSuccessive',a,b,c,d,final,f});
  }
  function interpret(mode){
    const q=['En un dipòsit hi ha aigua fins a 3/4 de la seva capacitat. Què vol dir 3/4?','En una classe, 3/4 de les persones han fet la tasca. Què representa el 4?','Una corda està tallada en quatre trossos iguals; n’agafem tres. Què representa el 3?'][mode];
    const opts=[['Tres de quatre parts iguals de la capacitat','Tres litres en total','Quatre litres en total','Una quarta part de la capacitat'],
      ['Nombre d’alumnes de la classe','Nombre de parts iguals en què es pensa el grup complet','Nombre d’alumnes que han fet la tasca','Nombre de grups d’alumnes que no han fet la tasca'],
      ['Nombre de trossos de la corda sencera','Longitud de la corda en metres','Nombre de trossos iguals que agafem','Nombre de trossos que deixem']][mode];
    return choice(14,q,opts,mode,'El denominador descriu totes les parts iguals; el numerador descriu les que es prenen.',
      opts[mode]+'.',{oracle:'choice',i:mode});
  }
  function difference(mode){
    const a=mode===1?r(6,9):r(2,4),b=mode===1?r(2,4):r(6,9),k=r(3,10),d=Math.abs(a-b)*k;
    const q='La raó A:B és '+a+':'+b+' i A té '+d+' unitats '+(a<b?'menys':'més')+' que B. ';
    const s='La diferència són '+Math.abs(a-b)+' parts, així que una part val '+k+'.';
    return mode===2?integer(16,q+'Quantes unitats tenen entre A i B?',(a+b)*k,
      'La diferència determina quant val una part; després suma totes les parts.',s+' La suma és '+(a+b)*k+'.',{oracle:'diff',a,b,d,mode}):
      pair(16,q+'Escriu les quantitats d’A i B, en aquest ordre, separades per punt i coma.',a*k,b*k,
        'Divideix la diferència per la diferència entre els termes de la raó.',s+' A té '+a*k+' unitats i B en té '+b*k+'.',{oracle:'diff',a,b,d,mode});
  }
  const tasks=[
    task('F01',1,[['repartir-menys-dun-litre-per-persona',()=>division(0)],['repartir-mes-dun-litre-per-persona',()=>division(1)],['simplificar-una-divisio',()=>division(2)]]),
    task('F02',1,[['calcular-part-amb-resultat-enter',()=>operator(0)],['operar-amb-resultat-decimal',()=>operator(1)],['aplicar-un-factor-mes-gran-que-u',()=>operator(2)]]),
    task('F03',2,[['reconstruir-des-de-la-part',()=>inverse(0)],['detectar-el-calcul-invers-correcte',()=>inverse(1)],['reconstruir-des-de-la-part-restant',()=>inverse(2)]]),
    task('F04',1,[['relacionar-persones-amb-el-total',()=>share(0)],['trobar-part-dels-qui-no-acaben',()=>share(1)],['representar-tot-el-grup',()=>share(2)]]),
    task('F05',1,[['fraccio-restant-despres-de-gastar',()=>residual(0)],['quantitat-restant-despres-de-gastar',()=>residual(1)],['fraccio-restant-des-dun-import-absolut',()=>residual(2)]]),
    task('F06',1,[['raons-vermelles-per-blaves',()=>ratio(0)],['intercanviar-lordre-de-la-rao',()=>ratio(1)],['recalcular-la-rao-en-canviar-un-terme',()=>ratio(2)]]),
    task('F07',2,[['raons-part-part-i-part-total',()=>doubleRatio(0)],['doble-rao-de-laltra-categoria',()=>doubleRatio(1)],['passar-duna-rao-part-part-a-una-fraccio-del-total',()=>doubleRatio(2)]]),
    task('F08',2,[['escalar-a-un-nou-total',()=>scale(0)],['escalar-a-partir-duna-part',()=>scale(1)],['deduir-el-factor-descala',()=>scale(2)]]),
    task('F09',3,[['comparar-fraccio-i-percentatge',()=>compare(0)],['detectar-empat-amb-representacions-diferents',()=>compare(1)],['trobar-la-proporcio-menor-entre-tres-formes',()=>compare(2)]]),
    task('F10',2,[['trobar-aigua-a-partir-del-suc',()=>mixRatio(0)],['trobar-suc-a-partir-de-laigua',()=>mixRatio(1)],['escalar-amb-factor-no-enter',()=>mixRatio(2)]]),
    task('F11',3,[['trobar-una-part-del-repartiment',()=>divideShares(0)],['donar-el-repartiment-complet',()=>divideShares(1)],['repartir-amb-tres-termes',()=>divideShares(2)]]),
    task('F12',3,[['trobar-la-fraccio-conservada',()=>successive(0)],['trobar-la-quantitat-restant',()=>successive(1)],['trobar-tota-la-quantitat-gastada',()=>successive(2)]]),
    task('F13',1,[['interpretar-una-capacitat-fraccionaria',()=>interpret(0)],['interpretar-el-denominador',()=>interpret(1)],['interpretar-el-numerador',()=>interpret(2)]]),
    task('F14',2,[['donar-quantitats-amb-a-menor-que-b',()=>difference(0)],['donar-quantitats-amb-a-major-que-b',()=>difference(1)],['sumar-quantitats-partint-de-rao-i-diferencia',()=>difference(2)]]),
    task('F15',3,[['desfer-dues-retirades-fraccionaries',()=>successive(0,true)],['desfer-tambe-una-addicio-fixa',()=>successive(1,true)],['desfer-tambe-una-retirada-fixa',()=>successive(2,true)]])
  ];
  root.MINumericMasteryFraccionsSentit2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
