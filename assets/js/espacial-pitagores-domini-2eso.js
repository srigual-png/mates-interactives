/* Teorema de Pitàgores de 2n: nuclis didàctics provisionals, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.pitagores.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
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
      const k=r(2,7),a=3*k,b=4*k,c=5*k;
      const [q,v,u,g]=make(a,b,c,k);
      return num(t,q,v,u,g,g,{id,a,b,c,k},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,q,opts,i,g,g,{id},anchor)])));
  }
  group('arees-dels-quadrats',1,'teorema',[
    ['area-de-la-hipotenusa',1,(a,b,c)=>['En un triangle rectangle, els quadrats construïts sobre els dos catets tenen àrees de '+a*a+' i '+b*b+' cm². Quina àrea té el quadrat de la hipotenusa?',c*c,'cm²','Suma les àrees dels quadrats dels catets.']],
    ['area-del-catet',1,(a,b,c)=>['El quadrat de la hipotenusa té '+c*c+' cm² i el d’un catet '+b*b+' cm². Quina àrea té el quadrat de l’altre catet?',a*a,'cm²','Resta l’àrea del quadrat conegut de la de la hipotenusa.']],
    ['diferencia-darees',1,(a,b,c)=>['El quadrat de la hipotenusa té '+c*c+' cm². El quadrat del catet més curt té '+a*a+' cm². De quants cm² és la diferència entre el quadrat de la hipotenusa i el del catet més llarg?',a*a,'cm²','La diferència respecte d’un catet és l’àrea del quadrat de l’altre.']]
  ]);
  options('hipotenusa-i-catets',1,'triangle',[
    ['oposat-a-angle-recte',2,'El triangle ABC és rectangle al vèrtex B. Quin costat n’és la hipotenusa?',['AB','AC','BC','Qualsevol dels tres'],1,'La hipotenusa és el costat que no toca l’angle recte.'],
    ['catets-des-de-la-hipotenusa',2,'La hipotenusa d’un triangle ABC és AB. Quins són els catets?',['AC i BC','AB i AC','AB i BC','No es pot saber'],0,'Els catets són els altres dos costats, que formen l’angle recte.'],
    ['identificar-costats-per-mides',2,'Un triangle rectangle té costats de 8, 15 i 17 cm. Quin costat queda davant de l’angle recte?',['8 cm','15 cm','17 cm','El costat més curt'],2,'La hipotenusa sempre és el costat més llarg.']
  ]);
  group('calcular-un-costat',1,'trobar',[
    ['catets-a-hipotenusa',3,(a,b,c)=>['Els catets d’un triangle rectangle mesuren '+a+' i '+b+' cm. Quina longitud té la hipotenusa?',c,'cm','Suma els quadrats dels catets i fes l’arrel quadrada.']],
    ['hipotenusa-a-catet',4,(a,b,c)=>['La hipotenusa fa '+c+' cm i un dels catets '+b+' cm. Quina llargada té l’altre catet?',a,'cm','Resta el quadrat del catet conegut al quadrat de la hipotenusa i fes l’arrel.']],
    ['diferencia-entre-costats',4,(a,b,c)=>['Una hipotenusa de '+c+' cm i un catet de '+a+' cm determinen un triangle rectangle. Quants centímetres menys que la hipotenusa fa el catet desconegut?',c-b,'cm','Calcula primer el catet desconegut, i resta’l després de la hipotenusa.']]
  ]);
  options('reciproc-de-pitagores',1,'reciproc',[
    ['comprovar-ordre-incorrecte',5,'Un triangle té costats de 13, 5 i 12 cm. És rectangle?',['Sí: 5² + 12² = 13²','No: 13 és la primera dada','No: 5 + 12 no dona 13','Falten els angles'],0,'Compara el quadrat del costat més llarg amb la suma dels altres dos quadrats.'],
    ['descartar-triangle-rectangle',5,'Els costats són 6, 8 i 11 cm. És rectangle?',['Sí: 6² + 8² = 11²','No: 6² + 8² no és 11²','Sí: el costat més llarg és 11','No: el perímetre és senar'],1,'36 + 64 fan 100; el quadrat d’11 és 121.'],
    ['triar-tercer-costat',5,'Quina de les longituds següents, unida a costats de 7 i 24 cm i sent el costat més llarg, forma un triangle rectangle?',['26 cm','27 cm','25 cm','29 cm'],2,'Només 25 té un quadrat igual a 7² + 24² = 625.']
  ]);
  group('diagonal-rectangle',2,'exemples',[
    ['diagonal-directa',6,(a,b,c)=>['Un rectangle fa '+a+' × '+b+' cm. Quant fa el segment que uneix dos vèrtexs oposats?',c,'cm','Una diagonal és la hipotenusa del triangle rectangle format pels dos costats.']],
    ['recuperar-amplada',6,(a,b,c)=>['La diagonal d’un rectangle fa '+c+' cm. La llargada fa '+b+' cm. Quant fa l’amplada?',a,'cm','Resta el quadrat de la llargada del quadrat de la diagonal i extreu l’arrel.']],
    ['diagonal-una-cara',10,(a,b,c)=>['Una capsa fa '+a+' cm d’ample, '+b+' cm de llarg i '+(c+2)+' cm d’alt. Quant mesura la diagonal de la base, sense travessar l’espai interior?',c,'cm','La diagonal de la base només depèn de l’ample i el llarg.']]
  ]);
  group('diagonal-quadrat',2,'exemples',[
    ['diagonal-aproximada',7,(a,b,c,k)=>['Un quadrat fa '+k+' cm de costat. Quant fa la diagonal, arrodonida a una dècima?',Math.round(10*k*Math.sqrt(2))/10,'cm','La diagonal és el costat multiplicat per √2; arrodoneix al final.']],
    ['costat-des-darea',7,(a,b,c,k)=>['Un quadrat té '+k*k+' cm² d’àrea. Quant fa la diagonal, arrodonida a una dècima?',Math.round(10*Math.sqrt(2*k*k))/10,'cm','El quadrat del costat és l’àrea; el quadrat de la diagonal és el doble de l’àrea.']],
    ['area-des-duna-diagonal',7,(a,b,c,k)=>['La diagonal d’un quadrat mesura '+2*k+' cm. Quina àrea té?',2*k*k,'cm²','Com que els dos catets són iguals, el quadrat de la diagonal és dues vegades l’àrea del quadrat.']]
  ]);
  group('triangle-rectangle-contextual',2,'exemples',[
    ['llargada-rampa',8,(a,b,c)=>['Una rampa puja '+a+' m mentre avança '+b+' m horitzontalment. Quina llargada té la rampa?',c,'m','La rampa és la hipotenusa; l’avanç horitzontal i l’alçada són els catets.']],
    ['escala-a-paret',8,(a,b,c)=>['Una escala de '+c+' m es recolza en una paret vertical i arriba a '+b+' m d’altura. A quina distància queda el peu respecte de la paret?',a,'m','Fes l’arrel del quadrat de l’escala menys el quadrat de l’altura.']],
    ['diferencia-de-camins',8,(a,b,c)=>['En un parc, un camí segueix dos trams perpendiculars de '+a+' i '+b+' m. Una drecera uneix directament els extrems. Quants metres s’estalvien fent la drecera?',a+b-c,'m','Troba la diagonal i resta’n la longitud de la suma dels dos trams.']]
  ]);
  group('altura-isosceles',2,'exemples',[
    ['altura-des-costats',9,(a,b,c)=>['Un triangle isòsceles té base '+2*a+' cm i cada costat igual fa '+c+' cm. Quant fa l’altura respecte de la base?',b,'cm','L’altura parteix la base en dues meitats; utilitza la meitat com a catet.']],
    ['base-des-daltura',9,(a,b,c)=>['Un triangle isòsceles té altura '+b+' cm i costats iguals de '+c+' cm. Quant fa la base perpendicular a aquesta altura?',2*a,'cm','Calcula la meitat de la base amb Pitàgores i duplica-la.']],
    ['area-des-del-triangle',9,(a,b,c)=>['Un triangle isòsceles té base '+2*a+' cm i dos costats iguals de '+c+' cm. Quina àrea té?',a*b,'cm²','Troba l’altura dividint abans la base en dues meitats. Aplica àrea = base × altura / 2.']]
  ]);
  root.MIEspacialMasteryPitagores2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
