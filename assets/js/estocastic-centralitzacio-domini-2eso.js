/* Problemes amb centralitzacio de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.centralitzacio.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'centralitzacio',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
      const a=r(4,8),b=r(2,3);
      const [q,v,g,data]=make(a,b);
      return num(t,q,v,'',g,g,{id,a,b,...data},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g,variant])=>[id,()=>({
      ...choice(t,q,opts,i,g,g,{id},anchor),...(variant?{variantId:variant}:{})
    })])));
  }
  const list=data=>data.join(', ');
  const table=(values,counts)=>'<table style="margin:10px auto;max-width:100%;border-collapse:collapse;text-align:center"><thead><tr><th scope="col">Valor</th><th scope="col" style="padding-left:12px">Recompte</th></tr></thead><tbody>'+
    values.map((v,i)=>'<tr><th scope="row">'+v+'</th><td>'+counts[i]+'</td></tr>').join('')+'</tbody></table>';
  group('mitjana-directa',1,'mitjana',[
    ['mitjana-dades-diferents',1,(a,b)=>{const data=[a+b,a-b,a+1,a-1];return ['Quina és la mitjana aritmètica de '+list(data)+'?',a,'Suma totes les dades i divideix per quatre.',{data}];}],
    ['mitjana-dades-repetides',1,(a,b)=>{const data=[a,a,a+2*b,a+2*b];return ['Calcula la mitjana de '+list(data)+'.',a+b,'Compta les repeticions: cada valor contribueix tantes vegades com es veu.',{data}];}],
    ['mitjana-quan-hi-ha-zero',1,(a,b)=>{const data=[a,0,a,0];return ['Quina és la mitjana de '+list(data)+'?',a/2,'Els zeros compten al denominador, tot i que no augmenten la suma.',{data}];}]
  ]);
  group('mediana-senar',1,'mediana',[
    ['mediana-desordenada',4,(a,b)=>{const data=[a+b,a-1,a+1,a-b,a];return ['Quina és la mediana de '+list(data)+'?',a,'Ordena les cinc dades i tria la tercera.',{data}];}],
    ['mediana-amb-repeticions',4,(a,b)=>{const data=[a+b,a,a,a+1,a-1];return ['Quina és la mediana de '+list(data)+'?',a,'Ordena totes les aparicions, també les repetides.',{data}];}],
    ['mediana-diferent-de-mitjana',4,(a,b)=>{const data=[a-1,a,a+1,a+2,a+9];return ['Quin valor ocupa el centre quan ordenem '+list(data)+' de menor a major?',a+1,'Com que hi ha cinc dades, la mediana és la tercera i no cal sumar.',{data}];}]
  ]);
  options('moda-i-interpretacio',1,'mediana',[
    ['moda-de-categoria',8,'Bus: 4 persones; a peu: 9; bici: 6; cotxe: 3. Quina és la moda?',['Bus','A peu','Bici','Cotxe'],1,'La moda és la categoria de més freqüència.'],
    ['dues-modes',7,'Les dades són 2, 2, 3, 4, 4 i 5. Quins valors comparteixen la freqüència màxima?',['Només el 2','Només el 4','El 2 i el 4','El 3 i el 5'],2,'El 2 i el 4 es repeteixen dues vegades; els altres només una.'],
    ['mesura-de-preferencia',9,'Quina mesura indica el llibre preferit que ha triat més alumnat en una enquesta?',['Mitjana','Mediana','Rang','Moda'],3,'La moda identifica el valor o la categoria que apareix més.']
  ]);
  group('extrems-i-dispersio',1,'rang',[
    ['rang-de-dades',10,(a,b)=>{const data=[a+b,a-b,a+1,a];return ['Quin és el rang de '+list(data)+'?',2*b,'Fes màxim menys mínim.',{data}];}],
    ['mida-maxima',10,(a,b)=>{const data=[a+b,a-b,a+1,a];return ['Quin és el màxim de '+list(data)+'?',a+b,'El màxim és la dada més gran del conjunt.',{data}];}],
    ['diferencia-rangs',11,(a,b)=>{const left=[a-1,a,a+1],right=[a-b,a,a+b];return ['A: '+list(left)+'. B: '+list(right)+'. Quantes unitats és més gran el rang de B que el d’A?',2*b-2,'Calcula el rang de cada grup i compara’ls. Els centres iguals no obliguen a tenir el mateix rang.',{left,right}];}]
  ]);
  group('recuperar-dada-des-mitjana',2,'mitjana',[
    ['recuperar-una-dada',2,(a,b)=>{const data=[a-b,a-1,a+1,a+b];return ['Cinc dades tenen mitjana '+a+'. Quatre són '+list(data)+'. Quina dada falta?',a,'Multiplica la mitjana per cinc i resta la suma coneguda.',{data,total:5,mean:a}];}],
    ['dues-dades-iguals-per-deduir',2,(a,b)=>{const data=[a-b,a+b];return ['Quatre dades tenen mitjana '+a+'. Dues són '+list(data)+', i les altres dues són iguals entre elles. Quant val cadascuna de les dues desconegudes?',a,'Resta la suma coneguda del total necessari i divideix la diferència entre dues dades.',{data,total:4,mean:a}];}],
    ['deduir-nova-dada',2,(a,b)=>['Quatre dades tenen mitjana '+a+'. Se n’afegeix una cinquena i la mitjana puja a '+(a+1)+'. Quina dada s’ha afegit?',a+5,'Fes la diferència entre la suma nova i l’antiga.',{}]]
  ]);
  group('mitjana-amb-frequencies',2,'mitjana',[
    ['mitjana-taula-simple',3,(a,b)=>{const values=[a,a+2],counts=[3,1];return ['Quina és la mitjana d’aquestes dades?'+table(values,counts),a+0.5,'Multiplica cada valor pel recompte, suma i divideix pel nombre de dades.',{values,counts}];}],
    ['mitjana-taula-zero',3,(a,b)=>{const values=[0,a,a+2],counts=[2,1,1];return ['Calcula la mitjana de la taula.'+table(values,counts),(2*a+2)/4,'Els zeros no augmenten la suma, però les seves dues aparicions compten.',{values,counts}];}],
    ['mitjana-taula-amb-pesos',3,(a,b)=>{const values=[a-b,a,a+b],counts=[1,2,5];return ['Quina mitjana té el conjunt representat?'+table(values,counts),a+b/2,'No facis la mitjana simple de les files: les freqüències indiquen pesos diferents.',{values,counts}];}]
  ]);
  group('mediana-parell',2,'mediana',[
    ['mediana-parella-distinta',5,(a,b)=>{const data=[a+2,a,a-2,a+5];return ['Quina és la mediana de '+list(data)+'?',a+1,'Ordena els quatre nombres i fes la mitjana dels dos centrals.',{data}];}],
    ['mediana-parella-repetida',5,(a,b)=>{const data=[a+2,a,a-2,a,a+1,a-1];return ['Quina és la mediana de '+list(data)+'?',a,'Ordena i pren les dues posicions centrals, que en aquest cas coincideixen.',{data}];}],
    ['mediana-parella-taula',6,(a,b)=>{const values=[a-1,a,a+3],counts=[1,2,3];return ['Calcula la mediana de les dades representades.'+table(values,counts),a+1.5,'Hi ha sis dades. Troba els valors de les posicions tercera i quarta abans de fer-ne la mitjana.',{data:values.flatMap((v,i)=>Array(counts[i]).fill(v))}];}]
  ]);
  options('efecte-de-valors-extrems',2,'extrems',[
    ['triar-centre-resistent',12,'Els valors 3, 4, 5, 6 i 60 inclouen un valor molt allunyat. Quina mesura de centre conserva millor el centre del grup principal?',['Mitjana','Mediana','Màxim','Rang'],1,'La mediana es basa en l’ordre i el 60, com a extrem, no passa a ser central.','outlier'],
    ['extrem-canvia-mitjana',12,'A les dades 2, 3, 4, 5 i 6, el 6 es reemplaça per 60. Quina afirmació és correcta?',['La mitjana no canvia','La mediana passa a ser 60','La mitjana augmenta i la mediana no canvia','La mitjana disminueix i la mediana augmenta'],2,'La suma ha augmentat, però el tercer valor ordenat continua sent 4.','outlier'],
    ['extrem-canvia-rang',12,'Es canvia la dada màxima de 10 a 100 sense canviar cap altra dada. Què es pot assegurar sobre el rang?',['No canvia','Baixa 90','Passa a ser exactament 100','Augmenta en 90'],3,'El mínim es manté; el rang augmenta tant com el màxim.','outlier']
  ]);
  root.MIEstocasticMasteryCentralitzacio2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
