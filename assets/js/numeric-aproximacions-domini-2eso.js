/* Aproximacions i errors: sis famílies validades, N1 i N2. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.aproximacions.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const fmt=(n,p=0)=>{const s=String(Math.abs(n)).padStart(p+1,'0');return (n<0?'−':'')+(p?s.slice(0,-p)+','+s.slice(-p):s);};
  const dec=n=>String(n).replace('.',',');
  const normal=s=>String(s).trim().replace(/[−–]/g,'-');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,anchor,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,familyAnchor:anchor,diff:level})}))});
  function ex(type,question,correct,wrong,guide,solution,check,facts,openHint){
    correct=String(correct);const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {type,topicId:'aproximacions',course:'2n',question,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint};
  }
  function num(t,q,value,h,s,f,unit=''){
    const c=dec(value)+(unit==='%'?'%':'');
    const check=x=>{const y=normal(x).replace(unit==='%'?/%$/:/$^/,'').trim();return /^[+-]?\d+(?:[.,]\d+)?$/.test(y)&&Number(y.replace(',','.'))===value;};
    return ex(t,q,c,[1,2,-1,3].map(d=>dec(value+d)+(unit==='%'?'%':'')),h,s,check,f,unit==='%'?'Escriu el percentatge.':'Escriu només el valor numèric.');
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const labels=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((x,j)=>'<b>'+labels[j]+'.</b> '+x).join('<br>')+'<br>Escriu o tria la lletra.',
      labels[i],labels,guide,solution,x=>normal(x).toUpperCase()===labels[i],facts,'Indica només la lletra.');
  }
  function round(mode){
    const b=r(2,7)*100+r(1,8)*10+5, a=mode===2?-b:b;
    const k=mode===0?Math.floor((a+5)/10):mode===1?Math.trunc(a/10):Math.ceil(a/10);
    const q=mode===0?'Arrodoneix '+fmt(a,2)+' a les dècimes. En un empat, tria la dècima superior.':
      mode===1?'Trunca '+fmt(a,2)+' a les dècimes. No l’arrodoneixis.':
      'Aproxima '+fmt(a,2)+' per excés a les dècimes. Tria la dècima immediatament superior en la recta numèrica.';
    return num([1,2,3][mode],q,k/10,'Fixa’t si es demana l’aproximació més propera, truncar o anar cap a un costat.',
      'La dècima demanada és '+fmt(k,1)+'.',{oracle:'round',mode,a});
  }
  function precision(mode){
    const q=['Per fabricar llistons, s’ha de registrar la longitud fins al mil·límetre. Quina resolució permet registrar-la sense inventar decimals?',
      'Per situar ciutats en un mapa esquemàtic, el text demana distàncies només en quilòmetres enters. Quina precisió s’ha d’utilitzar?',
      'Una balança digital només mostra salts de 0,1 kg. Amb quina precisió expresses una lectura de 3,4 kg?'][mode];
    const opts=[['Un metre','Un centímetre','Un mil·límetre','Un quilòmetre'],['Un metre','Un centímetre','Un mil·límetre','Un quilòmetre'],
      ['Un gram','Una dècima de quilogram','Un quilogram','Una centèsima de quilogram']][mode];
    const i=[2,3,1][mode];
    return choice(5,q,opts,i,'Tria la unitat més petita que el context o l’instrument demana explícitament.',
      'La precisió indicada és «'+opts[i].toLowerCase()+'».',{oracle:'choice',i});
  }
  function absolute(mode){
    const a=r(300,690),d=r(2,11),b=mode===0?a-d:a+d;
    if(mode<2)return num(6,'El valor exacte és '+fmt(a,2)+' m i l’aproximat, '+fmt(b,2)+' m. Quin és l’error absolut, en metres?',d/100,
      'Pren el valor absolut de la diferència.','|'+fmt(a,2)+' − '+fmt(b,2)+'| = '+fmt(d,2)+' m.',{oracle:'abs',a,b});
    return choice(7,'El valor exacte és '+fmt(a,2)+' m. A mesura '+fmt(a-d,2)+' m i B, '+fmt(a+d,2)+' m. Quina mesura té menys error absolut?',
      ['A','B','Tenen el mateix error absolut','No es pot saber'],2,'Compara distàncies al valor exacte; no importen els signes.',
      'Totes dues són a '+fmt(d,2)+' m del valor exacte.',{oracle:'absCompare',exact:a,a:a-d,b:a+d});
  }
  function relative(mode){
    const a=r(2,8)*200,p=[5,10,12.5,20][r(0,3)],exact=mode===1?800:a,e=mode===1?100:Math.round(exact*p/100);
    if(mode===2){
      const A=200,B=500,D=10,E=15;
      return choice(9,'La mesura A té valor exacte '+fmt(A,2)+' m i error absolut '+fmt(D,2)+' m. B té valor exacte '+fmt(B,2)+' m i error absolut '+fmt(E,2)+' m. Quina mesura té menys error relatiu?',
        ['A','B','Tenen el mateix error relatiu','No es pot saber'],1,'Divideix cada error pel seu propi valor exacte.',
        'A: 5%. B: 3%. Un error absolut més gran pot ser relativament menor.',{oracle:'relCompare',A,B,D,E});
    }
    const approx=mode===1?exact+e:exact-e;
    return num(8,'El valor exacte és '+fmt(exact,2)+' m i l’aproximació és '+fmt(approx,2)+' m. Quin és l’error relatiu en percentatge?',
      100*e/exact,'Divideix l’error absolut pel valor exacte i multiplica per cent.',
      'Error absolut: '+fmt(e,2)+' m. Divideix-lo per '+fmt(exact,2)+' m i multiplica per 100.',{oracle:'relative',exact,approx},'%');
  }
  function interval(mode){
    const k=r(16,87),L=k*10-5,H=k*10+5;
    const opts=mode===0?['['+fmt(L,2)+'; '+fmt(H,2)+')','('+fmt(L,2)+'; '+fmt(H,2)+']','['+fmt(L,2)+'; '+fmt(H,2)+']','('+fmt(L,2)+'; '+fmt(H,2)+')']:
      mode===1?[fmt(H,2),fmt(L,2),fmt(L-1,2),fmt(H+1,2)]:['Sí, tots dos','Només el límit superior','Només el límit inferior','No, cap dels dos'];
    const i=[0,1,2][mode],head='Una quantitat positiva s’arrodoneix a '+fmt(k,1)+' amb una dècima. En un empat, es tria la dècima superior. ';
    const q=mode===0?'Quin interval recull tots els valors originals possibles?':mode===1?'Quin dels nombres proposats és compatible amb l’arrodoniment?':
      'Els extrems candidats són '+fmt(L,2)+' i '+fmt(H,2)+'. Quins són compatibles?';
    return choice(mode===0?10:15,head+q,opts,i,'El llindar inferior s’arrodoneix cap al valor donat i la frontera superior cap al següent.',
      'El límit inferior '+fmt(L,2)+' s’inclou; el superior '+fmt(H,2)+' s’exclou.',{oracle:'interval',mode,k,L,H,opts});
  }
  function estimate(mode){
    const a=r(4,8)*10,b=r(2,7)*10;
    if(mode===0)return num(11,'Estima '+(a+1)+' × '+(b-2)+' arrodonint cada factor a la desena més propera.',a*b,
      'Arrodoneix primer els factors i després multiplica les estimacions.',
      (a+1)+' és prop de '+a+' i '+(b-2)+' és prop de '+b+'. El producte estimat és '+a*b+'.',{oracle:'estimate',a:a+1,b:b-2});
    const x=a+2,y=b+3,lo=a*b,hi=(a+10)*(b+10);
    const opts=mode===1?['Entre '+lo+' i '+hi,'Per sota de '+lo,'Per sobre de '+hi,'Exactament '+lo]:
      ['És massa petit perquè '+x+' > '+a+' i '+y+' > '+b,'És correcte perquè tots dos factors són de dues xifres','És massa gran perquè els factors passen de '+a+' i '+b,'No es pot detectar sense fer el producte'];
    return choice(12,mode===1?'Sense calcular exactament '+x+' × '+y+', en quin interval ha de quedar?':
      'Algú afirma que '+x+' × '+y+' = '+(lo-10)+'. Quin argument detecta l’error sense fer el càlcul sencer?',opts,0,
      'Acota el producte comparant els factors positius amb les desenes veïnes.',
      'El producte ha de ser més gran que '+lo+' i més petit que '+hi+'.',{oracle:'bound',x,y,lo,hi,mode});
  }
  const tasks=[
    task('aproximacio-i-arrodoniment',1,'aproximar',[['arrodonir-en-un-empat',()=>round(0)],['truncar-sense-arrodonir',()=>round(1)],['aproximar-per-exces-un-negatiu',()=>round(2)]]),
    task('seleccio-de-precisio',1,'aproximar',[['triar-resolucio-de-fabricacio',()=>precision(0)],['triar-unitat-per-a-un-mapa',()=>precision(1)],['llegir-la-resolucio-duna-balanca',()=>precision(2)]]),
    task('error-absolut',1,'error-absolut',[['calcular-error-amb-aproximacio-per-defecte',()=>absolute(0)],['calcular-error-amb-aproximacio-per-exces',()=>absolute(1)],['reconeixer-empat-a-banda-i-banda-del-valor',()=>absolute(2)]]),
    task('error-relatiu',2,'error-relatiu',[['calcular-taxa-des-del-defecte',()=>relative(0)],['calcular-taxa-no-entera-des-de-lexces',()=>relative(1)],['comparar-errors-amb-bases-diferents',()=>relative(2)]]),
    task('intervals-arrodoniment',2,'interval',[['reconstruir-linterval-semiobert',()=>interval(0)],['trobar-un-valor-compatible',()=>interval(1)],['decidir-inclusio-dels-extrems',()=>interval(2)]]),
    task('estimacio-i-validacio',2,'estimar',[['estimar-producte-amb-dues-desenes',()=>estimate(0)],['acotar-sense-fer-el-producte',()=>estimate(1)],['descartar-un-resultat-amb-una-cota',()=>estimate(2)]])
  ];
  root.MINumericMasteryAproximacions2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
