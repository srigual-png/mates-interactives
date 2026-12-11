/* Equacions de primer grau de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.equacions.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'equacions',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu el valor numèric, amb x = si vols.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  const add=n=>n<0?' − '+(-n):' + '+n;
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make,variant])=>[id,()=>{
      const a=r(2,5),b=r(6,9),x=r(2,8);
      const [q,v,g]=make(a,b,x);
      return {...num(t,q,v,'',g,g,{id,a,b,x},anchor),...(variant?{variantId:variant}: {})};
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('fer-una-operacio-equivalent',1,'equivalencia',[
    ['equivalent-sumar',11,'En x − 6 = 11, què cal fer per eliminar el −6 de l’esquerra?',['Sumar 6 als dos membres','Restar 6 als dos membres','Sumar 6 només a l’esquerra','Multiplicar tots dos membres per 6'],0,'La igualtat es manté si sumes la mateixa quantitat als dos costats.'],
    ['equivalent-dividir',11,'Quina equació s’obté de 5x = 20 dividint els dos membres per 5?',['5x = 4','x = 4','x = 20','x = 15'],1,'Divideix tant el terme 5x com el 20 pel mateix nombre.'],
    ['equivalent-restar-terme',11,'Què s’obté si restem 2x als dos membres de 5x + 1 = 2x + 10?',['3x + 1 = 2x + 10','7x + 1 = 10','3x + 1 = 10','5x + 1 = 10'],2,'El terme 2x desapareix només després de restar-lo als dos membres.']
  ]);
  options('diagnosticar-primer-error',1,'errors',[
    ['error-signe-constant',12,'Algú passa de x − 4 = 8 a x = 8 − 4. Quina és la correcció?',['x = 8 + 4','x = 4 − 8','x = 8 × 4','El pas ja és correcte'],0,'Per eliminar un −4 cal sumar 4, no restar-lo.'],
    ['error-dividir-una-sola-part',12,'Algú transforma 6x = 18 en x = 18. Què ha oblidat?',['Multiplicar pel coeficient','Dividir el membre dret per 6','Restar 18 del membre esquerre','Canviar el signe a tots dos costats'],1,'Cal dividir 6x i també 18.'],
    ['error-distribuir-constant',12,'En resoldre 2(x + 3) = 12, algú obté 2x + 3 = 12. Quin és el primer pas correcte?',['x + 3 = 12','2x − 6 = 12','2x + 6 = 12','2x + 3 = 6'],2,'La distributiva multiplica la x i també el 3.']
  ]);
  group('resoldre-un-membre-amb-x',2,'ordre',[
    ['lineal-dos-passos',1,(a,b,x)=>['Resol '+a+'x + '+b+' = '+(a*x+b)+'.',x,'Resta la constant als dos membres i divideix pel coeficient.']],
    ['lineal-constant-negativa',2,(a,b,x)=>['Resol '+a+'x − '+b+' = '+(a*x-b)+'.',x,'Suma la constant als dos membres per aïllar el terme amb x.']],
    ['lineal-coeficient-negatiu',8,(a,b,x)=>['Resol −'+a+'x + '+b+' = '+(a*x+b)+'.',-x,'Resta la constant i recorda que divideixes per un coeficient negatiu.']]
  ]);
  group('agrupar-als-dos-membres',2,'dos-membres',[
    ['termes-x-mateix-signe',3,(a,b,x)=>['Resol '+b+'x + '+a+' = '+a+'x + '+((b-a)*x+a)+'.',x,'Resta el terme amb x del membre dret als dos costats.']],
    ['termes-x-signes-oposats',4,(a,b,x)=>['Resol '+a+'x − '+b+' = −'+b+'x + '+((a+b)*x-b)+'.',x,'Suma el mateix terme amb x als dos membres per eliminar el negatiu de la dreta i després suma la constant.']],
    ['solucio-negativa-dos-membres',4,(a,b,x)=>['Resol '+a+'x + '+b+' = '+b+'x + '+((b-a)*x+b)+'.',-x,'Agrupa les x en el mateix membre i conserva el signe del coeficient resultant.']]
  ]);
  group('distribuir-i-aillar',2,'ordre',[
    ['parentesi-factor-positiu',5,(a,b,x)=>['Resol '+a+'(x + '+b+') = '+a*(x+b)+'.',x,'Divideix tots dos membres pel factor exterior i, després, resta la constant interior.']],
    ['parentesi-mes-constant',6,(a,b,x)=>['Resol −'+a+'(x − '+b+') + '+b+' = '+(-a*(x-b)+b)+'.',x,'Resta la constant exterior abans de dividir pel factor negatiu.']],
    ['parentesi-i-x-dreta',7,(a,b,x)=>['Resol '+a+'(x + '+b+') = '+b+'x'+add(a*b+(a-b)*x)+'.',x,'Distribueix i agrupa les x abans d’aïllar la incògnita.']]
  ]);
  options('comprovar-la-solucio',2,'comprovacio',[
    ['provar-candidats',10,'Quin valor fa certa la igualtat 2x + 4 = x + 1?',['−2','−3','3','5'],1,'Amb x = −3, tots dos membres donen −2.'],
    ['comparar-membres',10,'Amb x = 2, quins valors tenen els dos membres de 2(x + 3) = 4x + 1?',['Esquerra 10 i dreta 10','Esquerra 9 i dreta 10','Esquerra 10 i dreta 9','Esquerra 7 i dreta 9'],2,'Substitueix x a cada membre amb el seu parèntesi respectiu.'],
    ['provar-equacio-amb-parentesi',10,'Quin valor és solució de 3(x − 2) + 4 = 2x + 1?',['0','1','2','3'],3,'Quan x és 3 tots dos costats valen 7.']
  ]);
  root.MIAlgebraicMasteryEquacions2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
