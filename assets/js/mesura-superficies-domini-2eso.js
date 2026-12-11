/* Superfícies i volums de Mesura de 2n: nuclis didàctics revisats, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.superficies.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'superficies',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²³]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    return ex(t,q,show(v),[v+1,v+2,v*10,v/10,v+3].map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const pi=3.14, PI=' Fes servir π = 3,14.';
  const tasks=[];
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,type,describe,unit,calc,guide,variant],i)=>[id,()=>{
      const a=r(2,5),b=r(6,9),c=r(10,14),d=r(2,4);
      const v=calc(a,b,c,d), data={id,i,a,b,c,d};
      return {...num(type,describe(a,b,c,d),v,unit,guide,guide,data,anchor),...(variant?{variantId:variant}:{})};
    }])));
  }
  group('volum-prisma',1,'prismes',[
    ['ortoedre',1,(a,b,c)=>'Quin volum té una capsa rectangular de '+a+' cm × '+b+' cm × '+c+' cm?','cm³',(a,b,c)=>a*b*c,'Multiplica les tres dimensions.'],
    ['cub',5,a=>'Quin volum té un cub d’aresta '+a+' cm?','cm³',a=>a**3,'Eleva l’aresta al cub.'],
    ['base-donada',3,(a,b,c)=>'Un prisma té una base de '+a*b+' cm² i una altura de '+c+' cm. Quin volum té?','cm³',(a,b,c)=>a*b*c,'Multiplica l’àrea de la base per l’altura.']
  ]);
  group('area-cub',1,'superficie-prisma',[
    ['cobrir-cub',6,a=>'Quina superfície cal per cobrir totes les cares d’un cub d’aresta '+a+' cm?','cm²',a=>6*a*a,'Calcula l’àrea d’una cara i multiplica-la per sis.'],
    ['nomes-tres-cares',6,a=>'Pintem exactament tres cares d’un cub d’aresta '+a+' cm. Quina àrea pintem?','cm²',a=>3*a*a,'Eleva l’aresta al quadrat i compta només tres cares.'],
    ['deduir-aresta',6,a=>'La superfície total d’un cub és '+6*a*a+' cm². Quant fa l’aresta?','cm',a=>a,'Divideix la superfície entre sis i fes l’arrel quadrada.']
  ]);
  group('volum-cilindre',1,'cilindre',[
    ['amb-radi',7,(a,b)=>'Quin volum té un cilindre de radi '+a+' cm i altura '+b+' cm?'+PI,'cm³',(a,b)=>pi*a*a*b,'Calcula π pel radi al quadrat i multiplica per l’altura.'],
    ['amb-diametre',7,(a,b)=>'Quin volum té un cilindre de diàmetre '+2*a+' cm i altura '+b+' cm?'+PI,'cm³',(a,b)=>pi*a*a*b,'El radi és la meitat del diàmetre. Calcula l’àrea de la base i multiplica per l’altura.'],
    ['amb-area-base',7,(a,b)=>'La base circular d’un cilindre té '+a+' cm² i l’altura fa '+b+' cm. Quin volum té?','cm³',(a,b)=>a*b,'Ja tens l’àrea de la base: multiplica-la per l’altura.']
  ]);
  group('incognita-prisma',1,'incognites',[
    ['altura',10,(a,b,c)=>'Un prisma té '+a*b*c+' cm³ de volum i una base de '+a*b+' cm². Quant fa l’altura?','cm',(a,b,c)=>c,'Divideix el volum per l’àrea de la base.'],
    ['area-base',11,(a,b,c)=>'Un prisma té '+a*b*c+' cm³ de volum i '+c+' cm d’altura. Quina àrea té la base?','cm²',(a,b)=>a*b,'Divideix el volum per l’altura.'],
    ['costat-base',10,(a,b,c)=>'Un prisma de base rectangular fa '+a*b*c+' cm³, té '+c+' cm d’altura i un costat de la base de '+a+' cm. Quant fa l’altre costat?','cm',(a,b)=>b,'Divideix el volum per l’altura i després pel costat conegut.']
  ]);
  group('equivalencia-capacitat',1,'capacitat',[
    ['dm3-a-litres',14,(a,b)=>'Quants litres corresponen a '+a*b+' dm³?','L',(a,b)=>a*b,'Un decímetre cúbic equival a un litre.'],
    ['litres-a-dm3',14,(a,b,c)=>'Un recipient admet '+a*b*c+' L. Quants dm³ de capacitat té?','dm³',(a,b,c)=>a*b*c,'Cada litre equival a un decímetre cúbic.'],
    ['comparar-capacitats',14,(a,b)=>'Un dipòsit té '+(a+b)+' dm³ de capacitat i un altre té '+b+' L. Quants litres més admet el primer?','L',a=>a,'Expressa les capacitats en litres i resta.']
  ]);
  const labels=[
    ['pintura','Per comprar prou pintura per a l’exterior d’una capsa, quina magnitud cal calcular?',['L’àrea exterior','El volum interior','La capacitat','L’altura'],0,'La pintura recobreix una superfície, que es mesura en unitats quadrades.'],
    ['aigua','Per saber quanta aigua hi cap en una ampolla, quina magnitud és més útil?',['L’àrea de l’etiqueta','La capacitat interior','La longitud del tap','L’àrea de la base'],1,'La capacitat indica quina quantitat de líquid hi cap.'],
    ['unitats','Quina unitat correspon al volum d’un bloc massís?',['cm','cm²','cm³','kg'],2,'El volum es mesura en unitats cúbiques.']
  ];
  tasks.push(task('superficie-volum-capacitat',1,labels.map(([id,q,opts,i,g])=>[id,()=>choice(18,q,opts,i,g,g,{id,i},'capacitat')])));
  group('comparar-mateixa-base',1,'prismes',[
    ['relacio-altures',17,(a,b)=>'Dos prismes tenen bases de la mateixa àrea. B és '+a+' vegades tan alt com A. Per quin factor cal multiplicar el volum d’A per obtenir el de B?','',a=>a,'Amb igual àrea de base, el volum es multiplica pel mateix factor que l’altura.','sameBase'],
    ['reconstruir-altura',17,(a,b,c)=>'Dos prismes tenen bases iguals. A fa '+b+' cm d’altura. B té '+a+' vegades el volum d’A. Quant fa l’altura de B?','cm',(a,b)=>a*b,'Si comparteixen àrea de base, la proporció de les altures és la dels volums.','sameBase'],
    ['diferencia-volums',17,(a,b,c)=>'Dos prismes tenen una base de '+a+' cm². Les altures són '+b+' i '+c+' cm. Quina diferència de volum hi ha entre els dos?','cm³',(a,b,c)=>a*(c-b),'Multiplica l’àrea comuna de la base per la diferència d’altures.','sameBase']
  ]);
  group('superficie-ortoedre',2,'superficie-prisma',[
    ['total-capsa',2,(a,b,c)=>'Quina superfície exterior té una capsa tancada de '+a+' cm × '+b+' cm × '+c+' cm?','cm²',(a,b,c)=>2*(a*b+a*c+b*c),'Suma les àrees de les tres parelles de cares iguals.'],
    ['capsa-sense-tapa',16,(a,b,c)=>'Una capsa sense tapa d’amplada '+a+' cm i llargada '+b+' cm té '+c+' cm d’altura. Quina superfície formen la base i les quatre parets?','cm²',(a,b,c)=>a*b+2*c*(a+b),'Compta una base i dues parelles de parets; no comptis la tapa.'],
    ['lamina-restant',20,(a,b,c)=>'Tens una làmina de '+(2*(a*b+a*c+b*c)+c)+' cm². Retalles les sis cares d’una capsa de '+a+' × '+b+' × '+c+' cm sense solapaments ni altres retalls. Quants cm² sobren?','cm²',(a,b,c)=>c,'Calcula les sis cares i resta la seva àrea de la de la làmina.']
  ]);
  group('prisma-triangular',2,'prismes',[
    ['volum-triangle',4,(a,b,c)=>'La base triangular d’un prisma té costat '+2*a+' cm i altura respecte a aquest costat de '+b+' cm. La distància entre les bases és '+c+' cm. Quin volum té?','cm³',(a,b,c)=>a*b*c,'Calcula primer l’àrea triangular; després multiplica-la per la distància entre les bases.'],
    ['dos-prismes',4,(a,b,c)=>'Dos prismes iguals tenen cadascun base triangular amb costat '+2*a+' cm i altura corresponent '+b+' cm. La distància entre bases de cadascun és '+c+' cm. Quin volum sumen?','cm³',(a,b,c)=>2*a*b*c,'Calcula el volum d’un prisma triangular i duplica’l.'],
    ['altura-triangle-base',4,(a,b,c)=>'Un prisma triangular té '+a*b*c+' cm³ de volum i '+c+' cm entre les bases. Un costat del triangle de la base fa '+2*a+' cm. Quina és l’altura del triangle respecte a aquest costat?','cm',(a,b)=>b,'Troba l’àrea de la base a partir del volum. Aïlla l’altura del triangle a la fórmula de l’àrea.']
  ]);
  group('cilindre-lateral',2,'desenvolupaments',[
    ['superficie-lateral',8,(a,b)=>'Quina superfície lateral té un cilindre de radi '+a+' cm i altura '+b+' cm?'+PI,'cm²',(a,b)=>2*pi*a*b,'En desplegar el cilindre, la cara lateral és un rectangle de base 2πr.'],
    ['amplada-etiqueta',19,a=>'Quina amplada ha de tenir una etiqueta rectangular perquè envolti exactament un cilindre de diàmetre '+2*a+' cm?'+PI,'cm',a=>2*pi*a,'L’amplada que envolta el cilindre és la longitud de la circumferència.'],
    ['altura-etiqueta',19,(a,b)=>'L’etiqueta d’un cilindre de radi '+a+' cm l’envolta exactament i fa '+dec(2*pi*a*b)+' cm². Quina altura té?'+PI,'cm',(a,b)=>b,'Divideix l’àrea de l’etiqueta per la longitud de la circumferència.']
  ]);
  group('cilindre-exterior',2,'cilindre',[
    ['dues-bases',9,(a,b)=>'Quina superfície total té un cilindre tancat amb radi '+a+' cm i altura '+b+' cm?'+PI,'cm²',(a,b)=>2*pi*a*(a+b),'Afegeix a l’àrea lateral l’àrea de les dues bases.'],
    ['una-base',9,(a,b)=>'Un pot cilíndric, obert per dalt, té radi '+a+' cm i altura '+b+' cm. Quina superfície formen la paret i la base del fons?'+PI,'cm²',(a,b)=>pi*a*(a+2*b),'Suma l’àrea lateral i l’àrea d’una sola base.'],
    ['diferencia-superficies',9,(a,b)=>'Dues llaunes tancades tenen radi '+a+' cm; les altures són '+b+' cm i '+(b+a)+' cm. Quants cm² més de superfície total té la més alta?'+PI,'cm²',a=>2*pi*a*a,'Les dues parelles de bases tenen la mateixa àrea. Només canvia la superfície lateral.']
  ]);
  group('recuperar-dimensio-cilindre',2,'incognites',[
    ['altura-cilindre',12,(a,b)=>'Un cilindre de radi '+a+' cm té volum '+dec(pi*a*a*b)+' cm³. Quina altura fa?'+PI,'cm',(a,b)=>b,'Divideix el volum per πr².'],
    ['radi-cilindre',12,(a,b)=>'Un cilindre de '+b+' cm d’altura té volum '+dec(pi*a*a*b)+' cm³. Quin radi té?'+PI,'cm',a=>a,'Divideix el volum entre πh i fes l’arrel quadrada.'],
    ['diametre-cilindre',12,(a,b)=>'Un cilindre de '+b+' cm d’altura té volum '+dec(pi*a*a*b)+' cm³. Quin diàmetre té?'+PI,'cm',a=>2*a,'Troba el radi a partir del volum i duplica’l.']
  ]);
  group('capacitat-en-context',2,'capacitat',[
    ['geometria-a-litres',13,(a,b,c)=>'Un dipòsit mesura per dins '+a+' m × '+b+' m × '+c+' m. Quants litres hi caben?','L',(a,b,c)=>1000*a*b*c,'Calcula el volum en m³ i multiplica per 1.000 per passar-lo a litres.'],
    ['altura-aigua',15,(a,b,c)=>'Aboquem '+1000*a*b*c+' L en un dipòsit rectangular de base '+a+' m × '+b+' m. A quina altura arriba l’aigua?','m',(a,b,c)=>c,'Divideix els litres per 1.000 per obtenir m³; divideix aquest volum per l’àrea de la base.'],
    ['omplir-gerres',15,(a,b,c)=>'Un aquari ple mesura per dins '+a+' dm × '+b+' dm × '+c+' dm. Quantes gerres de '+a+' L podem omplir del tot amb la seva aigua?','',(a,b,c)=>b*c,'Calcula la capacitat de l’aquari en litres i divideix-la per la de cada gerra.']
  ]);
  group('comparar-bases-diferents',2,'exemples',[
    ['intercanviar-dimensions',17,(a,b,c)=>'La base d’A té '+a+' cm² i l’altura fa '+b+' cm. La base de B fa '+b+' cm² i l’altura fa '+(a+c)+' cm. Quants cm³ té B de més?','cm³',(a,b,c)=>b*c,'Calcula cada volum abans de restar.'],
    ['volums-equivalents',17,(a,b,c)=>'Dos prismes tenen el mateix volum. A té una base de '+a+' cm² i fa '+b*c+' cm d’altura. La base de B fa '+a*b+' cm². Quina altura té B?','cm',(a,b,c)=>c,'Calcula el volum amb les mesures d’A i divideix-lo per l’àrea de la base de B.'],
    ['canviar-base-i-altura',17,(a,b,c)=>'En un prisma donat, multipliquem l’àrea de la base per '+a+' i l’altura per '+b+'. Per quin factor es multiplica el volum?','',(a,b)=>a*b,'Apliquem al producte base × altura els dos factors.']
  ]);
  root.MIMesuraMasterySuperficies2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
