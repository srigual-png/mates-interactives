/* Perímetres i àrees de Mesura de 2n: nuclis didàctics revisats, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.perimetres.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'perimetres',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
  const pi=3.14,PI=' Fes servir π = 3,14.';
  function polygon(m){
    const a=r(3,9),b=r(10,16),h=r(4,8);
    const q=['Un paral·lelogram té base '+a+' cm i altura '+h+' cm. Quina àrea té?',
      'Un rombe té diagonals de '+a+' cm i '+b+' cm. Quina àrea té?',
      'Un trapezi té bases de '+a+' i '+b+' cm i altura '+h+' cm. Quina àrea té?'][m];
    const v=[a*h,a*b/2,(a+b)*h/2][m];
    return num(m+1,q,v,'cm²','Tria la fórmula segons el polígon i fes servir l’altura o les diagonals segons correspongui.',
      ['Multiplica base per altura.','Divideix per dos el producte de les diagonals.','Fes la mitjana de les bases i multiplica-la per l’altura.'][m],
      {oracle:'polygon',a,b,h,m},'poligons');
  }
  function regular(m){
    const n=r(5,9),l=r(4,10),p=n*l;
    const q=m===0?'Un polígon regular té '+n+' costats de '+l+' cm. Quin és el seu perímetre?':
      m===1?'Un polígon regular de '+n+' costats té un perímetre de '+p+' cm. Quant mesura cada costat?':
      'En un polígon regular cada costat fa '+l+' cm i el contorn fa '+p+' cm. Quants costats té?';
    return num(4,q,[p,l,n][m],m===2?'':'cm','El perímetre és la suma de costats, que en un polígon regular són iguals.',
      n+' × '+l+' = '+p+'.',{oracle:'regular',n,l,p,m},'perimetre');
  }
  function circumference(m){
    const r0=r(2,9),d=2*r0;
    const q=m===0?'Quina és la longitud d’una circumferència de radi '+r0+' cm?':
      m===1?'Una roda fa '+d+' cm de diàmetre. Quants cm recorre en una volta sense lliscar?':
      'Dues circumferències idèntiques tenen radi '+r0+' cm. Quina és la suma de les seves longituds?';
    return num(5,q+PI,pi*d*(m===2?2:1),'cm','La longitud d’una circumferència és π multiplicat pel seu diàmetre.',
      'Una circumferència fa 3,14 × '+d+' cm.',{oracle:'circ',r0,m},'cercle');
  }
  function disk(m){
    const z=r(3,9),q=m===0?'Quina àrea té un cercle de radi '+z+' cm?':
      m===1?'Quina àrea té un cercle de diàmetre '+2*z+' cm?':'Quina àrea té un semicercle de radi '+z+' cm?';
    return num(m===2?7:6,q+PI,pi*z*z/(m===2?2:1),'cm²',
      'Calcula l’àrea amb el radi; si és mig cercle, divideix-la per dos.',
      'L’àrea del cercle sencer és 3,14 × '+z+'².',{oracle:'disk',z,m},'cercle');
  }
  function inverseArea(m){
    const a=r(3,8),b=r(9,15),h=r(4,10),v=m===2?(a+b)*h/2:a*h/2;
    const q=m===0?'Un triangle té una àrea de '+dec(v)+' cm² i altura '+h+' cm. Quina base té?':
      m===1?'Un triangle té una àrea de '+dec(v)+' cm² i base '+a+' cm. Quina altura té?':
      'Un trapezi té bases '+a+' i '+b+' cm i àrea '+dec(v)+' cm². Quina altura té?';
    return num(m===2?13:12,q,m===0?a:h,'cm','Multiplica l’àrea per dos i divideix pel terme conegut que correspon.',
      'El doble de l’àrea és '+dec(2*v)+' cm².',{oracle:'inverseArea',a,b,h,v,m},'incognites');
  }
  function diagnosis(m){
    const q=['Per posar cinta al voltant d’una taula rodona, quina mesura cal calcular?',
      'Per pintar el sobre d’una taula rodona, quina mesura cal calcular?',
      'Per calcular la llargada d’una circumferència algú fa πr². Què ha confós?'][m];
    const opts=[['La longitud de la circumferència','L’àrea del cercle','L’àrea de mig cercle','El volum de la taula'],
      ['La longitud de la circumferència','L’àrea del cercle','El doble del diàmetre','El gruix de la taula'],
      ['Ha oblidat calcular el radi','Ha confós radi i diàmetre, i la fórmula seria correcta canviant només el radi','Ha fet servir la fórmula d’àrea en lloc de la de longitud','No ha confós cap magnitud']][m];
    return choice(18,q,opts,m,'Distingeix mesurar el contorn (cm) i mesurar una superfície (cm²).',
      ['La cinta envolta el contorn.','La pintura cobreix una superfície.','πr² calcula àrea; 2πr calcula longitud.'][m],
      {oracle:'label',i:m},'errors');
  }
  function half(m){
    const z=r(3,8),arc=pi*z;
    const q=m===0?'Quin perímetre total té un semicercle de radi '+z+' cm?':
      m===1?'Quin perímetre total té un semicercle de diàmetre '+2*z+' cm?':
      'Un semicercle fa '+2*z+' cm de diàmetre. Es recobreix l’arc amb cinta blava i el diàmetre amb cinta vermella. Quants cm més de blava que de vermella calen?';
    return num(8,q+PI,m===2?arc-2*z:arc+2*z,'cm','El semicercle té un arc corbat i una part recta: distingeix què es demana.',
      'L’arc fa '+dec(arc)+' cm i el diàmetre fa '+2*z+' cm.',{oracle:'half',z,m},'cercle');
  }
  function subtract(m){
    const a=r(8,13),b=r(9,14),c=r(2,5),d=r(2,6);
    const q=m===0?'Un rectangle de '+a+' × '+b+' cm perd un retall rectangular de '+c+' × '+d+' cm en una cantonada. Quina àrea té la figura en L restant?':
      m===1?'Un marc rectangular té dimensions exteriors '+a+' × '+b+' cm i un forat interior de '+c+' × '+d+' cm. Quina àrea ocupa el material del marc?':
      'Una paret de '+a+' × '+b+' m té dues obertures iguals de '+c+' × '+d+' m. Quina àrea queda per pintar?';
    return num([9,11,16][m],q,a*b-c*d*(m===2?2:1),m===2?'m²':'cm²',
      'Calcula l’àrea exterior i resta totes les zones que no formen part de la superfície final.',
      'L’àrea exterior és '+a*b+' i cada rectangle retirat fa '+c*d+' unitats quadrades.',{oracle:'subtract',a,b,c,d,m},'compostes');
  }
  function add(m){
    const r0=r(3,8),h=r(5,13),rect=2*r0*h,semi=pi*r0*r0/2,L=2*r0+h;
    const q=m===0?'Un rectangle de '+2*r0+' cm per '+h+' cm té un semicercle adossat al costat de '+2*r0+' cm. Quina àrea total fan?':
      m===1?'Un rectangle de '+2*r0+' cm per '+h+' cm té un semicercle igual a cadascun dels dos costats de '+2*r0+' cm. Quina àrea total fan?':
      'Un rectangle de '+2*r0+' cm per '+h+' cm i un semicercle de radi '+r0+' cm s’ajunten sense superposar-se. Quants cm² li falten a la figura resultant per arribar a l’àrea d’un quadrat de costat '+L+' cm?';
    return num(10,q+PI,m===2?L*L-rect-semi:rect+semi*(m===1?2:1),'cm²',
      'Identifica les zones que compten i calcula l’àrea de cada part sense superposicions.',
      'Rectangle: '+rect+' cm². Cada semicercle: '+dec(semi)+' cm².',{oracle:'add',r0,h,m,L},'compostes');
  }
  function inverseCirc(m){
    const z=r(3,8),c=2*pi*z;
    const q=m===0?'Una circumferència mesura '+dec(c)+' cm. Quin radi té?':
      m===1?'Una circumferència mesura '+dec(c)+' cm. Quin diàmetre té?':
      'Una cinta fa '+dec(2*c)+' cm, just la llargada de dues circumferències iguals. Quin radi té cadascuna?';
    return num(14,q+PI,m===1?2*z:z,'cm',
      'Si tens múltiples circumferències, calcula primer la llargada d’una. Divideix per π per trobar el diàmetre.',
      'Cada circumferència mesura '+dec(c)+' cm. El seu diàmetre fa '+2*z+' cm.',
      {oracle:'inverseCirc',c:m===2?2*c:c,m},'incognites');
  }
  function apothem(m){
    const n=4,s=2*r(3,6),a=s/2,p=n*s,v=p*a/2;
    const q=m===0?'Quina àrea té un polígon regular de '+n+' costats de '+s+' cm i apotema '+a+' cm?':
      m===1?'Un polígon regular té perímetre '+p+' cm i àrea '+dec(v)+' cm². Quina apotema té?':
      'Un polígon regular té '+n+' costats i apotema '+a+' cm. La seva àrea és '+dec(v)+' cm². Quant fa cada costat?';
    return num(15,q,[v,a,s][m],m===0?'cm²':'cm','Relaciona l’àrea amb el perímetre i l’apotema: A = P × a/2.',
      'El perímetre és '+p+' cm, l’apotema '+a+' cm i l’àrea '+dec(v)+' cm².',{oracle:'apothem',n,s,a,p,v,m},'poligons');
  }
  function ring(m){
    const r0=r(3,7),w=r(2,5),R=r0+w;
    const q=m===0?'Una corona circular té radi interior '+r0+' cm i una amplada de '+w+' cm. Quina àrea ocupa?':
      m===1?'Una corona circular té diàmetre interior '+2*r0+' cm i diàmetre exterior '+2*R+' cm. Quina àrea ocupa?':
      'Hi ha dues corones iguals, amb radi interior '+r0+' cm i amplada '+w+' cm. Quina és l’àrea total del seu material?';
    return num(17,q+PI,pi*(R*R-r0*r0)*(m===2?2:1),'cm²',
      'Resta l’àrea del disc interior a la del disc exterior.',
      'Cada anell fa 3,14 × ('+R+'² − '+r0+'²) cm².',{oracle:'ring',r0,R,m},'compostes');
  }
  const tasks=[
    task('area-poligons-directa',1,[['parallelogram',()=>polygon(0)],['rombe-amb-diagonals',()=>polygon(1)],['trapezi-amb-dues-bases',()=>polygon(2)]]),
    task('contorn-regular',1,[['perimetre-directe',()=>regular(0)],['trobar-costat-a-partir-del-perimetre',()=>regular(1)],['trobar-nombre-de-costats',()=>regular(2)]]),
    task('longitud-circumferencia',1,[['longitud-a-partir-del-radi',()=>circumference(0)],['volta-a-partir-del-diametre',()=>circumference(1)],['sumar-dos-contorns-circulars',()=>circumference(2)]]),
    task('area-disc-i-mig-disc',1,[['area-amb-radi',()=>disk(0)],['area-amb-diametre',()=>disk(1)],['area-de-semicercle',()=>disk(2)]]),
    task('invertir-formula-area',1,[['trobar-base-triangle',()=>inverseArea(0)],['trobar-altura-triangle',()=>inverseArea(1)],['trobar-altura-trapezi',()=>inverseArea(2)]]),
    task('distingir-area-i-contorn',1,[['identificar-contorn-de-taula',()=>diagnosis(0)],['identificar-superficie-de-taula',()=>diagnosis(1)],['diagnosticar-formula-area-en-contorn',()=>diagnosis(2)]]),
    task('contorn-semicircular',2,[['sumar-arc-i-diametre-amb-radi',()=>half(0)],['compondre-contorn-des-del-diametre',()=>half(1)],['comparar-part-corba-i-part-recta',()=>half(2)]]),
    task('superficie-composta-per-resta',2,[['calcular-figura-en-l',()=>subtract(0)],['calcular-area-de-marc',()=>subtract(1)],['restar-dues-obertures',()=>subtract(2)]]),
    task('superficie-composta-per-suma',2,[['sumar-rectangle-i-semicercle',()=>add(0)],['sumar-rectangle-i-dos-semicercle',()=>add(1)],['comparar-superficie-composta-amb-quadrat',()=>add(2)]]),
    task('recuperar-dimensions-de-circumferencia',2,[['deduir-radi-a-partir-de-longitud',()=>inverseCirc(0)],['deduir-diametre-a-partir-de-longitud',()=>inverseCirc(1)],['deduir-radi-des-de-dos-contorns',()=>inverseCirc(2)]]),
    task('poligon-regular-amb-apotema',2,[['calcular-area-des-de-costats-i-apotema',()=>apothem(0)],['reconstruir-apotema',()=>apothem(1)],['reconstruir-costat-des-de-larea',()=>apothem(2)]]),
    task('corona-circular',2,[['trobar-radi-exterior-i-area',()=>ring(0)],['convertir-diametres-abans-de-restar-arees',()=>ring(1)],['escalar-el-nombre-de-corones',()=>ring(2)]])
  ];
  root.MIMesuraMasteryPerimetres2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
