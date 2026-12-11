/* Quatre famílies validades: tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.mediana.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(values){
    const out=values.slice();
    for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  const clean=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’'.,;:!?]/g,' ').replace(/\s+/g,' ').trim();
  const fmt=n=>String(n).replace('.',',').replace(/^-/,'−');
  const list=a=>a.map(fmt).join('; ');
  const sorted=a=>a.slice().sort((x,y)=>x-y);
  const mid=a=>{
    const b=sorted(a),i=Math.floor(b.length/2);
    return b.length%2?b[i]:(b[i-1]+b[i])/2;
  };
  const nInput=s=>{
    const t=String(s).trim().replace(/−/g,'-').replace(',','.');
    if(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t))return Number(t);
    const m=t.match(/^([+-]?\d+)\s*\/\s*(\d+)$/);
    return m&&Number(m[2])?Number(m[1])/Number(m[2]):NaN;
  };
  function item(question,result,distractors,guide,solution,theoryAnchor,{aliases=[],facts}={}){
    const number=typeof result==='number',correct=number?fmt(result):result;
    const valid=new Set([correct,...aliases].map(clean));
    const check=number?input=>nInput(input)===result:input=>valid.has(clean(input));
    // Reserve only for coincident distractors with the same numeric value.
    const extra=number?[result+1,result-1,result+2,result-2]:[];
    const wrong=[...new Set([...distractors,...extra].map(x=>typeof x==='number'?fmt(x):x))].filter(x=>!check(x));
    if(wrong.length<3)throw new Error('Falten distractors de mediana');
    return {topicId:'mediana',question,correct,options:mix([correct,...wrong.slice(0,3)]),guide,solution,theoryAnchor,
      masteryOpenCheck:check,coverageHint:number?'Escriu el nombre. Pots utilitzar coma o punt decimal.':'Escriu el terme o la resposta que es demana.',facts};
  }
  const data=a=>'<b>'+list(a)+'</b>';
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function medianOf(a,guide,anchor,why,wrong,question){
    const b=sorted(a),i=Math.floor(b.length/2),n=b.length;
    return item(question||'Quina és la mediana de les dades '+data(a)+'?',mid(a),wrong||[b[i-1],b[i+1],b[0]],
      [guide],['Ordenem les dades: '+list(b)+'.',why||(n%2?'La dada de la posició '+(i+1)+' és '+fmt(b[i])+'.':'Fem la mitjana de '+fmt(b[i-1])+' i '+fmt(b[i])+': '+fmt(mid(a))+'.')],anchor,{facts:{oracle:'median',a}});
  }
  const tasks=[
    task('calcular-mediana-senar',1,[
      ['ordenar-llista-senar',()=>{
        const x=rnd(8,16),a=[x+5,x-6,x+2,x-3,x];
        return medianOf(a,'Ordena les cinc dades i agafa la tercera.','senar');
      }],
      ['conservar-valors-repetits',()=>{
        const x=rnd(5,12),a=[x+4,x-2,x,x-2,x+7,x-2,x];
        return medianOf(a,'Conserva totes les repeticions quan ordenis.','senar',
          'La quarta observació és '+x+'. Els valors repetits també compten.',
          [x-2,x+4,x+7],'Quina és la mediana de les set observacions '+data(a)+'?');
      }],
      ['llegir-recomptes-senars',()=>{
        const x=rnd(3,10),low=rnd(1,2),a=[...Array(low).fill(x-2),...Array(3).fill(x),...Array(4-low).fill(x+4)];
        const q='Quina és la mediana? El valor <b>'+(x-2)+'</b> surt '+low+' cop'+(low!==1?'s':'')+', el <b>'+x+'</b> surt 3 cops i el <b>'+(x+4)+'</b> surt '+(4-low)+' cops.';
        return medianOf(a,'Escriu cada valor tantes vegades com surt.','senar',
          'Hi ha set observacions: la quarta és '+x+'.',[x-2,x+4,3],q);
      }]
    ]),
    task('distingir-mitjana-mediana',1,[
      ['identificar-mesura-pel-procediment',()=>item(
        'L’Ona ordena set dades i agafa la quarta. Quina mesura calcula?','Mediana',['Mitjana','Moda','Rang'],
        ['Fixa’t que utilitza la posició central, no la suma.'],['A la llista ordenada de set dades, la quarta és la del mig. Aquest procediment calcula la mediana.'],'mitjana',
        {aliases:['la mediana'],facts:{oracle:'text',answer:'Mediana'}})],
      ['identificar-mitjana-pel-procediment',()=>item(
        'En Pol suma totes les dades i divideix la suma pel nombre de dades. Quina mesura calcula?','Mitjana',['Mediana','Moda','Rang'],
        ['El procediment fa servir la suma de totes les dades.'],['Sumar totes les dades i dividir per quantes n’hi ha dona la mitjana.'],'mitjana',
        {aliases:['la mitjana','mitjana aritmetica','la mitjana aritmetica'],facts:{oracle:'text',answer:'Mitjana'}})],
      ['triar-resultat-central-davant-del-promig',()=>{
        const x=rnd(4,9),a=[x-3,x-1,x,x+2,x+12],avg=x+2;
        return medianOf(a,'La mediana es troba per posició, no dividint la suma.','mitjana',
          'La tercera dada és '+x+'. La mitjana, en canvi, és '+avg+'.',[avg,x-1,x+12],
          'L’Aina ha calculat dues mesures amb '+data(a)+'. Una és la mitjana ('+avg+') i l’altra és la mediana. Quina és la mediana?');
      }]
    ]),
    task('calcular-mediana-parella',2,[
      ['dos-centrals-distints',()=>{
        const x=rnd(6,14),a=[x+8,x-3,x+4,x-1,x+2,x-6];
        return medianOf(a,'Ordena les dades i fes la mitjana de la tercera i la quarta.','parell',null,[x-1,x+2,x+4]);
      }],
      ['dos-centrals-iguals',()=>{
        const x=rnd(4,12),a=[x+7,x,x-2,x-5,x+4,x];
        return medianOf(a,'Pot ser que les dues posicions centrals tinguin el mateix valor.','parell',
          'Els dos valors centrals són '+x+' i '+x+'; la seva mitjana és '+x+'.',[x-2,x+4,2*x]);
      }],
      ['centrals-de-signe-diferent',()=>{
        const m=rnd(4,7),n=m-1,a=[n+4,-m,n,-m-6];
        return medianOf(a,'Ordena els negatius i els positius; conserva el signe quan sumis.','parell',null,[m,n,-m],
          'Les temperatures són '+data(a)+' °C. Quina és la mediana?');
      }]
    ]),
    task('interpretar-efecte-extrem-mediana',2,[
      ['afegir-extrem-alt-a-senar',()=>{
        const x=rnd(5,12),a=[x-4,x-2,x,x+4,x+6],v=x+30;
        return item('A les dades '+data(a)+' hi afegim <b>'+v+'</b>. Quina és la nova mediana?',mid([...a,v]),[x,x+4,v],
          ['Ara hi ha sis dades: cal usar dues posicions centrals.'],['El nou valor és al final. Els centrals són '+x+' i '+(x+4)+'.','La nova mediana és '+(x+2)+'.'],'mitjana',
          {facts:{oracle:'median',a:[...a,v]}});
      }],
      ['afegir-extrem-baix-a-parell',()=>{
        const x=rnd(12,21),a=[x-3,x,x+4,x+7],v=x-10;
        return item('A les dades '+data(a)+' hi afegim <b>'+v+'</b>. Quina és la nova mediana?',mid([...a,v]),[x+2,x+4,v],
          ['El valor nou va al principi i ara hi ha cinc dades.'],['Després d’ordenar: '+list([v,...a])+'.','La tercera dada és '+x+'.'],'mitjana',
          {facts:{oracle:'median',a:[...a,v]}});
      }],
      ['extrem-sense-canvi-amb-empat',()=>{
        const x=rnd(5,12),a=[x-2,x,x,x+4,x+5],v=x-4;
        return item('Les dades '+data(a)+' tenen mediana '+x+'. Hi afegim <b>'+v+'</b>. En quantes unitats canvia la mediana?',Math.abs(mid([...a,v])-mid(a)),[1,2,x],
          ['Compara la mediana antiga amb la nova: fixa’t en els dos valors centrals.'],['Hi ha sis dades: els dos valors centrals són '+x+' i '+x+'.','La mediana continua sent '+x+'; el canvi és 0.'],'mitjana',
          {facts:{oracle:'delta',a,b:[...a,v]}});
      }]
    ])
  ];
  root.MIEstocMasteryMediana=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
