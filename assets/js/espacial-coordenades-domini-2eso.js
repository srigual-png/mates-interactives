/* Coordenades cartesianes de 2n: nuclis didàctics provisionals, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.coordenades.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'coordenades',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const a=r(2,4),b=r(2,5),k=r(1,3);
      const [q,v,g]=make(a,b,k);
      const data={id,a,b,k};
      if(!Array.isArray(v))return num(t,q,v,'',g,g,data,anchor);
      const key=([x,y])=>'('+x+', '+y+')', result=key(v);
      const check=s=>{
        const value=String(s).trim().replace(/−/g,'-');
        if(value.startsWith('(')!==value.endsWith(')'))return false;
        const p=value.replace(/^\(|\)$/g,'').match(/^\s*(-?\d+)\s*[,;]\s*(-?\d+)\s*$/);
        return !!p&&Number(p[1])===v[0]&&Number(p[2])===v[1];
      };
      const [x,y]=v;
      return ex(t,q,result,[[x+1,y],[x,y+1],[-x,y], [y,x], [x+1,y+1]].map(key),g,
        g+' Resultat: '+result+'.',check,data,'Escriu les dues coordenades, per exemple (2, -3).',anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  group('llegir-parella',1,'coordenades',[
    ['desplacaments-des-origen',1,(a,b)=>['Des de l’origen, A és '+a+' unitats a l’esquerra i '+b+' unitats amunt. Quines coordenades té A?',[-a,b],'La x és negativa cap a l’esquerra i la y és positiva cap amunt.']],
    ['punt-a-eix-vertical',1,(a,b)=>['Des de l’origen, P es troba '+b+' unitats avall, sobre el mateix eix vertical. Quines coordenades té P?',[0,-b],'L’eix vertical té x = 0; anar avall dona y negativa.']],
    ['llegir-punt-dibuixat',1,(a,b)=>{
       const alt='A es troba '+a+' unitats a la dreta i '+b+' unitats avall.';
       const svg=typeof root.svgCoordPlane==='function'?root.svgCoordPlane({points:[{x:a,y:-b,label:'A'}]}):'';
       return ['Quines coordenades té A?'+(svg?'<div role="img" aria-label="'+alt+'">'+svg+'</div>':alt),[a,-b],'Llegeix primer el desplaçament horitzontal i després el vertical.'];
    }]
  ]);
  options('quadrants-i-eixos',1,'quadrants',[
    ['quadrant-coordenades',2,'En quin quadrant cau el punt (−3, 5)?',['I','II','III','IV'],1,'Amb x negativa i y positiva, el punt queda a dalt a l’esquerra.'],
    ['quadrant-signes',2,'Quins signes tenen els punts del III quadrant?',['x &gt; 0 i y &gt; 0','x &lt; 0 i y &gt; 0','x &lt; 0 i y &lt; 0','x &gt; 0 i y &lt; 0'],2,'Al III quadrant, el punt queda a l’esquerra i per sota de l’origen.'],
    ['punt-sobre-eix',2,'En quin quadrant queda el punt (5, 0)?',['I','II','IV','En cap: és sobre l’eix horitzontal'],3,'Els eixos separen quadrants; no en formen part.']
  ]);
  options('figura-des-de-punts',1,'exemples',[
    ['quadrat-des-de-punts',3,'Uneix (0, 0), (3, 0), (3, 3) i (0, 3), en aquest ordre. Quina és la classificació més específica?',['Quadrat','Rectangle amb llarg i ample diferents','Trapezi amb només un parell de costats paral·lels','Triangle rectangle'],0,'Els quatre costats tenen longitud 3 i els angles són rectes.'],
    ['rectangle-no-quadrat',3,'Uneix (0, 0), (4, 0), (4, 2) i (0, 2), en aquest ordre. Quina és la classificació més específica?',['Quadrat','Rectangle no quadrat','Triangle rectangle','Rombe no quadrat'],1,'Els angles són rectes i hi ha dues longituds diferents.'],
    ['triangle-amb-eixos',3,'Uneix (0, 0), (4, 0) i (0, 3). Quin tipus de triangle s’obté?',['Equilàter','Isòsceles no rectangle','Rectangle','Obtusangle'],2,'A l’origen es troben un segment horitzontal i un de vertical: formen un angle recte.']
  ]);
  group('distancia-sobre-un-eix',1,'distancies',[
    ['diferencia-horitzontal',5,(a,b)=>['A(−'+a+', 2) i B('+b+', 2) tenen la mateixa y. Quantes unitats els separen?',a+b,'La distància horitzontal és el valor absolut de la diferència de les x.']],
    ['diferencia-vertical',5,(a,b)=>['Quantes unitats separen A(1, −'+a+') i B(1, −'+(a+b)+')?',b,'Les x són iguals. Calcula la distància entre les dues y negatives.']],
    ['reconstruir-distancia',5,(a,b)=>['A és (−'+a+', 1). B és '+b+' unitats a la seva dreta, a la mateixa altura. Quines coordenades té B?',[b-a,1],'Suma el desplaçament a la x. La y queda igual.']]
  ]);
  options('interpretar-rectes',1,'rectes',[
    ['recta-horitzontal',8,'Quin tipus de funció representa la recta y = 3?',['Constant','Lineal no constant','Afí no constant','No és una funció'],0,'El valor de y és el mateix per a totes les x.'],
    ['tendencia-decreixent',9,'Quan x augmenta, què passa amb y a la recta y = −2x + 1?',['Augmenta','Disminueix','No canvia','Només disminueix si x és negativa'],1,'Cada cop que es suma 1 a x, se’n resten 2 a y.'],
    ['pertinenca-a-la-recta',10,'Quin punt pertany a la recta y = 2x + 1?',['(0, 0)','(2, 4)','(2, 5)','(3, 5)'],2,'Substitueix la x de cada punt. Si x = 2, obtenim y = 5.']
  ]);
  group('quart-vertex-rectangle',2,'coordenades',[
    ['quart-vertex-amb-negatius',4,(a,b)=>['A(−'+a+', 1), B('+b+', 1) i C('+b+', 4) són tres vèrtexs consecutius d’un rectangle amb costats paral·lels als eixos. Quin és D?',[-a,4],'D comparteix la x amb A i la y amb C.']],
    ['quart-vertex-amb-costats-verticals',4,(a,b)=>['A(2, −'+a+'), B(2, '+b+') i C(5, '+b+') són vèrtexs consecutius d’un rectangle amb costats paral·lels als eixos. Quin és D?',[5,-a],'Ara AB és vertical. D comparteix la y amb A i la x amb C.']],
    ['quart-vertex-girat',4,(a,b)=>['A(0, 0), B('+a+', '+a+') i C('+(a+b)+', '+(a-b)+') són tres vèrtexs consecutius d’un rectangle girat. Quines coordenades té D?',[b,-b],'El desplaçament d’A a D ha de ser el mateix que el de B a C.']]
  ]);
  group('punt-mig',2,'distancies',[
    ['mig-en-horitzontal',6,(a,b)=>['Quin és el punt mig entre A(−'+2*a+', 1) i B('+2*b+', 1)?',[b-a,1],'Fes la mitjana de les x. Tenen la mateixa y.']],
    ['mig-en-diagonal',6,(a,b)=>['Quin és el punt mig entre A(−'+a+', −'+b+') i B('+a+', '+b+')?',[0,0],'Fes la mitjana de les x i la mitjana de les y.']],
    ['extrem-a-partir-del-mig',6,(a,b)=>['M(0, 0) és el punt mig del segment AB i A és ('+a+', −'+b+'). Quines coordenades té B?',[-a,b],'Al voltant del punt mig, aplica els mateixos desplaçaments en sentit contrari.']]
  ]);
  group('distancia-directa-no-axial',2,'distancies',[
    ['diagonal-amb-spread',7,(a,b,k)=>['A(0, 0) i B('+3*k+', '+4*k+') són dos punts del pla. Quina distància directa els separa en unitats?',5*k,'Els desplaçaments horitzontal i vertical són els catets del triangle; aplica Pitàgores.']],
    ['diagonal-entre-quadrants',7,(a,b,k)=>['Quantes unitats separen A(−'+k+', −'+k+') i B('+2*k+', '+3*k+') en línia recta?',5*k,'Resta les coordenades amb els signes correctes i fes l’arrel de la suma dels quadrats.']],
    ['caminar-o-drecera',7,(a,b,k)=>['Per anar d’A(0, 0) a B('+3*k+', '+4*k+'), pots fer el recorregut horitzontal i vertical o anar en línia recta. Quantes unitats estalvies anant en línia recta?',2*k,'Suma els dos desplaçaments, calcula la diagonal i resta-la del recorregut de dos trams.']]
  ]);
  root.MIEspacialMasteryCoordenades2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
