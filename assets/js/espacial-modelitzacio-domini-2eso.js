/* Modelització i connexions geomètriques de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.modelitzacio.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'modelitzacio',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const k=r(2,6),a=3*k,b=4*k,c=5*k;
      const [q,v,u,g]=make(a,b,c,k);
      return num(t,q,v,u,g,g,{id,a,b,c,k},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g,variant])=>[id,()=>({
      ...choice(t,q,opts,i,g,g,{id},anchor),...(variant?{variantId:variant,difficultyVariant:variant}:{})
    })])));
  }
  options('triar-eina',1,'triar',[
    ['triar-escala',6,'Tens una distància de 4 cm mesurada en un plànol i en coneixes l’escala. Quina eina permet trobar la distància real?',['Escala i conversió d’unitats','Pitàgores','Fórmula de l’àrea','Probabilitat'],0,'L’escala relaciona directament les longituds de la representació i de la realitat.'],
    ['triar-pitagores',6,'Coneixes els dos costats d’un pati rectangular. Quina eina és més directa per trobar la diagonal?',['Mitjana aritmètica','Teorema de Pitàgores','Escala del plànol','Àrea d’un triangle'],1,'Els dos costats formen un angle recte i fan de catets del triangle que té la diagonal per hipotenusa.'],
    ['triar-triangles-semblants',6,'Vols trobar l’altura d’un fanal a partir de les ombres simultànies del fanal i d’un pal d’altura coneguda. Quina eina és més directa?',['Àrea d’un quadrat','Mitjana de les ombres','Triangles semblants i proporcionalitat','Volum aproximat'],2,'Si les verticals i el terra són comparables, els raigs del Sol formen triangles semblants.']
  ]);
  options('interpretar-model-lineal',1,'connexions',[
    ['model-constant',9,'Un dipòsit no rep ni perd aigua. Quina forma té la gràfica del volum d’aigua respecte del temps?',['Horitzontal','Creixent que passa per l’origen','Decreixent','Vertical'],0,'El volum no varia: el model és constant.'],
    ['model-proporcional',9,'Cada rajola afegida costa 2 € i no hi ha cap preu fix. Quin model expressa el cost y per x rajoles?',['y = 2 + x','y = 2x','y = 2','y = x/2 + 2'],1,'El cost és proporcional al nombre de rajoles i és zero si no en compres cap.'],
    ['model-afi',9,'Un lloguer cobra 5 € de gestió i 2 € per hora. Quin model dona el preu y en funció del nombre d’hores x?',['y = 2x','y = 5x','y = 5 + 2x','y = 2 + 5x'],2,'Hi ha una part fixa de 5 € i 2 € més per cada hora.']
  ]);
  options('triar-equacio-escala',1,'interpretar',[
    ['maqueta-amb-mateixes-unitats',10,'En una maqueta 1:50, una peça fa 4 cm. Si x és la mida real en cm, quina expressió dona x?',['x = 4 × 50','x = 4 ÷ 50','x = 50 ÷ 4','x = 4 + 50'],0,'Per passar de la maqueta a la realitat, multiplica la longitud pel denominador.', 'scale'],
    ['reduir-per-fer-el-dibuix',10,'Volem dibuixar una paret de 400 cm a escala 1:50. Si d és la longitud dibuixada en cm, quina expressió dona d?',['d = 400 × 50','d = 400 ÷ 50','d = 50 ÷ 400','d = 400 − 50'],1,'Per passar de la realitat al dibuix divideix pel denominador.', 'scale'],
    ['canviar-unitats-amb-escala',10,'En un plànol 1:100 dues marques són a 7 cm. Si d és la llargada real en metres, quina expressió és correcta?',['d = 7 × 100','d = 7 / 100','d = (7 × 100) / 100','d = (7 + 100) / 100'],2,'Multiplica per 100 per obtenir els centímetres reals i divideix per 100 per passar-los a metres.', 'scale']
  ]);
  group('diagonal-i-escala',2,'passos',[
    ['diagonal-real',1,(a,b,c,k)=>['Un plànol a 1:200 mostra un rectangle de '+a+' × '+b+' cm. Quants metres fa la diagonal a la realitat?',2*c,'m','Fes Pitàgores al dibuix i converteix la diagonal a metres reals.']],
    ['diagonal-dibuixada',1,(a,b,c,k)=>['Un pati rectangular de '+2*a+' × '+2*b+' m es dibuixa a 1:200. Quant ha de fer la diagonal al dibuix?',c,'cm','Troba la diagonal real i divideix els centímetres reals per 200.']],
    ['costat-real-des-diagonal',1,(a,b,c,k)=>['Un plànol a 1:200 mostra la diagonal d’un rectangle de '+c+' cm i un costat de '+a+' cm. Quant fa l’altre costat a la realitat?',2*b,'m','Troba el catet desconegut al plànol i converteix-lo a la mida real.']]
  ]);
  group('perimetre-i-semblanca',2,'connexions',[
    ['perimetre-rectangle-ampliat',2,(a,b,c,k)=>['Un rectangle de '+a+' × '+b+' cm es duplica en cada dimensió. Quin perímetre té l’ampliació?',4*(a+b),'cm','Calcula el perímetre inicial i duplica’l, igual que les longituds.']],
    ['perimetre-de-loriginal',2,(a,b,c,k)=>['Un rectangle ampliat de '+2*a+' × '+2*b+' cm s’ha obtingut amb raó 2. Quin era el perímetre original?',2*(a+b),'cm','Troba el perímetre ampliat i divideix-lo per la raó.']],
    ['increments-del-contorn',2,(a,b,c,k)=>['Una peça rectangular de '+a+' × '+b+' cm s’amplia amb raó 3. Quants centímetres més fa el perímetre nou?',4*(a+b),'cm','Un perímetre triple té un increment de dues vegades l’inicial.']]
  ]);
  group('distancia-i-recorregut',2,'connexions',[
    ['estalviar-moviment',4,(a,b,c,k)=>['Un robot va de (0, 0) a ('+a+', '+b+'). Quantes unitats estalvia si va en línia recta en lloc d’anar primer en horitzontal i després en vertical?',a+b-c,'','Compara la suma de desplaçaments amb la diagonal.']],
    ['deduir-recorregut-dreta',4,(a,b,c,k)=>['Entre dos punts, la drecera fa '+c+' unitats; el desplaçament vertical fa '+b+' unitats. Quant fa el recorregut horitzontal més vertical?',a+b,'','Dedueix el desplaçament horitzontal amb Pitàgores abans de sumar.']],
    ['perimetre-real-de-quadrícula',7,(a,b,c,k)=>['La zona d’un parc és rectangular, amb vèrtexs (0, 0), ('+a+', 0), ('+a+', '+b+') i (0, '+b+'). Cada unitat representa 2 m. Quin és el perímetre real?',4*(a+b),'m','Llegeix les dimensions en unitats, calcula el contorn i, al final, aplica l’escala.']]
  ]);
  group('cubs-i-volum',2,'passos',[
    ['cubs-faltants-amb-dues-torres',5,(a,b,c,k)=>['Una base de 2 × 2 conté dues piles de '+k+' cubs; els altres dos llocs són buits. Quants cubs cal afegir perquè el prisma faci '+(k+1)+' cubs d’altura?',4*(k+1)-2*k,'','Resta els cubs existents del total que ha de tenir el prisma.']],
    ['volum-fisic-per-piles',8,(a,b,c,k)=>['Una figura conté dues piles de '+k+' cubs i una pila de '+(k+1)+' cubs. Cada cub fa 2 cm d’aresta. Quin volum té tota la figura?',8*(3*k+1),'cm³','Suma els cubs i multiplica pel volum de cada cub, que és 8 cm³.']],
    ['volum-material-que-falta',8,(a,b,c,k)=>['Un cub de 2 × 2 × 2 posicions té '+k+' peces posades. Cada peça és un cub d’aresta de 3 cm. Quin volum de material falta per omplir-lo?',27*(8-k),'cm³','Resta les peces posades de les vuit posicions i multiplica pel volum de cada peça.']]
  ]);
  options('formular-model',2,'triar',[
    ['formula-distancia-escala',10,'Una escala de 10 m arriba a 8 m d’altura en una paret vertical. Si x és la distància entre el peu i la paret, quina equació ho modelitza?',['x + 8 = 10','x² + 8² = 10²','x² = 10² + 8²','x + 10 = 8'],1,'L’escala és la hipotenusa i els altres dos costats són els catets.','pitagores'],
    ['formula-altura-ombra',10,'Un pal de 2 m fa una ombra de 3 m. Un arbre fa una ombra de 9 m en les mateixes condicions. Si x és l’altura de l’arbre, quina proporció ho modelitza?',['x/2 = 3/9','x + 3 = 9','x/9 = 2/3','x/9 = 3/2'],2,'Mantén altura/ombra als dos objectes per no invertir la proporció.','shadows'],
    ['formula-recuperar-ombra',10,'Un pal de 2 m fa una ombra de 3 m. Un arbre de 8 m fa una ombra de longitud s amb el mateix angle solar. Quina equació ho modelitza?',['s = 8 − 3','s/8 = 2/3','s + 8 = 5','s/8 = 3/2'],3,'Compara les ombres per unitat d’altura de tots dos objectes.','shadows']
  ]);
  group('model-amb-dues-relacions',3,'passos',[
    ['cable-a-partir-dombres',3,(a,b,c,k)=>['Un pal vertical de 3 m fa una ombra de 4 m. En el mateix instant, una torre vertical fa una ombra de '+b+' m. Des del cim es tensa un cable fins a un punt del terra a '+b+' m de la base, sobre terreny pla. Quina longitud té el cable?',c,'m','Deduïm l’altura de la torre a partir de les ombres i després apliquem Pitàgores amb la separació horitzontal.']],
    ['separacio-a-partir-del-cable-i-lombra',3,(a,b,c,k)=>['Un pal de 3 m fa 4 m d’ombra i una torre vertical en fa '+b+' m en les mateixes condicions. Un cable tens de '+c+' m uneix el cim de la torre amb el terra pla. A quina distància de la base queda l’ancoratge?',b,'m','Calcula l’altura amb la semblança. Amb el cable com a hipotenusa, recupera l’altre catet.']],
    ['ombra-des-del-cable',3,(a,b,c,k)=>['Un cable de '+c+' m va del cim d’una torre vertical a un punt del terra pla situat a '+b+' m de la base. Al mateix instant, un pal vertical de 3 m fa una ombra de 4 m. Quina llargada té l’ombra de la torre?',b,'m','Calcula l’altura de la torre amb Pitàgores i després aplica l’angle solar comú per relacionar les ombres.']]
  ]);
  root.MIEspacialMasteryModelitzacio2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
