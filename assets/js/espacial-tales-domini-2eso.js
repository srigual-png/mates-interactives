/* Tales, escales i mesures indirectes de 2n: nuclis didàctics provisionals, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.espacial.tales.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/º/g,'°').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'tales',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const a=r(2,5),b=r(6,9),k=r(2,4);
      const [q,v,u,g]=make(a,b,k);
      return num(t,q,v,u,g,g,{id,a,b,k},anchor);
    }])));
  }
  group('plànol-i-realitat',1,'escales',[
    ['plan-a-real',3,(a,b,k)=>['Un segment de '+a+' cm en un plànol a 1:'+100*k+' representa quants metres a la realitat?',a*k,'m','Multiplica pel denominador per obtenir centímetres reals i divideix per 100.']],
    ['real-a-plan',4,(a,b,k)=>['Una paret de '+a*k+' m es dibuixa a escala 1:'+100*k+'. Quants centímetres fa al plànol?',a,'cm','Passa la llargada real a centímetres i divideix-la pel denominador de l’escala.']],
    ['comparar-representacions',4,(a,b,k)=>['Una paret real de '+a*k+' m apareix a les escales 1:'+100*k+' i 1:'+200*k+'. Quants centímetres més llarga és al primer plànol?',a/2,'cm','Calcula les dues mides al paper i resta-les; un denominador més gran dona un dibuix més petit.']]
  ]);
  group('distancia-mapa',1,'escales',[
    ['mapa-a-quilometres',5,(a,b,k)=>['En un mapa a 1:'+100000*k+', dos pobles estan a '+a+' cm. Quants quilòmetres els separen?',a*k,'km','Multiplica per l’escala i divideix els centímetres reals per 100.000.']],
    ['quilometres-a-mapa',5,(a,b,k)=>['Dos pobles són a '+a*k+' km. En un mapa a 1:'+100000*k+', quants centímetres els separen?',a,'cm','Converteix la distància real a cm i divideix pel denominador.']],
    ['camins-al-mapa',5,(a,b,k)=>['Una ruta té dos trams de '+a+' i '+b+' cm en un mapa a 1:'+100000*k+'. Quants quilòmetres fa el recorregut real?',(a+b)*k,'km','Suma els dos trams de mapa abans de convertir a la distància real.']]
  ]);
  group('maqueta-i-escala',1,'escales',[
    ['de-maqueta-a-peca',6,(a,b,k)=>['En una maqueta a escala 1:'+10*k+', una peça mesura '+a+' cm. Quina longitud té la peça real?',a*10*k,'cm','Multiplica la longitud de la maqueta pel denominador.']],
    ['de-peca-a-maqueta',6,(a,b,k)=>['Una peça real de '+10*k*b+' cm es reprodueix en una maqueta a escala 1:'+10*k+'. Quant mesura a la maqueta?',b,'cm','Divideix els centímetres reals pel denominador de l’escala.']],
    ['reconstruir-escala',6,(a,b,k)=>['Una maqueta fa '+a+' cm de llarg i l’objecte real en fa '+a*10*k+'. Si l’escala és 1:n, quant val n?',10*k,'','Divideix la longitud real per la de la maqueta.']]
  ]);
  group('transferir-un-altre-costat',1,'exemples',[
    ['transferir-a-la-realitat',10,(a,b,k)=>['En un plànol, una sala és de '+a+' × '+b+' cm. Al costat dibuixat de '+a+' cm li corresponen '+a*k+' m reals. Quants metres fa l’altre costat real?',b*k,'m','Troba els metres reals per cada centímetre dibuixat i aplica’ls a l’altre costat.']],
    ['transferir-al-plànol',10,(a,b,k)=>['Una sala real fa '+a*k+' × '+b*k+' m. El costat de '+a*k+' m es dibuixa amb '+a+' cm. Quants centímetres ha de fer l’altre costat al plànol?',b,'cm','Amb cada centímetre es representen '+k+' metres. Divideix la segona longitud real.']],
    ['diferencia-de-costats',10,(a,b,k)=>['En un plànol, els costats d’una sala fan '+a+' i '+b+' cm. El curt fa '+a*k+' m reals. Quants metres més fa el costat llarg a la realitat?',(b-a)*k,'m','Aplica l’escala a la diferència entre els dos costats dibuixats.']]
  ]);
  group('tales-segments-homolegs',2,'tales',[
    ['segment-total',1,(a,b,k)=>['D és sobre AB i E és sobre AC. DE és paral·lel a BC. AD fa '+a+' cm, AB fa '+a*k+' cm i AE fa '+b+' cm. Quant fa AC?',b*k,'cm','Els triangles ADE i ABC són semblants: AD/AB = AE/AC.']],
    ['segment-interior',2,(a,b,k)=>['En el triangle ABC, D és sobre AB i E sobre AC, amb DE paral·lel a BC. AD fa '+a+' cm, AB fa '+a*k+' cm i AC fa '+b*k+' cm. Quina llargada té AE?',b,'cm','Amb AD/AB trobes la raó del triangle gran al petit; aplica-la a AC.']],
    ['tram-exterior',1,(a,b,k)=>['D i E són als costats AB i AC, amb DE paral·lel a BC. AD fa '+a+' cm, AB fa '+a*k+' cm i AE fa '+b+' cm. Quina és la llargada del tram EC?',b*(k-1),'cm','Troba AC amb les proporcions de Tales i resta el tram AE.']]
  ]);
  group('proporcio-ombres',2,'indirectes',[
    ['altura-des-dombra',7,(a,b,k)=>['Un pal de '+a+' m fa '+b+' m d’ombra. En el mateix lloc i instant, un arbre vertical fa '+b*k+' m d’ombra. Quant fa d’alt?',a*k,'m','Com que la inclinació dels raigs és la mateixa, les altures creixen com les ombres.']],
    ['ombra-des-daltura',8,(a,b,k)=>['Un pal de '+a+' m fa '+b+' m d’ombra. Sobre un terreny pla i en les mateixes condicions, quina ombra fa un arbre vertical de '+a*k+' m?',b*k,'m','Aplica a l’ombra el factor d’ampliació de l’altura.']],
    ['altura-mes-que-referencia',7,(a,b,k)=>['Un pal de '+a+' m projecta '+b+' m d’ombra. Un fanal vertical projecta '+b*k+' m d’ombra en les mateixes condicions. Quants metres més alt és el fanal?',a*(k-1),'m','Calcula l’altura del fanal amb la proporció i resta l’altura del pal.']]
  ]);
  group('mesura-indirecta',2,'estrategia',[
    ['ample-des-de-vora',9,(a,b,k)=>['Per estimar l’amplada d’un riu, es construeixen dos triangles semblants. Un costat del triangle petit de '+a+' m correspon a un de '+a*k+' m del gran. Si el costat petit homòleg de l’amplada és de '+b+' m, quina amplada fa el riu?',b*k,'m','Calcula la raó del triangle petit al gran i aplica-la al costat homòleg de l’amplada.']],
    ['mesura-accessible-inversa',9,(a,b,k)=>['Dos triangles semblants es comparen per mesurar un fossat. Un segment accessible de '+a+' m correspon a un de '+a*k+' m en el gran. Un altre costat del gran fa '+b*k+' m. Quant ha de fer el costat corresponent del petit?',b,'m','Fes servir la raó inversa: divideix el costat del gran pel factor trobat.']],
    ['triar-costat-per-mesurar',9,(a,b,k)=>['Per deduir una amplada amb triangles semblants, el costat que es pot mesurar en el triangle petit és '+b+' m i correspon a l’amplada del gran. Un altre parell de costats és de '+a+' i '+a*k+' m, del petit al gran. Quants metres de diferència hi ha entre l’amplada real i el seu costat corresponent?',b*(k-1),'m','Compara els costats corresponents per trobar la raó i, al final, resta les dues longituds.']]
  ]);
  root.MIEspacialMasteryTales2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
