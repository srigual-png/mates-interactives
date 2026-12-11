/* Problemes amb relacions de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.relacions.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'relacions',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°€/]*)$/);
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
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(2,5),b=r(3,7),n=r(4,8);
      const [q,v,g]=make(a,b,n);
      return num(t,q,v,'',g,g,{id,a,b,n},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('rols-variables',1,'variables',[
    ['independent-en-factura',1,'En una factura, el preu total depèn del nombre d’entrades comprades. Quina és la variable independent?',['El nombre d’entrades','El preu total','El nom del venedor','El preu i el nombre alhora'],0,'El nombre d’entrades és el valor d’entrada del model.'],
    ['dependent-en-grafica',2,'En la gràfica de temperatura al llarg d’un dia, l’eix horitzontal indica l’hora. Quina és la variable dependent?',['L’hora','La temperatura','La unitat de l’eix horitzontal','No hi ha variable dependent'],1,'A cada hora li correspon la temperatura registrada.'],
    ['rols-en-formula',2,'Una fórmula dona y = 3x, on x és el nombre de capses i y el nombre de bolígrafs. Quin canvi està calculant?',['De bolígrafs a capses','Independent d’x','De capses a bolígrafs','De temps a cost'],2,'x dona l’entrada i y el total que en resulta.']
  ]);
  options('reconeixer-funcio',1,'funcio',[
    ['dues-sortides-per-entrada',3,'Les files d’una taula són (1, 4), (1, 7) i (2, 7). Defineix y com a funció d’x?',['Sí perquè totes les files són diferents','No: x = 1 té dues imatges diferents','No perquè y = 7 es repeteix','Sí perquè y sempre és positiva'],1,'Una entrada no pot tenir dues sortides diferents.'],
    ['dues-entrades-mateixa-imatge',4,'La relació {(1, 4), (2, 4), (3, 9)} és una funció d’x?',['Sí, cada x té una única y','No, perquè y = 4 es repeteix','No, les imatges haurien de créixer de la mateixa manera','Sí, i cada y té una única x'],0,'Compartir una imatge no impedeix que la relació sigui funció.'],
    ['context-equivoc',12,'Quina relació assigna una única sortida a cada alumne en una data donada?',['Alumne → activitats que li agraden','Alumne → llibres que ha llegit','Alumne → data de naixement','Alumne → idiomes que sap'],2,'Cada alumne té una sola data de naixement; pot tenir més d’una activitat, llibre o idioma.']
  ]);
  group('avaluar-o-llegir-imatge',1,'representacions',[
    ['substitucio-positiva',5,(a,b,n)=>['Si f(x) = '+a+'x + '+b+', quant val f('+n+')?',a*n+b,'Substitueix x a la fórmula, multiplica i suma.']],
    ['substitucio-negativa',5,(a,b,n)=>['Si f(x) = '+a+'x + '+b+', quant val f(−'+n+')?',b-a*n,'El signe negatiu afecta el producte pel coeficient de x.']],
    ['llegir-alineacio-de-taula',8,(a,b,n)=>['En una taula de reg, a 1, 2 i 3 minuts els corresponen, en el mateix ordre, '+a+', '+(a+b)+' i '+(a+2*b)+' litres. Quants litres corresponen a 2 minuts?',a+b,'Troba la sortida situada a la mateixa posició que l’entrada 2.']]
  ]);
  group('omplir-una-taula',1,'representacions',[
    ['entrada-zero',6,(a,b,n)=>['Completa la sortida que falta per a x = 0 si y = '+a+'x + '+b+'.',b,'Quan x val zero només queda el terme constant.']],
    ['entrada-no-consecutiva',6,(a,b,n)=>['Una taula de y = '+a+'x − '+b+' conté x = 1, 2, '+n+'. Quin valor de y falta a la fila amb x = '+n+'?',a*n-b,'Utilitza el valor de l’entrada, no el número de fila.']],
    ['entrada-negativa',6,(a,b,n)=>['A la taula de y = '+b+' − '+a+'x, calcula la sortida de x = −'+n+'.',b+a*n,'Restar el producte d’un terme positiu per una x negativa equival a sumar.']]
  ]);
  options('interpretar-parella',1,'parelles',[
    ['interpretar-dos-valors',7,'En una taula (hores, pàgines), què vol dir la parella (3, 48)?',['48 hores per 3 pàgines','3 hores corresponen a 48 pàgines','Entre 3 i 48 hores','3 + 48 pàgines'],1,'La primera coordenada és l’entrada en hores, i la segona són les pàgines.'],
    ['dades-a-parella',7,'Una gràfica usa x per a dies i y per a litres. El segon dia es mesuren 15 litres. Quina parella ho expressa?',['(15, 2)','(2, 13)','(2, 15)','(15, 15)'],2,'Escriu primer els dies i després els litres.'],
    ['parella-amb-zero',7,'En una taula (hores des de l’obertura, clients), hi ha la parella (0, 12). Què vol dir?',['No hi havia clients','Al cap de 12 hores hi havia zero clients','Van arribar 12 clients cada hora','En el moment d’obrir hi havia 12 clients'],3,'La primera coordenada zero representa l’instant inicial.']
  ]);
  options('inferir-regla',2,'representacions',[
    ['regla-a-partir-de-zero',9,'La taula d’una funció afí mostra (0, 4), (1, 7), (2, 10). Quina és la regla?',['y = 3x + 4','y = 4x + 3','y = 3x','y = x + 4'],0,'Per cada unitat d’entrada, y augmenta 3, i a x = 0 val 4.'],
    ['regla-amb-salts',9,'La taula d’una funció afí mostra (2, 9) i (4, 15). Quina regla hi encaixa?',['y = 6x − 3','y = 3x + 3','y = 3x + 9','y = 6x + 3'],1,'Dos passos en x donen una pujada de 6 unitats de y; el pendent és 3. Després recupera el terme fix.'],
    ['regla-amb-decreixement',9,'Una funció afí passa pels punts (1, 7) i (3, 3). Quina és?',['y = 2x + 5','y = −2x + 7','y = −2x + 9','y = 4x + 3'],2,'El pendent és (3 − 7)/(3 − 1) = −2. Amb x = 1, el terme fix és 9.']
  ]);
  group('trobar-antecedent',2,'exemples',[
    ['antecedent-directe',10,(a,b,n)=>['Si f(x) = '+a+'x + '+b+', quina entrada dona una sortida de '+(a*n+b)+'?',n,'Aïlla x després d’igualar la fórmula a la sortida indicada.']],
    ['antecedent-negatiu',10,(a,b,n)=>['Si f(x) = '+a+'x + '+b+', quina entrada dona una sortida de '+(b-a*n)+'?',-n,'Resta el terme fix i divideix entre el coeficient. El resultat pot ser negatiu.']],
    ['antecedent-de-funcio-decreixent',10,(a,b,n)=>['Si f(x) = '+b+' − '+a+'x, quina entrada dona una sortida de '+(b-a*n)+'?',n,'Aïlla la x tenint en compte que el seu coeficient és negatiu.']]
  ]);
  root.MIAlgebraicMasteryRelacions2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
