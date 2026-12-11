/* Problemes amb funcionslineals de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.funcionslineals.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'funcionslineals',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const a=r(2,5),b=r(3,7),n=r(5,9);
      const [q,v,g]=make(a,b,n);
      return num(t,q,v,'',g,g,{id,a,b,n},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('classificar-per-la-forma',1,'tipus',[
    ['reconeixer-lineal',1,'Quina és una funció lineal no constant?',['y = 3x','y = 3x + 2','y = 3','y = x²'],0,'La regla lineal té forma y = mx, sense terme independent.'],
    ['reconeixer-constant',4,'Quina funció té gràfic horitzontal?',['y = x','y = 3','y = x + 3','y = −3x'],1,'Un gràfic horitzontal té el mateix valor de y per a totes les x.'],
    ['reconeixer-constant-zero',4,'Quina propietat té la funció y = 0?',['Té pendent 1','Creix amb x','És constant i passa per l’origen','No és una funció'],2,'L’ordenada és sempre zero: la recta és l’eix horitzontal.']
  ]);
  options('proporcionalitat-directa',1,'origen',[
    ['proporcionalitat-amb-valor-fix',5,'Una tarifa cobra 3 € d’entrada i 2 € per hora. Hi ha proporcionalitat directa entre temps i preu total?',['Sí: tota recta és proporcionalitat','No: a 0 hores el preu és 3 €','Sí: el preu puja a ritme constant','No: el preu baixa cada hora'],1,'Una proporcionalitat directa ha de passar per (0, 0).'],
    ['reconeixer-taula-proporcional',5,'Quina taula expressa una proporcionalitat directa?',['(1,3), (2,5), (3,7)','(1,2), (2,2), (3,2)','(1,3), (2,6), (3,9)','(1,3), (2,6), (3,8)'],2,'Els tres quocients y/x han de ser iguals. Només 3/1 = 6/2 = 9/3.'],
    ['efecte-de-doblar',5,'En una proporcionalitat directa, què passa amb la sortida quan es duplica l’entrada?',['S’hi suma 2','Sempre s’anul·la','Es manté','També es duplica'],3,'Si y = mx, duplicar x duplica el producte.']
  ]);
  group('llegir-pendent',1,'pendent',[
    ['pendent-positiu',2,(a,b,n)=>['Quin pendent té y = '+a+'x + '+b+'?',a,'El pendent és el coeficient de x.']],
    ['pendent-negatiu',2,(a,b,n)=>['Quin pendent té y = '+b+' − '+a+'x?',-a,'El pendent inclou el signe del terme que multiplica x.']],
    ['taxa-en-context',10,(a,b,n)=>['Una factura segueix y = '+a+'x + '+b+', amb x en hores i y en euros. Quants euros més costa una hora addicional?',a,'El pendent indica quant canvia la sortida quan l’entrada augmenta 1.']]
  ]);
  group('llegir-ordenada',1,'origen',[
    ['ordenada-positiva',3,(a,b,n)=>['Quina ordenada a l’origen té la recta y = '+a+'x + '+b+'?',b,'Amb x = 0, el terme amb x desapareix.']],
    ['ordenada-zero',3,(a,b,n)=>['Quina ordenada a l’origen té la recta y = '+a+'x?',0,'Sense terme independent, la recta passa per l’origen.']],
    ['valor-fix-contextual',11,(a,b,n)=>['Una factura segueix y = '+a+'x + '+b+', amb x en hores i y en euros. Quants euros es paguen abans d’utilitzar cap hora?',b,'Avalua a x = 0 per trobar la part fixa.']]
  ]);
  options('pertinenca-i-regla',1,'forma',[
    ['pertinenca-substitucio',8,'Quin punt pertany a la recta y = 2x − 1?',['(1, 2)','(2, 3)','(0, 0)','(−1, 1)'],1,'Substitueix la primera coordenada a la fórmula. Amb x = 2 dona y = 3.'],
    ['no-pertinenca',8,'Quin punt NO és a la recta y = x + 3?',['(0, 3)','(1, 4)','(2, 6)','(−1, 2)'],2,'Quan x val 2, la fórmula dona 5, no 6.'],
    ['funcio-front-equacio',17,'Quina expressió dona una sortida y per a qualsevol entrada x, en lloc de demanar un únic valor d’x?',['2x + 1 = 9','x − 4 = 0','x = 8','y = 2x + 1'],3,'La regla funcional conserva lliure l’entrada i expressa la sortida en termes d’aquesta.']
  ]);
  group('avaluacio-funcio',1,'exemples',[
    ['avaluar-directament',12,(a,b,n)=>['Si y = '+a+'x + '+b+', quant val y per x = '+n+'?',a*n+b,'Substitueix i aplica primer la multiplicació.']],
    ['avaluar-amb-entrada-negativa',12,(a,b,n)=>['Si y = '+a+'x + '+b+', quant val y per x = −'+n+'?',b-a*n,'Multiplica pel valor negatiu abans de sumar el terme fix.']],
    ['llegir-sortida-dibuixada',15,(a,b,n)=>['A la recta s’hi indiquen els punts (0, '+b+'), (1, '+(a+b)+') i (2, '+(2*a+b)+'). Quina és l’ordenada del punt dibuixat amb abscissa 2?',2*a+b,'L’ordenada és el segon nombre de la parella que comença per 2.']]
  ]);
  options('inferir-expressio-afi',2,'context',[
    ['regla-de-taula',6,'Una funció afí passa per (1, 5) i (3, 9). Quina expressió es correspon amb aquestes dades?',['y = 2x + 3','y = 4x + 1','y = 2x + 5','y = 3x + 2'],0,'El pendent és la pujada 4 dividida pel salt 2. Si x = 1 i y = 5, el terme fix és 3.'],
    ['regla-de-grafic',14,'Una recta talla l’eix vertical a 6 i passa pel punt (2, 0). Quina equació té?',['y = 3x + 6','y = −3x + 6','y = −2x + 6','y = 6x − 3'],1,'Parteix de l’ordenada 6. De 0 a 2 en x, baixa 6: pendent −3.'],
    ['regla-de-tarifa',9,'El lloguer cobra 4 € inicials i 3 € per hora. Quina fórmula dona el cost y segons les x hores?',['y = 4x + 3','y = 3x','y = 3x + 4','y = 7x'],2,'El cost fix és l’ordenada; el cost per hora és el pendent.']
  ]);
  group('pendent-entre-dos-punts',2,'pendent',[
    ['pendent-salt-mes-u',7,(a,b,n)=>['Una recta passa pels punts (1, '+b+') i (4, '+(b+3*a)+'). Quin pendent té?',a,'Divideix el canvi de y pel canvi de x, que és 3.']],
    ['pendent-descendent',7,(a,b,n)=>['Una recta passa per (−2, '+(b+4*a)+') i (2, '+b+'). Quin pendent té?',-a,'La recta baixa una quantitat positiva quan x augmenta en quatre unitats: el pendent és negatiu.']],
    ['pendent-amb-recta-horitzontal',7,(a,b,n)=>['Una recta passa per (−'+n+', '+b+') i ('+a+', '+b+'). Quin pendent té?',0,'Les ordenades són iguals: el numerador del quocient és zero.']]
  ]);
  group('inversio-i-comparacio',2,'context',[
    ['deduir-entrada-de-sortida',13,(a,b,n)=>['La recta y = '+a+'x + '+b+' dona y = '+(a*n+b)+'. Quant val x?',n,'Aïlla x: resta la part fixa i divideix pel pendent.']],
    ['diferencia-de-tarifes',16,(a,b,n)=>['El servei A costa '+a+' € fixos més '+b+' €/h. B té el mateix preu fix i cobra '+(b+1)+' €/h. Quants euros més costa B per '+n+' hores?',n,'Calcula els dos costos o observa que l’increment és 1 € per cada hora.']],
    ['punt-digualtat-tarifes',16,(a,b,n)=>['La tarifa A és y = '+b+'x + '+(a+n)+' i la B és y = '+(b+1)+'x + '+a+'. Quantes hores fan coincidir els preus?',n,'Iguala les dues fórmules i agrupa els termes amb x.']]
  ]);
  root.MIAlgebraicMasteryFuncionsLineals2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
