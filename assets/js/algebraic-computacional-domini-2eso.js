/* Problemes amb computacional de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.algebraic.computacional.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'computacional',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const a=r(2,5),b=r(3,6),n=r(2,4);
      const [q,v,g]=make(a,b,n);
      return num(t,q,v,'',g,g,{id,a,b,n},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  group('iterar-amb-regla-fixa',1,'iteracions',[
    ['repetir-suma',5,(a,b,n)=>['x comença a '+a+'. Repeteix '+n+' vegades: x ← x + '+b+'. Quin valor obtens?',a+n*b,'Cada repetició hi suma el mateix increment.']],
    ['repetir-producte',6,(a,b,n)=>['x comença a '+a+'. Repeteix '+n+' vegades: x ← 2·x. Quin valor obtens?',a*2**n,'Cada repetició duplica el valor que hi ha després de l’anterior.']],
    ['llegir-el-comptador',5,(a,b,n)=>['x comença a '+a+'. Es repeteix x ← x + '+b+' fins que s’arriba exactament a '+(a+n*b)+'. Quantes sumes s’han fet?',n,'Troba la diferència total i divideix pel que s’afegeix en cada repetició.']]
  ]);
  group('acumular-i-avaluar',1,'connexions',[
    ['total-inicial-no-zero',7,(a,b,n)=>['Un acumulador T comença a '+a+'. S’hi afegeixen '+n+' dades, totes de valor '+b+'. Quin serà el total?',a+n*b,'Comença amb el valor inicial i suma totes les dades.']],
    ['acumulador-amb-resta',7,(a,b,n)=>['Un acumulador T comença a '+(a+b)+'. S’hi afegeix '+n+' i després se’n resta '+b+'. Quin resultat queda?',a+n,'Cada dada modifica el total anterior, no el substitueix.']],
    ['formula-cel-la',15,(a,b,n)=>['Un full de càlcul conté A2 = '+n+'. La cel·la B2 té la fórmula ='+a+'*A2+'+b+'. Quin valor mostra B2?',a*n+b,'Substitueix el contingut d’A2 i respecta l’ordre de les operacions.']]
  ]);
  options('logica-de-predicats',1,'logica',[
    ['conjuncio-dos-limits',9,'Quin enter compleix x &gt; 2 I x &lt; 5?',['2','3','5','6'],1,'Les dues condicions han de ser certes alhora.'],
    ['disjuncio-de-dues-regles',10,'Quan és certa la condició «x és negatiu O x és més gran que 4»?',['Amb x = 0','Amb x = 2','Amb x = 5','Només quan compleix totes dues condicions'],2,'N’hi ha prou que es compleixi una sola de les dues condicions.'],
    ['llindar-inclusiu',11,'La regla diu «poden participar les persones de 12 anys o més». Quina condició ho expressa?',['edat &gt; 12','edat &lt; 12','edat = 12','edat ≥ 12'],3,'La paraula «o més» inclou el mateix 12.']
  ]);
  options('reconeixer-ordre-i-iteracio',1,'algorismes',[
    ['ordre-sumar-multiplicar',12,'Volem calcular (x + 3)·2. Quin algorisme és correcte?',['Suma 3 i després multiplica per 2','Multiplica per 2 i després suma 3','Resta 3 i després multiplica per 2','Multiplica el 3 per 2 i no canviïs x'],0,'Les operacions del parèntesi s’han de fer primer.'],
    ['ordre-per-invertir',12,'Un algorisme multiplica per 3 i després suma 2. Com el desfaries?',['Divideix per 3 i després resta 2','Resta 2 i després divideix per 3','Suma 2 i després divideix per 3','Repeteix les instruccions originals'],1,'Per desfer operacions, aplica les inverses en ordre contrari.'],
    ['identificar-repeticio',17,'Quina instrucció conté una iteració?',['Llegeix un valor una vegada','Si x és positiu, suma 1','Repeteix cinc cops: suma 1 a x','Posa x a zero'],2,'En una iteració, un conjunt d’instruccions es torna a executar.']
  ]);
  group('traçar-sequencia',2,'algorismes',[
    ['multiplicar-i-sumar',1,(a,b,n)=>['x ← '+a+'. Després x ← x·'+b+' i x ← x + '+n+'. Quin és el valor final?',a*b+n,'El segon pas rep el resultat del primer.']],
    ['sumar-i-multiplicar',2,(a,b,n)=>['x ← '+a+'. Després x ← x + '+n+' i x ← x·'+b+'. Quin és el valor final?',b*(a+n),'Fes la suma abans de multiplicar. Canviar-ne l’ordre modifica el resultat.']],
    ['guardar-estat-intermedi',1,(a,b,n)=>['x ← '+a+'; y ← x; x ← x + '+b+'; y ← y + x. Quant val y al final?',2*a+b,'El primer y conserva el valor inicial d’x. L’últim pas suma aquest y i la x actualitzada.']]
  ]);
  group('triar-branca-i-aplicar-la',2,'condicionals',[
    ['branca-certa',3,(a,b,n)=>['x ← '+(a+b)+'. Si x és més gran que '+a+', resta-hi '+b+'; si no, multiplica-la per 2. Quant val x al final?',a,'Avalua la condició abans de modificar x i executa només la branca certa.']],
    ['branca-falsa',3,(a,b,n)=>['x ← '+a+'. Si x és més gran que '+(a+b)+', suma-hi '+b+'; si no, multiplica-la per 2. Quant val x al final?',2*a,'La condició és falsa; aplica només la instrucció del «si no».']],
    ['condicional-paritat',4,(a,b,n)=>['x ← '+(2*a+1)+'. Si x és parell, divideix-la per 2. Si és senar, suma-hi '+b+'. Quant val x al final?',2*a+1+b,'Comprova la paritat del valor inicial abans d’aplicar l’operació que correspongui.']]
  ]);
  group('bucle-mentre',2,'iteracions',[
    ['mentre-sortida',8,(a,b,n)=>['x ← '+a+'. Mentre x sigui menor que '+(a+n*b-1)+', fes x ← x + '+b+'. Quant val x quan el bucle s’atura?',a+n*b,'Revisa la condició abans de cada suma i atura’t al primer valor que deixa de complir-la.']],
    ['mentre-comptar-passos',8,(a,b,n)=>['x ← '+(a+n*b)+'. Mentre x sigui més gran que '+a+', fes x ← x − '+b+'. Quantes vegades executes la resta?',n,'El bucle s’atura quan el valor arriba al límit, ja que l’operador és estrictament més gran.']],
    ['mentre-condicio-ja-falsa',8,(a,b,n)=>['x ← '+(a+b)+'. Mentre x sigui menor que '+a+', fes x ← x + '+n+'. Quantes vegades s’executa la suma?',0,'La condició es comprova abans d’entrar al bucle i ja falla al començament.']]
  ]);
  options('depurar-i-generalitzar',2,'depuracio',[
    ['corregir-una-iteracio-extra',13,'El primer terme val 5, i cada terme següent suma 3. Un programa comença amb 5 i suma 3 cinc cops per trobar el cinquè terme. Què cal canviar?',['Començar amb 3','Sumar 3 quatre cops','Restar 3 cinc cops','Mantenir el programa'],1,'El 5 inicial ja ocupa la posició 1; arribar a la posició 5 requereix quatre salts.'],
    ['convertir-regla-a-full',14,'A2 conté la quantitat d’hores. Quina fórmula de full de càlcul dona 7 € fixos més 4 € per hora?',['=7*A2+4','=4*A2','=7+4*A2','=A2+11'],2,'Multiplica les hores de la cel·la pel preu unitari i afegeix la quota fixa.'],
    ['algorisme-terme-general',16,'Una successió comença amb 4 i augmenta 2 cada cop. Quin fragment calcula el terme de posició n, amb n ≥ 1?',['Inicia x a 2. Suma 4 n vegades.','Inicia x a 4. Suma 2 n vegades.','Inicia x a 4. Multiplica per 2 n − 1 vegades.','Inicia x a 4. Suma 2 n − 1 vegades.'],3,'La posició 1 ja està donada; a la posició n hi hem aplicat n − 1 increments.']
  ]);
  root.MIAlgebraicMasteryComputacional2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
