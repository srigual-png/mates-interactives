/* Pitàgores de Mesura de 2n: nuclis didàctics revisats, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.pitagores.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'pitagores',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u;
    };
    return ex(t,q,show(v),[v+1,v+2,v*10,v/10,v+3].map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  function triple(){const k=r(1,4);return [3*k,4*k,5*k];}
  function hyp(m){
    const opts=[['El costat AB','El costat BC','El costat AC','No té hipotenusa'],
      ['El costat oposat a l’angle recte','El costat més curt','El costat que toca l’angle recte','Qualsevol dels costats'],
      ['La hipotenusa és la de longitud 3','La hipotenusa és la de longitud 4','La hipotenusa és la de longitud 5','No es pot saber']][m];
    const q=['En el triangle rectangle ABC, l’angle recte és a A. Quin costat n’és la hipotenusa?',
      'Quina frase identifica la hipotenusa d’un triangle rectangle sense haver de mesurar els costats?',
      'Un triangle rectangle té costats de 3, 4 i 5 cm. Quin costat n’és la hipotenusa?'][m];
    const i=[1,0,2][m];
    return choice(1,q,opts,i,'Busca el costat oposat a l’angle de 90°.',opts[i]+'.',{oracle:'label',i},'triangle');
  }
  function direct(m){
    const [a,b,c]=triple();
    if(m===1)return num(2,'Els catets mesuren '+a+' cm i '+b+' cm. Quant val el quadrat de la hipotenusa, en cm²?',
      c*c,'cm²','Suma els quadrats dels dos catets; aquí no cal l’arrel.',a+'² + '+b+'² = '+c*c+'.',{oracle:'direct',a,b,m},'formula');
    if(m===2)return choice(2,'Els catets mesuren '+a+' i '+b+' cm. Quina expressió dona la longitud de la hipotenusa?',
      ['√('+a+'² + '+b+'²)','√('+b+'² − '+a+'²)',a+' + '+b,a+'² + '+b+'²'],0,
      'Aïllem la longitud prenent l’arrel de la suma dels quadrats.','La hipotenusa fa '+c+' cm.',{oracle:'label',i:0},'hipotenusa');
    return num(2,'Un triangle rectangle té catets de '+a+' cm i '+b+' cm. Quant mesura la hipotenusa?',c,'cm',
      'Suma els quadrats dels catets i calcula l’arrel.',a+'² + '+b+'² = '+c*c+'.',{oracle:'direct',a,b,m},'hipotenusa');
  }
  function square(m){
    const a=r(3,12),s=a*a*2;
    if(m===1)return num(5,'Un quadrat té costat '+a+' cm. Quant val el quadrat de la diagonal, en cm²?',s,'cm²',
      'La diagonal separa el quadrat en dos triangles rectangles de catets iguals.','La suma dels quadrats val '+s+'.',{oracle:'square',a,m},'contextos');
    if(m===2)return choice(5,'Quina expressió és la diagonal d’un quadrat de costat '+a+' cm?',
      [a+'√2',a+'√3',String(a*2),String(a*a)],0,'Els dos catets mesuren el mateix.','√(2 × '+a+'²) = '+a+'√2.',{oracle:'label',i:0},'contextos');
    return num(5,'Calcula la diagonal d’un quadrat de costat '+a+' cm, arrodonida a centèsimes.',Number(Math.sqrt(s).toFixed(2)),'cm',
      'Els dos catets mesuren '+a+' cm.','La diagonal és √'+s+'.',{oracle:'square',a,m},'contextos');
  }
  function validate(m){
    const [a,b,c]=triple(),z=m===0?c:m===1?c-1:c+1,x=a*a+b*b,y=z*z;
    return choice(9,'Un triangle té costats '+a+', '+b+' i '+z+' cm. Podem afirmar que és rectangle?',
      ['Sí: el quadrat del costat gran és la suma dels altres dos','No: el quadrat del costat gran és menor que la suma','No: el quadrat del costat gran és major que la suma','Sí: només cal que els costats siguin enters'],m,
      'Compara el quadrat del costat més llarg amb la suma dels dos quadrats.',
      [z+'² = '+y+'.',a+'² + '+b+'² = '+x+'.'],{oracle:'validate',a,b,z},'validar');
  }
  function diagnose(m){
    const [a,b,c]=triple();
    const q=['Per trobar la hipotenusa de catets '+a+' i '+b+' cm, algú suma '+a+' + '+b+'. Quin error comet?',
      'Per trobar la hipotenusa de catets '+a+' i '+b+' cm, algú fa √('+b+'² − '+a+'²). Què hauria de corregir?',
      'Per trobar un catet, algú aplica √('+a+'² + '+c+'²), tot i conèixer l’altre catet i la hipotenusa. Què hauria de corregir?'][m];
    const opts=['Cal sumar els quadrats, no els costats','Per trobar la hipotenusa s’han de sumar els quadrats','Per trobar un catet s’ha de restar el quadrat de l’altre catet del de la hipotenusa','No hi ha cap error'];
    // Cada cas només presenta un únic enunciat de regla aplicable.
    if(m===0)opts[1]='Cal multiplicar els costats per sumar bé';
    if(m===1)opts[0]='Cal restar els costats, sense elevar-los';
    return choice(16,q,opts,m,'Identifica quina mesura es busca abans d’aplicar la fórmula.',
      opts[m]+'.',{oracle:'label',i:m},'errors');
  }
  function inverse(m){
    const [a,b,c]=triple();
    if(m===1)return num(15,'La diagonal d’un rectangle és '+c+' cm i un costat és '+b+' cm. Quant fa l’altre costat?',
      a,'cm','La diagonal és la hipotenusa.','L’altre costat fa √('+c+'² − '+b+'²).',{oracle:'inverse',known:b,c},'catet');
    if(m===2)return num(3,'En un triangle rectangle, la hipotenusa és '+c+' cm i un catet és '+a+' cm. Quant val el quadrat del catet que falta?',
      b*b,'cm²','Aïlla el quadrat del catet, no la longitud.','Restem '+c+'² − '+a+'².',{oracle:'inverseSquare',known:a,c},'catet');
    return num(3,'La hipotenusa fa '+c+' cm i un catet, '+a+' cm. Quin és l’altre catet?',
      b,'cm','Resta els quadrats i després en pren l’arrel.','El catet és √('+c+'² − '+a+'²).',{oracle:'inverse',known:a,c},'catet');
  }
  function rectangle(m){
    const [a,b,c]=triple();
    if(m===2)return num(15,'Un rectangle fa '+a+' cm d’ample i '+b+' cm d’alt. Quant val el quadrat de la diagonal?',
      c*c,'cm²','Identifica el triangle rectangle format per la diagonal i els dos costats.',
      'La suma dels quadrats és '+c*c+'.',{oracle:'direct',a,b,m:1},'contextos');
    return num(m===0?4:13,(m===0?'Un rectangle fa '+a+' cm per '+b+' cm. Quina diagonal té?':'Una pantalla rectangular fa '+a*10+' mm per '+b*10+' mm. Quina és la diagonal en centímetres?'),c,'cm',
      'La diagonal és la hipotenusa d’un triangle rectangle amb aquests dos catets.',
      'Cal fer √('+a+'² + '+b+'²).',{oracle:'direct',a,b,m:0},'contextos');
  }
  function situation(m){
    const [a,b,c]=triple();
    const q=['Una escala recolzada puja '+a+' m per la paret. El peu queda a '+b+' m de la paret. Quant fa de llarg l’escala?',
      'Un cable uneix dos punts a '+(a+2)+' m i 2 m d’altura, separats horitzontalment '+b+' m. Quina llargada té el cable recte?',
      'Una rampa puja '+a*100+' cm verticalment i avança '+b+' m en horitzontal. Quants metres recorre una persona quan la puja?'][m];
    return num([6,7,8][m],q,c,'m','Expressa el desnivell i la distància horitzontal en metres; són els catets.',
      'L’arrel de '+a+'² + '+b+'² és '+c+'.',{oracle:'direct',a,b,m:0},'contextos');
  }
  function isosceles(m){
    const [a,b,c]=triple(),base=2*a;
    if(m===1)return num(10,'Un triangle isòsceles té base '+base+' cm i costats iguals de '+c+' cm. Quant val l’altura respecte de la base?',
      b,'cm','L’altura divideix la base en dues meitats.','El catet que falta és √('+c+'² − '+a+'²).',{oracle:'inverse',known:a,c},'contextos');
    return num(10,'Un triangle isòsceles té base '+base+' cm i costats iguals de '+c+' cm. '+(m===0?'Quina és la seva àrea?':'Quina àrea tenen en total dues còpies iguals d’aquest triangle?'),
      a*b*(m===0?1:2),'cm²','Troba primer l’altura de mig triangle i usa la fórmula de l’àrea.',
      'La mitja base fa '+a+' cm; l’altura fa '+b+' cm. L’àrea d’una còpia és '+a*b+' cm².',
      {oracle:'isosc',a,c,m},'contextos');
  }
  function perimeter(m){
    const [a,b,c]=triple(),q='En un triangle rectangle, la hipotenusa és '+c+' cm i un catet és '+a+' cm. ';
    return num(11,q+(m===0?'Quin és el perímetre?':m===1?'Quants cm de fil calen per envoltar dues còpies per separat?':
      'Quants cm de contorn ocupen els dos catets plegats?'),m===0?a+b+c:m===1?2*(a+b+c):a+b,'cm',
      'Calcula el catet que falta abans de sumar les longituds demanades.',
      'El catet que falta és '+b+' cm. El perímetre complet d’una còpia és '+(a+b+c)+' cm.',{oracle:'perimeter',a,c,m},'contextos');
  }
  function savings(m){
    const [a,b,c]=triple();
    return num(12,'D’un extrem a l’altre d’un rectangle es pot anar per dos costats de '+a+' i '+b+' m o tallar per la diagonal. '+
      (m===0?'Quants metres s’estalvien fent la diagonal?':m===1?'Si fem l’anada i la tornada per la diagonal, quants metres s’estalvien respecte del camí pels costats?':'Per l’anada fem la diagonal i per tornar els dos costats. Quin recorregut total fem?'),
      m===0?a+b-c:m===1?2*(a+b-c):a+b+c,'m','Compara el recorregut pels costats amb la diagonal.',
      'Un trajecte pels costats fa '+(a+b)+' m i un de diagonal en fa '+c+'.',{oracle:'savings',a,b,m},'contextos');
  }
  function margin(m){
    const [a,b,c]=triple(),e=r(2,4);
    return num(14,'Un cable recte fa de diagonal, amb distàncies vertical i horitzontal de '+a+' i '+b+' m. '+
      (m===0?'Cal deixar '+e+' m de reserva en total. Quant cable cal comprar?':
        m===1?'Cal deixar '+e+' m de reserva en cadascun dels dos extrems. Quant cable cal comprar?':
        'Calen dos cables diagonals iguals i una reserva conjunta de '+e+' m. Quants metres calen en total?'),
      m===0?c+e:m===1?c+2*e:2*c+e,'m','Troba la llargada diagonal i suma els marges tal com es demanen.',
      'La diagonal fa '+c+' m. Calcula la reserva segons si és per extrem, conjunta o per tota la comanda.',
      {oracle:'margin',a,b,e,m},'contextos');
  }
  const tasks=[
    task('reconeixer-hipotenusa',1,[['identificar-costat-a-partir-del-vertex',()=>hyp(0)],['identificar-definicio',()=>hyp(1)],['identificar-hipotenusa-a-partir-de-longituds',()=>hyp(2)]]),
    task('hipotenusa-triangle-explicit',1,[['calcular-longitud-hipotenusa',()=>direct(0)],['calcular-quadrat-de-la-hipotenusa',()=>direct(1)],['triar-expressio-amb-arrel',()=>direct(2)]]),
    task('diagonal-quadrat',1,[['aproximar-la-diagonal-en-decimal',()=>square(0)],['calcular-quadrat-de-diagonal',()=>square(1)],['identificar-la-forma-exacta-amb-arrel',()=>square(2)]]),
    task('validar-angle-recte',1,[['verificar-igualtat-de-quadrats',()=>validate(0)],['descartar-per-quadrat-menor',()=>validate(1)],['descartar-per-quadrat-major',()=>validate(2)]]),
    task('diagnosticar-aplicacio',1,[['detectar-suma-directa',()=>diagnose(0)],['detectar-resta-per-hipotenusa',()=>diagnose(1)],['detectar-suma-per-catet',()=>diagnose(2)]]),
    task('recuperar-un-catet',2,[['calcular-catet-directament',()=>inverse(0)],['recuperar-dimensio-de-rectangle',()=>inverse(1)],['aillar-quadrat-del-catet',()=>inverse(2)]]),
    task('diagonal-rectangle',2,[['trobar-diagonal-de-rectangle',()=>rectangle(0)],['interpretar-diagonal-de-pantalla',()=>rectangle(1)],['calcular-quadrat-de-diagonal-amb-costats-diferents',()=>rectangle(2)]]),
    task('hipotenusa-en-context',2,[['modelitzar-escala-recolzada',()=>situation(0)],['modelitzar-cable-vertical-horitzontal',()=>situation(1)],['modelitzar-recorregut-en-rampa',()=>situation(2)]]),
    task('altures-i-arees-isosceles',2,[['trobar-area-isosceles',()=>isosceles(0)],['recuperar-altura-de-mitja-base',()=>isosceles(1)],['obtenir-area-de-dues-copies',()=>isosceles(2)]]),
    task('perimetre-despres-de-recuperar-catet',2,[['trobar-contorn-complet',()=>perimeter(0)],['trobar-contorn-per-a-dues-copies',()=>perimeter(1)],['trobar-contorn-parcial-dels-catets',()=>perimeter(2)]]),
    task('estalvi-de-recorregut',2,[['estalvi-en-un-trajecte',()=>savings(0)],['estalvi-en-anada-i-tornada',()=>savings(1)],['combinacio-de-dos-itineraris',()=>savings(2)]]),
    task('diagonal-i-reserva',2,[['afegir-reserva-unica',()=>margin(0)],['afegir-reserva-a-cada-extrem',()=>margin(1)],['afegir-reserva-conjunta-per-dos-cables',()=>margin(2)]])
  ];
  root.MIMesuraMasteryPitagores2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
