/* Expressions algebraiques de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.expressions.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'expressions',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function parse(input){
    const s=norm(input).replace(/\s|[·*]/g,'');
    if(s.length>120||!/^[+-]?(?:\d*[xy](?:[²³])?(?:[xy](?:[²³])?)?|\d+)(?:[+-](?:\d*[xy](?:[²³])?(?:[xy](?:[²³])?)?|\d+))*$/.test(s))return null;
    const map=new Map();
    for(const token of s.match(/[+-]?[^+-]+/g)){
      const [,coeff,literal]=token.match(/^([+-]?\d*)(.*)$/);
      const number=coeff==='-'?-1:coeff===''||coeff==='+'?1:Number(coeff);
      const letters=literal.match(/[xy][²³]?/g)||[];
      if(new Set(letters.map(x=>x[0])).size!==letters.length||!Number.isSafeInteger(number))return null;
      const key=letters.sort().join('');
      if(map.has(key))return null;
      if(number!==0)map.set(key,number);
    }
    return map;
  }
  function poly(t,question,terms,guide,facts,anchor){
    const show=rows=>{
      const filtered=rows.filter(([n])=>n!==0);
      return filtered.map(([n,key],i)=>(n<0?i?' − ':'−':i?' + ':'')+(Math.abs(n)===1&&key?'':Math.abs(n))+key).join('')||'0';
    };
    const want=parse(show(terms));
    const check=value=>{const map=parse(value);return map!==null&&map.size===want.size&&[...want].every(([k,n])=>map.get(k)===n);};
    const wrong=[1,2,-1,3,4].map(change=>show(terms.map(([n,key],i)=>[i===0?n+change:n,key])));
    return ex(t,question,show(terms),wrong,guide,guide+' Resultat: '+show(terms)+'.',check,facts,'Escriu una expressió reduïda, sense parèntesis. Pots usar x^2 per a x².',anchor);
  }
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(2,5),b=r(6,8),c=r(2,4);
      const [q,terms,g]=make(a,b,c);
      return poly(t,q,terms,g,{id,a,b,c},anchor);
    }])));
  }
  tasks.push(task('reconeixer-termes',1,[
    ['termes-amb-mateix-grau',()=>choice(1,'Quin terme és semblant a −3x²?',['5x','5x²','5x³','5y²'],1,'Els exponents i les lletres han de coincidir.','5x² comparteix la mateixa part literal.',{id:'termes-amb-mateix-grau'},'termes')],
    ['termes-amb-dues-lletres',()=>choice(1,'Quin terme és semblant a 2xy?',['2x²','−2y²','−3yx','2x + y'],2,'L’ordre de multiplicació de les lletres és indiferent.','−3yx té la mateixa part literal que 2xy.',{id:'termes-amb-dues-lletres'},'termes')],
    ['constants-sense-lletres',()=>choice(1,'Quin terme es pot ajuntar amb la constant 7 només sumant els coeficients?',['7x','x²','x','−2'],3,'Les constants també són termes semblants entre si.','7 i −2 són tots dos constants.',{id:'constants-sense-lletres'},'termes')]
  ]));
  group('reduir-una-variable',1,'termes',[
    ['sumar-coeficients',2,(a,b,c)=>['Redueix '+a+'x + '+b+'x.',[[a+b,'x']],'Suma els coeficients: la x no canvia.']],
    ['restar-amb-resultat-negatiu',2,(a,b,c)=>['Redueix '+a+'x − '+b+'x.',[[a-b,'x']],'Resta els coeficients i conserva el signe del resultat.']],
    ['cancel-lar-una-parella',2,(a,b,c)=>['Redueix '+a+'x − '+a+'x − '+b+'x.',[[-b,'x']],'Els dos primers termes es cancel·len.']]
  ]);
  group('reduir-graus-diferents',1,'termes',[
    ['ajuntar-quadratics',3,(a,b,c)=>['Redueix '+a+'x² + '+b+'x + '+c+'x².',[[a+c,'x²'],[b,'x']],'Només s’ajunten els termes amb x².']],
    ['cancel-lar-linear',3,(a,b,c)=>['Redueix '+a+'x² + '+b+'x + '+c+' − '+b+'x.',[[a,'x²'],[c,'']],'Els termes en x s’anul·len; l’expressió conserva el terme quadràtic i la constant.']],
    ['agrupar-tres-graus',3,(a,b,c)=>['Redueix '+a+'x² + '+b+'x + '+c+' − x² − x − 1.',[[a-1,'x²'],[b-1,'x'],[c-1,'']],'Resta per separat els quadràtics, els lineals i les constants.']]
  ]);
  group('reduir-dues-variables',1,'termes',[
    ['conservar-dos-tipus',4,(a,b,c)=>['Redueix '+a+'x + '+b+'y − x + y.',[[a-1,'x'],[b+1,'y']],'Suma les x entre elles i les y entre elles, per separat.']],
    ['cancel-lar-una-variable',4,(a,b,c)=>['Redueix '+a+'x + '+b+'y − '+a+'x − '+c+'y.',[[b-c,'y']],'Els termes en x s’anul·len; resta els coeficients de y.']],
    ['conservar-constant',4,(a,b,c)=>['Redueix '+a+'x − '+b+'y + '+c+' + x + y.',[[a+1,'x'],[1-b,'y'],[c,'']],'Suma 1 al coeficient de x i al de y; la constant no canvia.']]
  ]);
  group('producte-monomis',1,'termes',[
    ['producte-potencies',5,(a,b,c)=>['Simplifica ('+a+'x) · ('+b+'x²).',[[a*b,'x³']],'Multiplica els coeficients i suma els exponents de la mateixa lletra.']],
    ['producte-un-signe',5,(a,b,c)=>['Simplifica (−'+a+'x) · ('+b+'y).',[[-a*b,'xy']],'Un sol factor negatiu dona signe negatiu; conserva totes dues lletres.']],
    ['producte-amb-dues-lletres',5,(a,b,c)=>['Simplifica (−'+a+'xy) · (−'+b+'x).',[[a*b,'x²y']],'Dos factors negatius donen signe positiu; només es repeteix la x.']]
  ]);
  group('aplicar-distributiva',1,'distributiva',[
    ['factor-positiu',6,(a,b,c)=>['Desenvolupa '+a+'(x + '+b+').',[[a,'x'],[a*b,'']],'Multiplica cadascun dels dos termes pel factor exterior.']],
    ['factor-negatiu',7,(a,b,c)=>['Desenvolupa −'+a+'(x + '+b+').',[[-a,'x'],[-a*b,'']],'El factor negatiu afecta tots dos termes.']],
    ['factor-negatiu-i-resta',7,(a,b,c)=>['Desenvolupa −'+a+'(x − '+b+').',[[-a,'x'],[a*b,'']],'Un negatiu multiplicat per un altre negatiu dona un terme constant positiu.']]
  ]);
  group('corregir-una-transformacio',1,'signes',[
    ['detectar-potencia-falsa',10,(a,b,c)=>['Algú ha escrit '+a+'x + '+b+'x = '+(a+b)+'x². Quina és l’expressió reduïda correcta?',[[a+b,'x']],'En una suma no es multipliquen les lletres ni es canvia l’exponent.']],
    ['detectar-distributiva-incompleta',10,(a,b,c)=>['Algú ha escrit '+a+'(x + '+b+') = '+a+'x + '+b+'. Quina expressió desenvolupada és correcta?',[[a,'x'],[a*b,'']],'El factor també multiplica la constant interior.']],
    ['detectar-signes-distributiva',10,(a,b,c)=>['Algú ha escrit −(x − '+b+') = −x − '+b+'. Quina expressió desenvolupada és correcta?',[[-1,'x'],[b,'']],'El signe menys exterior canvia tots els signes interiors.']]
  ]);
  group('desenvolupar-i-reduir',2,'equivalencia',[
    ['distributiva-mes-monomi',8,(a,b,c)=>['Desenvolupa i redueix '+a+'(x + '+b+') − '+c+'x.',[[a-c,'x'],[a*b,'']],'Distribueix primer i després agrupa els termes en x.']],
    ['dues-distributives',8,(a,b,c)=>['Desenvolupa i redueix '+a+'(x + '+b+') − '+c+'(x − '+b+').',[[a-c,'x'],[(a+c)*b,'']],'Distribueix els dos factors amb els seus signes abans d’agrupar.']],
    ['equivalent-amb-cancel-lacio',9,(a,b,c)=>['Escriu una expressió reduïda equivalent a '+a+'(x + '+b+') − '+a+'(x − '+c+').',[[a*(b+c),'']],'Després de distribuir, les x es cancel·len i s’han de sumar les dues constants.']]
  ]);
  root.MIAlgebraicMasteryExpressions2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
