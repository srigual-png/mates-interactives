/* Proporcionalitat de 2n ESO: nou famílies reals i tres casos de cadascuna. */
(function(root){
  'use strict';
  const key='mi.2eso.numeric.proporcionalitat.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=n=>String(n).replace('.',',');
  const money=n=>(n/100).toFixed(2).replace('.',',');
  const norm=s=>String(s).trim().replace(/[−–]/g,'-');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,anchor,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,familyAnchor:anchor,diff:level})}))});
  function ex(type,question,correct,wrong,guide,solution,check,facts,openHint){
    correct=String(correct);const pool=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(pool.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {type,topicId:'proporcionalitat',course:'2n',question,correct,options:mix([correct,...pool.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint};
  }
  function num(t,q,value,h,s,f){
    const c=dec(value),check=x=>{const y=norm(x);return /^\d+(?:[.,]\d+)?$/.test(y)&&Number(y.replace(',','.'))===value;};
    return ex(t,q,c,[1,2,3,5].map(d=>dec(value+d)),h,s,check,f,'Escriu només el valor numèric.');
  }
  function choice(t,q,opts,i,guide,solution,facts){
    const labels=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((x,j)=>'<b>'+labels[j]+'.</b> '+x).join('<br>')+'<br>Escriu o tria la lletra.',
      labels[i],labels,guide,solution,x=>norm(x).toUpperCase()===labels[i],facts,'Indica només la lletra.');
  }
  function table(xs,ys){
    return '<table class="mi-proportion-table"><caption>Magnituds x i y</caption><tbody><tr><th scope="row">x</th>'+
      xs.map(v=>'<td>'+v+'</td>').join('')+'</tr><tr><th scope="row">y</th>'+ys.map(v=>'<td>'+v+'</td>').join('')+'</tr></tbody></table>';
  }
  function recognize(mode){
    const k=r(2,8),p=r(2,7);
    const q=mode===0?'Una botiga cobra '+k+' € per kg, sense quota inicial. El preu total és proporcional als kg?':
      mode===1?'Un taxi cobra una quota fixa de '+p+' € i després '+k+' € per km. El preu total és proporcional a la distància?':
        'Les magnituds de la taula són directament proporcionals?'+table([1,2,3],[k,2*k,3*k+p]);
    const opts=['Sí, perquè el quocient entre les dues magnituds és constant','No, perquè hi ha una quota fixa positiva','No, perquè la darrera columna trenca la raó constant','Sí, perquè totes dues quantitats creixen'];
    return choice(mode===2?2:1,q,opts,mode,'Compara els quocients y/x; créixer alhora no és suficient.',
      ['Sense quota, el preu per kg és constant.','La quota fixa es paga una vegada. Duplicar la distància no duplica el total.','Les dues primeres columnes tenen raó '+k+'; la tercera no.'][mode],{oracle:'label',i:mode});
  }
  function strategy(mode){
    const k=r(2,7),a=r(3,8),b=r(9,14);
    const q=['Si '+a+' entrades costen '+a*k+' €, vols trobar el preu de '+b+' entrades. Què calcula directament el preu d’una entrada?',
      'Si '+a+' kg costen '+a*k+' €, com trobes el preu del triple de kg sense passar per la unitat?',
      'Dues botigues venen paquets de pesos diferents. Què és millor comparar per saber quina és més econòmica?'][mode];
    const opts=['Divideix '+a*k+' entre '+a+'; obtens el preu per unitat','Multiplica el mateix preu total per 3','Compara els preus per quilogram','Compara només els preus totals'];
    return choice(9,q,opts,mode,'L’elecció de l’estratègia depèn de la dada que vols obtenir.',
      ['Dividir el cost pel nombre d’entrades obté el cost unitari.','El mateix factor multiplica el pes i el cost.','Amb bases diferents, compara el cost d’una mateixa unitat.'][mode],{oracle:'label',i:mode});
  }
  function tabular(mode){
    const a=r(2,5),b=r(6,9),c=r(10,14),k=r(2,7);
    const grid=mode===1?table([a,b,'□'],[a*k,b*k,c*k]):table([a,b,c],[a*k,b*k,mode===2?c*k+1:'□']);
    const q=mode===0?'Tria el valor de y que falta a la darrera columna.':mode===1?'Tria el valor de x que falta a la darrera columna.':'Només l’última y és incorrecta. Quin és el valor que la repara?';
    return num([3,8,16][mode],q+grid,mode===1?c:c*k,
      'Identifica la constant amb una columna completa i aplica-la a l’última.',
      'La constant és '+k+'; la parella final ha de ser ('+c+', '+c*k+').',{oracle:'table',a,b,c,k,mode});
  }
  function factors(mode){
    const a=r(2,6),b=r(7,11),k=r(2,6);
    return num(mode===1?5:7,mode===0?'Completa una raó equivalent: '+a+' : '+b+' = '+a*k+' : □. Quin terme falta?':
      mode===1?'En ampliar el primer terme de '+a+' a '+a*k+', per quin factor es multipliquen tots dos termes de la raó?':
      'Completa una raó equivalent: □ : '+b+' = '+a*k+' : '+b*k+'. Quin terme falta?',
      mode===0?b*k:mode===1?k:a,'Mantén la raó aplicant el mateix factor als dos termes i en el mateix sentit.',
      'El factor que uneix les dues raons és '+k+'. La raó final és '+a*k+' : '+b*k+'.',{oracle:'factors',a,b,k,mode});
  }
  function rate(mode){
    const a=r(4,8)*2,k=r(3,9)+(mode===1?0.5:0),b=a*k;
    return num([4,6,13][mode],mode===0?'Un vehicle recorre '+b+' km en '+a+' hores a velocitat constant. Quina velocitat té en km/h?':
      mode===1?'Un producte equivalent costa '+b+' € per '+a+' kg. Quin és el preu en euros per kg?':
      'Una màquina fabrica '+b+' peces en '+a+' hores. Si manté aquest ritme, quantes hores necessita per fer '+(b*2)+' peces?',
      mode===2?a*2:k,'La constant unitària es calcula dividint el total per la quantitat.',
      'La taxa és '+b+' ÷ '+a+' = '+dec(k)+'.'+(mode===2?' El doble de peces demana el doble d’hores.':''),
      {oracle:'rate',a,b,mode});
  }
  function budget(mode){
    const p=r(15,35)*10,count=r(4,10),rest=r(3,p-2),b=count*p+rest;
    return num(14,'Cada llibreta costa '+money(p)+' € i disposes de '+money(b)+' €. '+
      (mode===0?'Quantes en pots comprar com a màxim?':mode===1?'Si en compres el màxim, quants euros et sobren?':'Quants euros et falten per poder comprar-ne una més que el màxim actual?'),
      mode===0?count:mode===1?rest/100:(p-rest)/100,
      'Divideix el pressupost pel preu unitari. Només pots comprar llibretes senceres.',
      'En pots comprar '+count+' i sobren '+money(rest)+' €. Per una més falten '+money(p-rest)+' €.',
      {oracle:'budget',p,b,mode});
  }
  function compare(mode){
    const a=r(2,5),b=r(6,9),k=r(3,9)*25,other=mode===0?k+25:mode===1?k-25:k;
    const A=a*k,B=b*other;
    return choice(10,'La botiga A ven '+a+' kg a '+money(A)+' € i B ven '+b+' kg a '+money(B)+' €. On surt més barat el quilogram?',
      ['A','B','Tenen el mateix preu per kg','No es pot saber'],mode,'Divideix cada preu total pels seus quilograms.',
      'A costa '+money(k)+' €/kg i B costa '+money(other)+' €/kg.',{oracle:'compare',a,b,A,B});
  }
  function share(mode){
    const a=r(2,5),b=r(6,8),c=r(2,4),k=r(3,8),T=(a+b+(mode===2?c:0))*k;
    return num(mode===2?12:11,mode===0?'Repartim '+T+' premis en la raó A:B = '+a+':'+b+'. Quants rep A?':
      mode===1?'Repartim '+T+' premis en la raó A:B = '+a+':'+b+'. Quants més en rep B que A?':
      'Repartim '+T+' premis en la raó A:B:C = '+a+':'+b+':'+c+'. Quants premis rep C?',
      [a*k,(b-a)*k,c*k][mode],'Divideix el total per la suma dels termes de la raó i aplica les parts demanades.',
      'Una part val '+k+' premis.',{oracle:'share',a,b,c:mode===2?c:0,T,mode});
  }
  function diagnose(mode){
    const a=r(2,6),b=r(7,10),k=r(2,6);
    const q=mode===0?a+' unitats costen '+a*k+' €. Algú diu que '+b+' unitats costen '+(a*k+b-a)+' €, perquè suma el mateix increment. Quin error hi ha?':
      mode===1?a+' unitats costen '+a*k+' €. Algú obté el preu d’una unitat dividint '+a+' per '+a*k+'. Quin error hi ha?':
      'Volen construir una taula proporcional amb les parelles ('+a+', '+a*k+') i ('+b+', '+(b*k+1)+'). Què la invalida?';
    return choice(mode===2?17:15,q,['Se suma en comptes d’aplicar el preu unitari','Es divideix en l’ordre contrari','Els dos quocients y/x són diferents','No hi ha cap error'],
      mode,'Comprova la unitat del quocient i si la constant es manté.',
      'Per aquestes dades el valor unitari correcte és '+k+'; fes servir aquesta constant per verificar el càlcul.',{oracle:'label',i:mode});
  }
  const tasks=[
    task('reconeixement-proporcionalitat',1,'que-es',[['trobar-relacio-sense-quota',()=>recognize(0)],['descartar-una-quota-fixa',()=>recognize(1)],['detectar-columna-incompatible',()=>recognize(2)]]),
    task('seleccio-estrategia-proporcional',1,'proporcio',[['seleccionar-reduccio-a-la-unitat',()=>strategy(0)],['seleccionar-factor-conegut',()=>strategy(1)],['seleccionar-comparacio-a-igual-unitat',()=>strategy(2)]]),
    task('taules-i-escalatge',2,'proporcio',[['completar-y',()=>tabular(0)],['completar-x',()=>tabular(1)],['reparar-una-columna',()=>tabular(2)]]),
    task('factors-i-raons-equivalents',1,'factor',[['escalar-el-segon-terme',()=>factors(0)],['deduir-el-factor-descala',()=>factors(1)],['desfer-lescalatge-en-una-rao',()=>factors(2)]]),
    task('taxes-i-constant',1,'constant',[['obtenir-velocitat-en-distancia-per-hora',()=>rate(0)],['calcular-preu-unitari-decimal',()=>rate(1)],['usar-la-taxa-per-reconstruir-el-temps',()=>rate(2)]]),
    task('compra-amb-pressupost',1,'unitat',[['trobar-maxim-dunitats-senceres',()=>budget(0)],['calcular-el-diner-sobrant',()=>budget(1)],['calcular-el-que-falta-per-superar-el-maxim',()=>budget(2)]]),
    task('comparacio-de-taxes',2,'unitat',[['trobar-primera-oferta-mes-barata',()=>compare(0)],['trobar-segona-oferta-mes-barata',()=>compare(1)],['reconeixer-empat-unitari',()=>compare(2)]]),
    task('repartiment-proporcional',2,'repartiment',[['obtenir-un-grup-del-repartiment',()=>share(0)],['comparar-grups-del-repartiment',()=>share(1)],['repartir-amb-tres-termes',()=>share(2)]]),
    task('diagnosi-proporcionalitat',2,'errors',[['detectar-error-additiu',()=>diagnose(0)],['detectar-divisio-unitaria-invertida',()=>diagnose(1)],['detectar-no-conservacio-de-la-constant',()=>diagnose(2)]])
  ];
  root.MINumericMasteryProporcionalitat2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
