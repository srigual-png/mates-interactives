/* Expressions: termes i coeficients. Cinc famílies validades, totes N1. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.monomis.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[−–]/g,'-');
  const math=s=>text(s).replace(/\s+/g,'').replace(/[·×*]/g,'').replace(/²/g,'^2').replace(/³/g,'^3').replace(/^\+/,'');
  const labelNum=n=>n<0?'−'+(-n):String(n);
  const number=(answer,s)=>{const a=text(s).replace(/^([+-])\s+/,'$1');return /^[+-]?\d+(?:[.,]\d+)?$/.test(a)&&Number(a.replace(',','.'))===answer;};
  function item(question,result,distractors,guide,solution,{check,hint='',svg=''}={}){
    const show=x=>typeof x==='number'?labelNum(x):x;
    const correct=show(result);
    check??=typeof result==='number'?v=>number(result,v):v=>text(v)===text(result);
    const options=[...new Set(distractors.map(show))].filter(s=>!check(s));
    if(options.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'monomis',question,correct,options:shuffle([correct,...options.slice(0,3)]),guide,solution,svg,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(typeof result==='number'?'Escriu el nombre amb el seu signe.':'Escriu la resposta.')};
  }
  const task=(family,theoryAnchor,rows)=>({id:family,family,level:1,cases:rows.map(([id,make])=>({id,make:()=>({...make(),theoryAnchor})}))});
  function listed(s){
    const parts=text(s).replace(/\s+i\s+/g,',').split(/[,;]/).map(math);
    if(parts.length<2||parts.some(x=>!x))return [];
    return parts;
  }
  const specific=(s,expected)=>math(s)===math(expected);
  const choices=['A','B','C','D'];
  const choice=(q,c,guide,solution)=>item(q,c,choices,guide,solution,{check:s=>new Set([c.toLowerCase(),'opcio '+c.toLowerCase(),'la '+c.toLowerCase()]).has(text(s).replace(/\.$/,'')),hint:'Escriu només la lletra de l’opció.'});
  const tasks=[
    task('identificar-coeficient-amb-signe','coeficient',[
      ['llegir-coeficient-negatiu-escrit',()=>{const n=rand(3,9);return item('Quin és el coeficient del terme <b>−'+n+'x</b>?',-n,[n,0,-1,-n-1],['El signe menys també forma part del coeficient.'],['−'+n+'x vol dir (−'+n+') · x.']);}],
      ['interpretar-el-menys-implicit',()=>item('Quin és el coeficient de <b>−x</b> si no hi ha cap xifra escrita davant de la lletra?',-1,[1,0,-2],['Recorda quin factor fa canviar el signe de x.'],['−x = (−1) · x, així doncs el coeficient és −1.'])],
      ['comparar-coeficients-duna-parella',()=>{const a=rand(3,7);return item('En la parella de termes <b>x i '+a+'x</b>, quin és el coeficient del terme que té el coeficient positiu <b>més petit</b>?',1,[0,a,-1,a-1],['Una x escrita tota sola equival a 1 · x.'],['Els coeficients són 1 i '+a+'. El més petit és 1.']);}]
    ]),
    task('identificar-terme-independent-amb-signe','independent',[
      ['localitzar-la-constant-restada',()=>{const a=rand(4,8),b=rand(2,7);return item('Quin és el terme independent de <b>'+a+'x − '+b+'</b>?',-b,[b,-a,a,-b-1,0],['Busca el terme sense lletra i conserva’n el signe.'],['El terme sense x és −'+b+', no '+b+'.']);}],
      ['constant-davant-del-terme-amb-lletra',()=>{const n=rand(3,8),b=n+2;return item('Quin és el terme independent de <b>'+n+' − '+b+'x</b>?',n,[-n,-b,b,n-b],['El terme sense x no ha d’anar necessàriament al final.'],['El primer terme, '+n+', no porta cap lletra. Per tant, el terme independent és '+n+'.']);}],
      ['trobar-dues-constants-iguals',()=>{const n=rand(3,7),a=rand(4,8);return choice('Quina expressió té el <b>mateix terme independent</b> que <b>'+a+'x − '+n+'</b>?<br>A: −'+n+'x + '+a+'<br>B: −'+n+' − '+a+'x<br>C: '+n+' − '+a+'x<br>D: '+a+'x + '+(n+1),'B',['Compara només els termes que no tenen cap lletra.'],['La constant del model és −'+n+'. Només a B el terme independent també és −'+n+'.']);}]
    ]),
    task('identificar-termes-i-signes','termes',[
      ['comptar-signes-sense-confondre-el-producte',()=>{const a=rand(4,8),b=rand(2,6);return item('Quants termes hi ha a <b>−'+a+'x + '+b+' · x − 3</b>?',3,[1,2,4,5],['El signe menys inicial acompanya el primer terme. Un producte com '+b+' · x és un sol terme.'],['Els termes són −'+a+'x, +'+b+'x i −3: n’hi ha 3.']);}],
      ['conservar-signe-del-terme-interior',()=>{const a=rand(3,7),b=rand(4,8),r='−'+b+'x';return item('Quin és el <b>terme complet del mig</b>, amb el seu signe, a <b>'+a+' − '+b+'x + 2</b>?',r,[b+'x','−'+b,a+'x','−2x'],['El signe de resta pertany al terme que ve a continuació.'],['La seqüència és '+a+', −'+b+'x, +2. El terme del mig és '+r+'.'],{check:v=>specific(v,r),hint:'Inclou la lletra i el signe, per exemple «−3x».'});}],
      ['escriure-tots-els-termes-en-ordre',()=>{const a=rand(3,7),c=rand(4,9),r='−'+a+'x, '+c+', −x';const target=listed(r);return item('Escriu, <b>en el mateix ordre</b> i amb els signes, tots els termes de <b>−'+a+'x + '+c+' − x</b>.',r,[a+'x, '+c+', −x','−'+a+'x, −'+c+', −x','−'+a+'x, '+c+', x','−'+a+', '+c+', −1'],['Separa cada terme pel signe de suma o de resta que hi ha entre termes.','El signe de cada terme va davant del terme.'],['El primer és −'+a+'x, el segon és +'+c+' i el tercer és −x.'],{check:v=>{const found=listed(v).map(x=>x==='-1x'?'-x':x);return found.length===target.length&&found.every((x,i)=>x===target[i]);},hint:'Separa els termes amb comes. El signe + és opcional si el terme és positiu.'});}]
    ]),
    task('reconeixer-termes-semblants','semblants',[
      ['mateixa-lletra-malgrat-els-signes',()=>{const a=rand(3,7),b=a+2;return choice('Quin dels següents termes és <b>semblant</b> a <b>−'+a+'x</b>?<br>A: '+a+'<br>B: '+b+'y<br>C: '+b+'x<br>D: −'+a,'C',['Compara només la part literal, no el coeficient ni el signe.'],['L’única opció amb part literal x és C.']);}],
      ['detectar-una-parella-que-no-coincideix',()=>{const a=rand(3,7),b=a+2;return choice('En quina parella els dos termes <b>no són semblants</b>?<br>A: '+a+'x i −x<br>B: '+b+' i −'+a+'<br>C: '+b+'y i 2y<br>D: '+b+'x i '+b+'y','D',['Els dos termes han de portar exactament la mateixa lletra, o tots dos han de ser constants.'],['D en barreja dues de diferents: x i y. A i C comparteixen lletra, i a B tots dos termes són constants.']);}],
      ['reconeixer-constants-malgrat-canvi-de-valor',()=>{const a=rand(4,8),b=a-2;return choice('Quina parella està formada per dos termes independents que es poden agrupar com a <b>semblants</b>?<br>A: '+a+'x i '+a+'<br>B: −'+a+' i '+b+'<br>C: '+b+'x i −'+a+'x<br>D: '+b+' i '+b+'y','B',['Cada terme independent és un nombre sense cap lletra.'],['B conté dos nombres sense lletra. Els termes de C també són semblants entre ells, però no són independents.']);}]
    ]),
    task('avaluar-expressio-per-substitucio','estrategia',[
      ['substituir-i-respectar-les-operacions',()=>{const a=rand(3,6),b=rand(4,8),x=rand(2,5),r=a*x+b;return item('Quin valor té <b>'+a+'x + '+b+'</b> quan <b>x = '+x+'</b>?',r,[a*(x+b),a+x+b,a*x-b,a+x*b,a*x,r+b,2*r],['Substitueix x pel seu valor. Multiplica abans de sumar.'],[a+' × '+x+' + '+b+' = '+a*x+' + '+b+' = '+r+'.']);}],
      ['substituir-un-valor-negatiu',()=>{const a=rand(3,7),b=rand(2,5),x=rand(3,6),r=-(a*x)-b;return item('Quin valor té <b>'+a+'x − '+b+'</b> per a <b>x = −'+x+'</b>?',r,[a*x-b,-a*x+b,-(a*x),a+x-b],['Substitueix x per (−'+x+'). Multiplica amb el signe i després resta '+b+'.'],[a+' · (−'+x+') − '+b+' = '+labelNum(-a*x)+' − '+b+' = '+labelNum(r)+'.']);}],
      ['comparar-dos-resultats-amb-el-mateix-valor',()=>{const x=rand(3,7),a=2*x+3,b=x+1;return item('Per a <b>x = '+x+'</b>, quants punts <b>més</b> dona l’expressió A = 2x + 3 que l’expressió B = x + 1?',a-b,[a,b,a-b+1,a+b],['Avalua cadascuna amb el mateix valor i resta el resultat de B al d’A.'],['A = 2 × '+x+' + 3 = '+a+'. B = '+x+' + 1 = '+b+'.',a+' − '+b+' = '+(a-b)+'.']);}]
    ])
  ];
  root.MIAlgebraMasteryMonomis=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
