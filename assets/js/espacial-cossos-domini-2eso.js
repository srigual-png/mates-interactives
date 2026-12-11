/* Poliedres i cossos rodons de 2n: nuclis didàctics provisionals, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.cossos.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'cossos',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const n=r(3,8),m=r(4,7);
      const [q,v,u,g]=make(n,m);
      return num(t,q,v,u,g,g,{id,n,m},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  options('classificar-forma',1,'poliedres',[
    ['carenes-planes',1,'Un cos està delimitat per sis cares quadrades i no té superfície corba. Quina classificació és correcta?',['Poliedre','Cos rodó','Figura plana','No es pot saber'],0,'Un poliedre està delimitat per cares planes poligonals.'],
    ['base-del-prisma',2,'Un prisma té dues bases pentagonals. Com s’anomena?',['Prisma triangular','Prisma pentagonal','Prisma hexagonal','Piràmide pentagonal'],1,'El nom del prisma el determina el polígon de les bases.'],
    ['base-de-la-piramide',3,'Un cos té una sola base quadrada i quatre cares triangulars unides al cim. Quin és?',['Prisma quadrangular','Con','Piràmide quadrangular','Esfera'],2,'És una piràmide perquè les cares laterals arriben al mateix vèrtex. La base quadrada indica el nom.']
  ]);
  options('reconeixer-cossos-rodons',1,'rodons',[
    ['dues-bases-circulars',7,'Quin cos té dues bases circulars i una superfície lateral corba?',['Con','Cilindre','Esfera','Prisma triangular'],1,'El cilindre té dues bases circulars iguals i paral·leles.'],
    ['una-base-i-un-vertex',8,'Què té un con a part de la superfície lateral corba?',['Dues bases circulars','Una cara triangular','Una base circular i un vèrtex','Només un vèrtex'],2,'El con té una base circular i un vèrtex al capdamunt.'],
    ['cap-base-ni-vertex',9,'Quin cos és completament corb i no té cap base ni cap vèrtex?',['Cilindre','Con','Piràmide','Esfera'],3,'No hi ha regions planes ni punts angulars a l’esfera.']
  ]);
  group('comptar-prismes',1,'prismes',[
    ['prisma-cares',4,n=>['La base d’un prisma té '+n+' costats. Quantes cares té, comptant les bases?',n+2,'','Hi ha una cara lateral per cada costat i dues bases.']],
    ['prisma-arestes',4,n=>['La base d’un prisma té '+n+' costats. Quantes arestes té el cos sencer?',3*n,'','Compta les arestes de totes dues bases i les que les uneixen.']],
    ['prisma-vertexs',4,n=>['La base d’un prisma té '+n+' costats. Quants vèrtexs té el prisma?',2*n,'','Cadascuna de les dues bases aporta tots els seus vèrtexs.']]
  ]);
  group('comptar-piramides',1,'piramides',[
    ['piramide-cares',5,n=>['Una piràmide té una base de '+n+' costats. Quantes cares té, inclosa la base?',n+1,'','Cada costat de la base genera una cara lateral; afegeix la base.']],
    ['piramide-arestes',5,n=>['Una piràmide té una base amb '+n+' costats. Quantes arestes té?',2*n,'','Compta els costats de la base i les arestes que van dels seus vèrtexs al cim.']],
    ['piramide-vertexs',5,n=>['Una piràmide té una base amb '+n+' costats. Quants vèrtexs té?',n+1,'','Suma els vèrtexs de la base i el cim.']]
  ]);
  options('distingir-prisma-piramide',1,'exemples',[
    ['bases-paralleles',6,'Quin poliedre té dues bases iguals i paral·leles unides per cares laterals?',['Una piràmide','Un con','Un prisma','Una esfera'],2,'Les dues bases poligonals iguals són una propietat dels prismes.'],
    ['cares-amb-cim',6,'Quin poliedre té una base i totes les cares laterals són triangles que arriben al mateix cim?',['Una piràmide','Un prisma','Un cilindre','Una esfera'],0,'Les cares laterals d’una piràmide conflueixen en un vèrtex.'],
    ['mateix-nombre-cares-base-diferent',10,'Un prisma té sis cares en total. Quina forma té cadascuna de les seves bases?',['Triangular','Quadrangular','Pentagonal','Hexagonal'],1,'Resta les dues bases de les sis cares. Les quatre cares laterals indiquen quatre costats a la base.']
  ]);
  // Àmbit de pràctica: N2 per deducció en dues operacions; no canvia REVIEWED_LEVELS.
  group('deduir-altres-elements-prisma',2,'prismes',[
    ['de-cares-a-arestes',10,n=>['Un prisma té '+(n+2)+' cares. Quantes arestes té?',3*n,'','Resta les dues bases del total de cares per trobar n i aplica 3n.']],
    ['de-vertexs-a-cares',4,n=>['Un prisma té '+2*n+' vèrtexs. Quantes cares té?',n+2,'','Divideix els vèrtexs entre dues bases i després afegeix dues cares al nombre de costats.']],
    ['darestes-a-vertexs',4,n=>['Un prisma té '+3*n+' arestes. Quants vèrtexs té?',2*n,'','Divideix les arestes per tres per trobar els costats de la base i duplica el resultat.']]
  ]);
  group('deduir-altres-elements-piramide',2,'piramides',[
    ['de-cares-a-arestes-piramide',10,n=>['Una piràmide té '+(n+1)+' cares. Quantes arestes té?',2*n,'','Resta la base de les cares totals: el resultat indica els seus costats. Duplica’l.']],
    ['de-vertexs-a-arestes-piramide',5,n=>['Una piràmide té '+(n+1)+' vèrtexs. Quantes arestes té?',2*n,'','Descompta el cim per trobar els costats de la base. Una aresta lateral surt de cada vèrtex de la base.']],
    ['darestes-a-cares-piramide',5,n=>['Una piràmide té '+2*n+' arestes. Quantes cares té, inclosa la base?',n+1,'','La meitat de les arestes són costats de la base; suma una cara lateral per costat i la base.']]
  ]);
  group('comparar-estructures',2,'exemples',[
    ['diferencia-arestes-per-base',4,n=>['Un prisma i una piràmide tenen cadascun una base de '+n+' costats. Quantes arestes més té el prisma?',n,'','Calcula les arestes de cada cos per separat i resta-les: 3n − 2n.']],
    ['mateix-total-cares-diferencia-vertexs',10,n=>['Un prisma i una piràmide tenen '+(n+3)+' cares cadascun. Quants vèrtexs més té el prisma que la piràmide?',n-1,'','Troba el nombre de costats de cada base a partir de les cares; compara 2n del prisma amb els vèrtexs de la piràmide.']],
    ['mateix-total-arestes-diferencia-vertexs',5,(n,m)=>['Un prisma i una piràmide tenen '+6*m+' arestes cadascun. Quants vèrtexs més té el prisma que la piràmide?',m-1,'','Divideix el total d’arestes per tres per a la base del prisma i per dos per a la base de la piràmide. Calcula i compara els vèrtexs.']]
  ]);
  root.MIEspacialMasteryCossos2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
