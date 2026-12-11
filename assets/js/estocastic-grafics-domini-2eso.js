/* Problemes amb grafics de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.grafics.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'grafics',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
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
  function graph(fn,args,alt){
    const markup=typeof root[fn]==='function'?root[fn](...args):'';
    return markup?'<div role="img" aria-label="'+alt+'">'+markup+'</div>':'<p>'+alt+'</p>';
  }
  const bars=(counts,start=0)=>graph('svgBars',[counts.map((_,i)=>String.fromCharCode(65+i)),counts,{axisMin:start}],
    'Gràfic de barres amb eix que comença a '+start+'. '+counts.map((v,i)=>String.fromCharCode(65+i)+': '+v).join('; ')+'.');
  const pie=(ratios)=>graph('svgPie',[['A','B','C'],ratios],'Diagrama de sectors. A: '+ratios[0]+'%; B: '+ratios[1]+'%; C: '+ratios[2]+'%.');
  const dots=(values)=>graph('svgDotPlot',[values],'Gràfic de punts: '+[...new Set(values)].map(v=>v+': '+values.filter(w=>w===v).length+' punts').join('; ')+'.');
  const symbols=(counts)=>graph('pictogram',[['A','B','C'],counts,4,'●'],'Cada cercle val 4 i mig cercle val 2. '+counts.map((v,i)=>String.fromCharCode(65+i)+': '+Math.floor(v/4)+' cercles i '+(v%4?'mig cercle':'cap mig cercle')).join('; ')+'.');
  function group(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const a=r(3,7),b=r(4,8),c=r(2,4);
      const [q,v,u,g,data]=make(a,b,c);
      return num(t,q,v,u,g,g,{id,a,b,c,...data},anchor);
    }])));
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const [q,opts,i,g]=make();
      return choice(t,q,opts,i,g,g,{id},anchor);
    }])));
  }
  group('llegir-el-valor-representat',1,'altres',[
    ['llegir-barra',1,(a,b,c)=>['Quina és la freqüència de la categoria B?'+bars([a,b,c]),b,'','Llegeix l’altura de B a l’escala vertical.',{counts:[a,b,c]}]],
    ['llegir-pictograma',6,(a,b,c)=>['Quantes observacions corresponen a la categoria B?'+symbols([8,4*a+2,12]),4*a+2,'','Multiplica els cercles complets per 4 i afegeix-ne 2 si hi ha mig cercle.',{counts:[8,4*a+2,12]}]],
    ['llegir-punts',7,(a,b,c)=>{const values=[1,2,2,3,4,4,4];return ['Quina freqüència té el valor 4?'+dots(values),3,'','Compta quants punts hi ha directament sobre 4.',{values}];}]
  ]);
  group('calcular-des-del-grafic',1,'sectors',[
    ['sumar-dues-barres',2,(a,b,c)=>['Quantes observacions hi ha sumant les categories A i C?'+bars([a,b,c]),a+c,'','Suma les freqüències de les dues categories seleccionades.',{counts:[a,b,c]}]],
    ['percentatge-de-dues-categories',4,(a,b,c)=>{const ratios=[5*a,25,75-5*a];return ['Quin percentatge representen conjuntament A i B?'+pie(ratios),ratios[0]+ratios[1],'%','Suma els percentatges de les categories que demana la pregunta.',{ratios}];}],
    ['angle-a-partir-de-percentatge',5,(a,b,c)=>{const ratios=[5*a,25,75-5*a];return ['Quants graus mesura l’angle del sector A?'+pie(ratios),18*a,'°','Una volta són 360°. Calcula’n la part que correspon a A.',{ratios}];}]
  ]);
  options('triar-i-descriure-representacio',1,'altres',[
    ['reconeixer-pareto',8,()=>['Quina característica ha de tenir l’ordre de les barres d’un Pareto?',['Van de major a menor freqüència','Van de menor a major per ordre alfabètic','Les freqüències sempre són iguals','Només pot tenir dues barres'],0,'El Pareto ordena les categories de més freqüent a menys freqüent.']],
    ['adequacio-al-total',9,()=>['Quin gràfic permet veure més directament la part d’un total que ocupa cada categoria?',['Un polígon de freqüències','Un diagrama de sectors','Un diagrama de caixa','Un cronograma'],1,'La mida dels sectors correspon a les proporcions respecte del total.']],
    ['comprovar-elements-imprescindibles',12,()=>['Què necessites per poder relacionar cada barra amb el seu recompte i comparar-la amb una taula?',['Només el color','Només el títol','Les etiquetes de categoria i l’escala vertical','El nombre de píxels de la imatge'],2,'Cal identificar quina categoria és cada barra i quin valor representa la seva alçada.']]
  ]);
  options('contrastar-grafic-i-taula',2,'critica',[
    ['detectar-barra-discrepant',3,()=>['La taula dona A: 4, B: 6 i C: 8. Quina categoria és incorrecta en el gràfic?'+bars([4,7,8]),['A','B','C','Totes coincideixen'],1,'Compara cada lletra amb el seu recompte de la taula. B és 6, no 7.']],
    ['contrast-amb-ordre-canviat',3,()=>['A la taula, les categories surten en ordre C, A, B amb freqüències 8, 4 i 6. El gràfic següent les ordena A, B i C. És coherent?'+bars([4,6,8]),['Sí: cada lletra manté la seva freqüència','No: els ordres haurien de coincidir','No: A i C estan intercanviades','Falten valors per saber-ho'],0,'Fes correspondre les categories pel nom, no per la posició.']],
    ['contrast-percentatge-real',3,()=>['La taula dona A: 5, B: 5 i C: 10 (20 dades). El gràfic següent respecta aquestes freqüències?'+pie([20,30,50]),['Sí, perquè els percentatges sumen 100%','Sí, perquè C és la meitat','No: A i B haurien de representar 25% cadascuna','No: C hauria de representar 20%'],2,'A i B valen 5/20 cadascuna; tenir un total de 100% no garanteix que els sectors siguin correctes.']]
  ]);
  options('interpretar-escala-vertical',2,'critica',[
    ['eix-truncat',11,()=>['Per què la diferència ENTRE les dues barres pot semblar desproporcionada?'+bars([96,100],94),['Perquè el gràfic té dues categories','Perquè l’eix vertical comença a 94','Perquè els valors tenen tres xifres','Perquè les barres són del mateix color'],1,'Amb origen a 94, l’altura visible només representa l’excés sobre 94.']],
    ['doble-altura-no-doble-frequencia',11,()=>['Les alçades visibles són diferents en un gràfic que comença a 90. És correcte dir que B té el doble d’observacions que A?'+bars([93,96],90),['Sí, 96 és el doble de 93','Sí, perquè una barra pot doblar l’altra','No: les freqüències són 93 i 96','No: en realitat són totes dues 90'],2,'Les barres visibles fan 3 i 6, però cal comparar les freqüències reals: 93 i 96.']],
    ['arreglar-escala',11,()=>['Quin canvi faria que l’altura de les barres fos proporcional a la freqüència representada?'+bars([49,51],45),['Fer les barres estretes','Treure la llegenda','Invertir les categories','Fer començar l’eix vertical a 0'],3,'Amb zero a la base, l’altura representa el valor complet i no només una part retallada.']]
  ]);
  root.MIEstocasticMasteryGrafics2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
