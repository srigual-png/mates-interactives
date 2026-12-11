/* Recomptes sistemàtics de 2n ESO: deu famílies reals; N1 i N2. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.recomptes.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const norm=s=>String(s).trim();
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,anchor,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,familyAnchor:anchor,diff:level})}))});
  function ex(type,question,correct,wrong,guide,solution,check,facts,openHint){
    correct=String(correct);const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {type,topicId:'recomptes',course:'2n',question,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint};
  }
  function num(t,q,value,h,s,f){
    const c=String(value),check=x=>/^\d+$/.test(norm(x))&&Number(norm(x))===value;
    return ex(t,q,c,[value+1,value+2,value+4,Math.max(0,value-1)],h,s,check,f,'Escriu només el nombre.');
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const labels=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((x,j)=>'<b>'+labels[j]+'.</b> '+x).join('<br>')+'<br>Escriu o tria la lletra.',
      labels[i],labels,guide,solution,x=>norm(x).toUpperCase()===labels[i],facts,'Indica només la lletra.');
  }
  function multiplication(mode){
    const a=r(2,5),b=r(3,5),c=r(2,4),d=r(2,3);
    const sizes=mode===0?[a,b]:mode===1?[a,b,c]:[a,b,c,d],v=sizes.reduce((p,n)=>p*n,1);
    const q=mode===0?'Hi ha '+a+' camises i '+b+' pantalons. Quants conjunts d’una camisa i un pantaló pots triar?':
      mode===1?'Un menú ofereix '+a+' primers, '+b+' segons i '+c+' postres. Quants menús d’un plat de cada hi ha?':
      'Un giny permet triar un de '+a+' colors, una de '+b+' vores, un de '+c+' fons i una de '+d+' figures independents. Quantes configuracions hi ha?';
    return num([1,2,3][mode],q,v,'Multiplica les opcions de les tries independents.',sizes.join(' × ')+' = '+v+'.',{oracle:'product',sizes});
  }
  function list(mode){
    const letters=['A','B','C'].slice(0,mode===1?3:2),digits=['1','2','3'].slice(0,mode===1?2:3),suffixes=mode===2?['x','y']:[''];
    const all=letters.flatMap(a=>digits.flatMap(b=>suffixes.map(c=>a+b+c)));
    const missing=mode===1?all[2]:all[r(1,all.length-1)],partial=all.filter(x=>x!==missing);
    const opts=[missing,partial[0],partial.at(-1),'D4'];const order=mix(opts);
    const q='Els codis tenen una lletra de '+letters.join(', ')+', una xifra de '+digits.join(', ')+
      (mode===2?' i una terminació de '+suffixes.join(', '):'')+'. Aquesta llista té un codi que falta: '+partial.join(', ')+'. Quin codi hi falta?';
    return choice(5,q,order,order.indexOf(missing),'Revisa les possibilitats agrupant-les per la primera lletra i segueix l’ordre de les altres posicions.',
      'La llista completa és '+all.join(', ')+'.',{oracle:'list',letters,digits,suffixes,partial,opts:order});
  }
  function duplicates(mode){
    const items=mode===0?['AB','BA','AC','BC']:mode===1?['A1','B2','A1','B1']:['01','10','11','10'];
    const grouped=mode===0?items.map(s=>s.split('').sort().join('')):items;
    const cnt=new Set(grouped).size;
    return num(6,'A la llista '+items.join(', ')+', quants casos diferents hi ha? '+(mode===0?'Són parelles sense ordre: AB i BA són el mateix cas.':'Són codis ordenats: només les còpies exactes són el mateix cas.'),
      cnt,'Detecta els elements que representen exactament el mateix cas sota la regla indicada.',
      'La llista sense duplicats és '+[...new Set(grouped)].join(', ')+'.',{oracle:'duplicate',items,mode});
  }
  function pairs(mode){
    const n=r(5,9),v=mode===0?n*(n-1)/2:mode===1?n*(n+1)/2:n-1;
    const q=mode===0?'D’un grup de '+n+' persones se’n trien dues sense rols diferents. Quantes parelles diferents es poden fer?':
      mode===1?'Hi ha '+n+' colors. De quantes maneres pots triar dos colors sense ordre si es permet escollir el mateix color dues vegades?':
      'D’un grup de '+n+' persones es vol fer una parella que contingui necessàriament la mateixa persona indicada. Quantes parelles s’hi poden fer?';
    return num(mode===1?13:7,q,v,'No comptis una parella dues vegades quan intercanvies l’ordre.',
      mode===0?n+' × '+(n-1)+' compta cada parella dues vegades: divideix per 2.':mode===1?'Compta les parelles diferents i afegeix les '+n+' parelles de dos colors iguals.':'La persona fixa pot triar qualsevol de les '+(n-1)+' altres persones.',
      {oracle:'pairs',n,mode});
  }
  function codes(mode,repeat){
    const n=r(5,8),p=mode===0?2:mode===1?3:4;
    const counts=Array.from({length:p},(_,i)=>repeat?(mode===1?(i===0?3:n):n):(mode===2&&i===0?1:n-i));
    const v=counts.reduce((x,y)=>x*y,1),prefix=repeat?
      (mode===1?'Un codi té una lletra de tres possibles i dues xifres triades entre '+n+' xifres. Es poden repetir les xifres. ':
        'Un codi de '+p+' posicions utilitza '+n+' xifres diferents disponibles. Es poden repetir i es permet començar per zero. '):
      'Un codi de '+p+' posicions es fa amb '+n+' xifres diferents, sense repetir-ne cap i permetent zero a l’inici. '+(mode===2?'La primera xifra ja està fixada. ':'');
    return num(repeat?9:8,prefix+'Quants codis hi ha?',v,'Compta les possibilitats de cada posició i tingues en compte la repetició.',
      'Les opcions per posició són '+counts.join(', ')+'; producte: '+v+'.',{oracle:'codes',n,p,mode,repeat});
  }
  function restriction(mode){
    if(mode===0){
      const n=r(4,8),v=(n-1)*n*n;
      return num(10,'Disposem de les xifres de 0 a '+(n-1)+' i es permet repetir. Quants nombres de tres xifres podem formar? La primera no pot ser zero.',
        v,'Tracta la primera posició per separat.','A dalt de tot hi ha '+(n-1)+' opcions; les altres posicions en tenen '+n+'.',{oracle:'restrict',mode,n,p:3});
    }
    const n=r(3,5),p=mode===1?3:2,v=mode===1?n**p-(n-1)**p:n*n-1;
    return num(14,mode===1?'Fem codis de tres lletres amb una selecció de '+n+' lletres, que inclou A. Es permet repetir. Quants contenen almenys una A?':
      'Fem codis de dues lletres amb '+n+' lletres disponibles, amb repetició. Només es prohibeix el codi AA. Quants codis són admesos?',
      v,mode===1?'Resta dels codis totals els que no tenen cap A.':'Compta tots els codis i resta el cas prohibit.',
      'Hi ha '+n**p+' codis totals. En restar els prohibits, en queden '+v+'.',{oracle:'restrict',mode,n,p});
  }
  function reverse(mode){
    const a=r(4,8),b=r(2,6),c=r(2,4),given=mode===0?[a]:mode===1?[a,b]:[b,c],x=mode===2?a:mode===0?b:c,total=x*given.reduce((p,n)=>p*n,1);
    return num(11,mode===0?'Una gelateria ofereix '+a+' gustos i diferents tipus de con. Hi ha '+total+' combinacions d’un gust i un con. Quants tipus de con ofereix?':
      mode===1?'Un codi té '+a+' primeres lletres possibles i '+b+' segones lletres possibles. La tercera posició és una xifra. Hi ha '+total+' codis. Quantes xifres hi ha disponibles?':
      'Un conjunt de roba té una camisa, un dels '+b+' pantalons i un dels '+c+' parells de sabates. Hi ha '+total+' conjunts. Quantes camises hi ha?',
      x,'Divideix el total pel producte de les opcions conegudes.','El factor desconegut és '+total+' ÷ ('+given.join(' × ')+') = '+x+'.',
      {oracle:'reverse',total,given});
  }
  function tree(mode){
    const a=r(2,4),b=r(2,5),c=r(2,4),arity=mode===0?[a,b]:mode===1?[a,b,c]:[a,b];
    const total=arity.reduce((p,n)=>p*n,1);
    if(mode===2){
      const labels=['Primer nivell: '+a+' branques, cadascuna amb '+b+' sortides','Primer nivell: '+a+' branques que acaben sense cap sortida','Primer nivell: una branca, amb '+b+' sortides','Té '+(a+b)+' sortides a cada primera branca'];
      return choice(12,'Una tria té '+a+' opcions. Cadascuna admet '+b+' segones opcions. Quin esquema d’arbre explica tots els casos?',
        labels,0,'Cada opció inicial té una branca pròpia. Després cadascuna es divideix en totes les seves continuacions.',
        'L’arbre correcte té '+a+' branques inicials i '+b+' continuacions a cadascuna.',{oracle:'treeChoice',a,b});
    }
    const markup='<ul><li>Arrel: '+a+' branques'+(mode===0?'<ul><li>Cada branca: '+b+' sortides finals</li></ul>':
      '<ul><li>Cada branca: '+b+' branques intermèdies<ul><li>Cadascuna té '+c+' sortides finals</li></ul></li></ul>')+'</li></ul>';
    return num(12,'Quantes fulles, és a dir, opcions finals, té aquest arbre?'+markup,total,
      'Segueix cada nivell de branques fins al final; compta totes les fulles.',
      'Com que la quantitat de sortides és igual a cada nivell: '+arity.join(' × ')+' = '+total+'.',{oracle:'product',sizes:arity});
  }
  function wrong(mode){
    const a=r(4,7),b=r(3,5);
    const q=mode===0?'Amb '+a+' camises i '+b+' pantalons, algú diu que hi ha '+(a+b)+' conjunts possibles. Què ha oblidat?':
      mode===1?'Per formar un codi amb dues xifres diferents d’un conjunt de '+a+', algú fa '+a+' × '+a+'. Què ha oblidat?':
      'Per triar dues persones sense rols, algú compta «Joan, Alba» i «Alba, Joan» com a casos diferents. Què ha oblidat?';
    return choice(15,q,['Cal multiplicar les opcions independents en lloc de sumar-les','Després de la primera tria queda una opció menys','L’ordre no diferencia una parella sense rols','El recompte original és correcte'],mode,
      'Repassa si les tries són independents, si hi ha repetició i si l’ordre compta.',
      ['Els conjunts es formen combinant una peça de cada tipus.','La xifra ja utilitzada no es pot tornar a triar.','Intercanviar l’ordre no crea una parella nova.'][mode],{oracle:'label',i:mode});
  }
  const tasks=[
    task('principi-multiplicatiu',1,'producte',[['combinar-dues-tries',()=>multiplication(0)],['combinar-tres-tries',()=>multiplication(1)],['combinar-quatre-tries',()=>multiplication(2)]]),
    task('llista-sistematica',2,'llistes',[['trobar-codi-absent-duna-fila',()=>list(0)],['trobar-codi-des-de-la-columna',()=>list(1)],['trobar-combinacio-amb-tres-posicions',()=>list(2)]]),
    task('deteccio-duplicats',1,'llistes',[['identificar-parella-invertida',()=>duplicates(0)],['eliminar-codi-exactament-repetit',()=>duplicates(1)],['distingir-inversio-i-copia-exacta-en-codis',()=>duplicates(2)]]),
    task('parelles-sense-ordre',2,'ordre',[['comptar-parelles-de-persones',()=>pairs(0)],['comptar-parelles-amb-opcions-digual-tipus',()=>pairs(1)],['comptar-parelles-que-inclouen-una-persona-fixa',()=>pairs(2)]]),
    task('codis-sense-repeticio',2,'repeticio',[['formar-dos-digits-diferents',()=>codes(0,false)],['formar-tres-digits-diferents',()=>codes(1,false)],['comptar-amb-primer-digit-fix',()=>codes(2,false)]]),
    task('codis-amb-repeticio',1,'repeticio',[['formar-dos-digits-amb-repeticio',()=>codes(0,true)],['barrejar-lletra-i-xifres-repetibles',()=>codes(1,true)],['comptar-quatre-posicions-independents',()=>codes(2,true)]]),
    task('recompte-amb-restriccions',2,'restriccions',[['excloure-zero-en-primera-posicio',()=>restriction(0)],['comptar-almenys-una-lletra',()=>restriction(1)],['restar-un-codi-prohibit',()=>restriction(2)]]),
    task('desfer-principi-multiplicatiu',1,'producte',[['recuperar-segon-factor',()=>reverse(0)],['recuperar-tercer-factor',()=>reverse(1)],['recuperar-primer-factor',()=>reverse(2)]]),
    task('representacio-arbre',1,'arbres',[['comptar-fulles-dun-arbre-de-dues-etapes',()=>tree(0)],['comptar-fulles-dun-arbre-de-tres-etapes',()=>tree(1)],['seleccionar-larbre-de-les-tries',()=>tree(2)]]),
    task('errors-de-recompte',1,'errors',[['detectar-suma-en-lloc-de-producte',()=>wrong(0)],['detectar-que-no-es-pot-repetir',()=>wrong(1)],['detectar-doble-recompte-de-parelles',()=>wrong(2)]])
  ];
  root.MINumericMasteryRecomptes2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
