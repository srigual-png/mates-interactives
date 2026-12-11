/* Set famílies validades: tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.moda.domini.v1';
  const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function mix(values){
    const out=values.slice();
    for(let i=out.length-1;i>0;i--){const j=rnd(0,i);[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  const clean=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/−/g,'-').replace(/\s+/g,' ').replace(/[.!?]+$/,'');
  const fmt=v=>typeof v==='number'?String(v).replace(/^-/,'−').replace('.',','):v;
  const list=a=>a.map(fmt).join('; ');
  const strong=a=>'<b>'+list(a)+'</b>';
  const labels=['Lectura','Música','Esport','Dibuix'];
  const colors=['Blau','Verd','Groc','Vermell'];
  const repeat=(v,n)=>Array(n).fill(v);
  const table=(labels,counts)=>'<table class="ex-table"><thead><tr><th scope="col">Valor o categoria</th><th scope="col">Freqüència</th></tr></thead><tbody>'+
    labels.map((x,i)=>'<tr><th scope="row">'+fmt(x)+'</th><td>'+counts[i]+'</td></tr>').join('')+'</tbody></table>';
  function frequency(a){
    const counts=new Map();
    for(const v of a)counts.set(v,(counts.get(v)||0)+1);
    const max=Math.max(...counts.values());
    return {max,modes:max===1?[]:[...counts].filter(([,n])=>n===max).map(([v])=>v)};
  }
  const sameSet=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
  function item(question,result,distractors,guide,solution,theoryAnchor,{aliases=[],facts}={}){
    const multiple=Array.isArray(result),numeric=typeof result==='number';
    const correct=multiple?result.map(fmt).join(' i '):fmt(result);
    const valid=new Set([correct,...aliases].map(clean));
    const expected=multiple?result.map(clean):[];
    function check(input){
      const s=clean(input);
      if(multiple){
        const given=s.split(/\s*(?:;|,|\bi\b)\s*/).filter(Boolean);
        return sameSet([...new Set(given)],expected)&&given.length===expected.length;
      }
      if(numeric)return /^[+-]?\d+(?:[.,]\d+)?$/.test(s)&&Number(s.replace(',','.'))===result;
      return valid.has(s);
    }
    const reserve=numeric?[result+1,result-1,result+2,result-2]:[];
    const wrong=[...new Set([...distractors,...reserve].map(x=>Array.isArray(x)?x.map(fmt).join(' i '):fmt(x)))].filter(x=>!check(x));
    if(wrong.length<3)throw new Error('Falten distractors de moda');
    return {topicId:'moda',question,correct,options:mix([correct,...wrong.slice(0,3)]),guide,solution,theoryAnchor,
      masteryOpenCheck:check,coverageHint:multiple?'Escriu totes les modes separades per «i» o punt i coma.':'Escriu només la resposta.',facts};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  const dataFrom=(keys,counts)=>keys.flatMap((v,i)=>repeat(v,counts[i]));
  function find(question,a,distractors,guide,theory){
    const {max,modes}=frequency(a);
    const result=modes.length===0?'No hi ha moda':modes.length===1?modes[0]:modes;
    const steps=max===1?['Cada valor apareix una sola vegada. Amb la convenció indicada, no hi ha moda.']:
      ['La freqüència màxima és '+max+'.',[...modes].map(fmt).join(' i ')+' '+(modes.length===1?'té':'tenen')+' aquesta freqüència.'];
    return item(question,result,distractors,[guide],steps,theory,{aliases:max===1?['cap','sense moda','no en te','cap moda']:[],facts:{oracle:'frequency',a}});
  }
  const text=(q,r,w,h,s,anchor,aliases=[])=>item(q,r,w,[h],[s],anchor,{aliases,facts:{oracle:'text',answer:r}});
  const premise='En aquesta pràctica, si totes les dades apareixen un sol cop, diem que no hi ha moda.';
  const tasks=[
    task('identificar-moda-numerica',1,[
      ['comptar-una-llista-desordenada',()=>{
        const x=rnd(3,14),a=[x+7,x,x-1,x+3,x,x+7,x,x+3];
        return find('Quina és la moda de '+strong(a)+'?',a,[x+7,x+3,x-1],'Compta les aparicions de cada valor.','comptar');
      }],
      ['llegir-una-taula-numerica',()=>{
        const x=rnd(4,11),v=[x-3,x,x+4,x+8],c=[4,6,2,5];
        return find('Quin valor és la moda de la taula?'+table(v,c),dataFrom(v,c),[v[3],v[2],v[0]],'Localitza la freqüència més alta i llegeix el valor d’aquella fila.','taula');
      }],
      ['separar-el-valor-i-la-frequencia',()=>{
        const x=rnd(7,12),v=[x-5,x,x+7],c=[3,5,4];
        return find('El valor '+v[0]+' apareix 3 cops, el '+v[1]+' apareix 5 cops i el '+v[2]+' apareix 4 cops. Quina és la moda?',
          dataFrom(v,c),[5,v[2],v[0]],'Escriu el valor que es repeteix més, no el recompte.','definicio');
      }]
    ]),
    task('identificar-moda-qualitativa',1,[
      ['comptar-noms-de-categoria',()=>{
        const v=mix(colors),a=mix(dataFrom(v,[5,3,2,1]));
        return find('Quina és la moda d’aquestes respostes? '+strong(a),a,v.slice(1),'Fes una marca per cada aparició del color.','qualitativa');
      }],
      ['llegir-categoria-en-taula',()=>{
        const v=mix(labels),c=[2,7,5,4];return find('Quina activitat és la moda?'+table(v,c),dataFrom(v,c),[v[0],v[2],v[3]],'Busca 7 a la columna de freqüències i llegeix-ne la categoria.','taula');
      }],
      ['ajuntar-dos-recomptes-per-categoria',()=>{
        const v=mix(labels),a=dataFrom(v,[5,7,6,4]);
        return find('Una votació té dos torns. A la taula, «al matí» i «a la tarda» són grups diferents. Quina activitat és la moda conjunta?'+
          '<table class="ex-table"><thead><tr><th scope="col">Activitat</th><th scope="col">Al matí</th><th scope="col">A la tarda</th></tr></thead><tbody>'+
          v.map((k,i)=>'<tr><th scope="row">'+k+'</th><td>'+[4,3,2,3][i]+'</td><td>'+[1,4,4,1][i]+'</td></tr>').join('')+'</tbody></table>',
          a,[v[0],v[2],v[3]],'Suma els dos recomptes de cada activitat abans de comparar.','qualitativa');
      }]
    ]),
    task('identificar-modes-empatades',1,[
      ['dues-modes-numeriques',()=>{
        const x=rnd(2,13),v=[x,x+2,x+6,x+9],a=mix(dataFrom(v,[3,3,2,1]));
        return find('Quines són totes les modes de '+strong(a)+'?',a,[[v[0],v[2]],[v[1],v[3]],[v[0],v[1],v[2]]],'Compara el màxim amb totes les altres freqüències.','multiples');
      }],
      ['tres-modes-de-categories',()=>{
        const v=mix(colors),c=[2,4,4,4];return find('Quins són tots els colors amb freqüència màxima?'+table(v,c),dataFrom(v,c),
          [[v[1],v[2]],[v[0],v[1],v[2]],[v[0],v[2],v[3]]],'Si hi ha un empat al màxim, no en deixis cap fora.','multiples');
      }],
      ['empat-amb-una-altre-frequencia-menor',()=>{
        const x=rnd(4,10),v=[x-3,x,x+3,x+7],c=[2,5,5,2];
        return find('Dos valors apareixen 2 cops i dos apareixen 5 cops. Quines són totes les modes de la taula?'+table(v,c),dataFrom(v,c),
          [[v[0],v[3]],[v[1],v[0]],v],'Només és rellevant l’empat a la freqüència màxima.','multiples');
      }]
    ]),
    task('interpretar-concepte-moda',1,[
      ['definicio-per-frequencia',()=>text('La moda és el valor que…','Apareix més vegades',['Té el valor numèric més gran','Queda just al mig','Resulta de dividir la suma pel nombre de dades'],
        'La moda descriu el recompte d’aparicions.','La moda correspon al valor de freqüència més gran.','definicio',['el valor mes frequent','valor mes frequent','el que apareix mes vegades','mes frequent'])],
      ['interpretar-una-moda-donada',()=>text('En una recollida de nombres, la moda única és 4. Què ens diu això?','El 4 és el valor més freqüent',['El número 4 ha aparegut quatre vegades','Hi havia quatre nombres en total','El 4 és la mediana'],
        'El 4 és un valor de les dades, no un recompte.','No sabem la freqüència exacta; només que 4 apareix més vegades que cada altre valor.','definicio',['el 4 apareix mes vegades','el 4 es el mes frequent','4 es el valor mes frequent'])],
      ['triar-el-procediment-correcte',()=>text('Vols trobar la moda d’una llista desordenada. Quina acció és imprescindible?','Comptar la freqüència de cada valor',['Ordenar i agafar el valor central','Sumar totes les dades','Buscar el valor més petit'],
        'Has de poder comparar les repeticions.','Compta quantes vegades surt cada valor i busca el recompte més alt.','comptar',['comptar les frequencias','comptar les aparicions de cada valor','comptar repeticions'])]
    ]),
    task('interpretar-moda-qualitativa',1,[
      ['triar-mesura-per-a-categories',()=>text('Les respostes són «metro», «bus» o «a peu». Quina mesura de centralització pots trobar sense convertir-les en nombres?','La moda',['La mitjana','La mediana','Cap mesura'],
        'Pots comptar quantes vegades surt cada categoria.','La moda és la categoria de transport més freqüent.','qualitativa',['moda'])],
      ['interpretar-una-categoria-modal',()=>text('En una enquesta, «a peu» és la moda única. Quina afirmació se’n dedueix?','És l’opció més habitual',['Tothom va a peu','Hi va exactament la meitat','És l’opció menys habitual'],
        'Més freqüent no vol dir tothom o una proporció concreta.','«A peu» supera cadascuna de les altres opcions, però no sabem quina part del total és.','qualitativa',['es lopcio mes habitual','es la mes habitual','es la categoria mes frequent','es lopcio mes frequent'])],
      ['trobar-un-possible-resultat-qualitatiu',()=>text('S’han preguntat els colors preferits. Quina resposta podria ser una moda vàlida?','Verd',['La suma dels colors','La mitjana dels colors','El valor que queda al mig de tots els colors'],
        'La moda ha de ser una de les categories comptades.','«Verd» pot ser la resposta que aparegui més vegades; no cal assignar un nombre als colors.','qualitativa',['el verd','color verd'])]
    ]),
    task('identificar-absencia-moda',1,[
      ['sense-repeticio-numerica',()=>{
        const x=rnd(4,12),a=[x+9,x-3,x+4,x,x+7];
        return find(premise+' Quina és la moda de '+strong(a)+'?',a,[a[0],x,x+4],'Comprova si hi ha cap valor repetit.','definicio');
      }],
      ['sense-repeticio-qualitativa',()=>{
        const v=mix(colors);return find(premise+' Quina és la moda de les respostes?'+table(v,[1,1,1,1]),v,v.slice(0,3),'Cada color té exactament el mateix recompte: una sola resposta.','definicio');
      }],
      ['distingir-absencia-dun-empat-repetit',()=>{
        const x=rnd(3,8),a=[x,x+1,x+2],b=[x,x,x+2],c=[x,x,x+2,x+2],d=[x,x+1,x+1,x+1],groups=mix([a,b,c,d]),names=['Grup A','Grup B','Grup C','Grup D'],correct=names[groups.indexOf(a)];
        const q=premise+' Quin grup no té moda?'+
          '<table class="ex-table"><thead><tr><th scope="col">Grup</th><th scope="col">Dades</th></tr></thead><tbody>'+
          groups.map((v,i)=>'<tr><th scope="row">'+names[i]+'</th><td>'+list(v)+'</td></tr>').join('')+'</tbody></table>';
        return item(q,correct,names.filter(x=>x!==correct),['L’empat amb freqüència superior a 1 no és el mateix que no repetir cap dada.'],
          ['L’únic grup sense cap dada repetida és '+correct+'.'],'multiples',{aliases:[correct.at(-1)],facts:{oracle:'group',groups,a,names}});
      }]
    ]),
    task('actualitzar-moda-amb-noves-dades',2,[
      ['la-moda-es-mante',()=>{
        const x=rnd(4,12),v=[x,x+2,x+6],c=[4,2,1],updated=[...dataFrom(v,c),v[2],v[2]];
        return find('A la taula inicial hi afegim dues dades de valor '+v[2]+'. Quina és la moda nova?'+table(v,c),updated,[v[1],v[2],3],
          'Suma les dues aparicions només a la freqüència del valor nou.','canvi');
      }],
      ['apareix-un-empat-nou',()=>{
        const v=mix(labels),c=[4,2,1,1],updated=[...dataFrom(v,c),v[1],v[1]];
        return find('A la votació inicial s’afegeixen dos vots a «'+v[1]+'». Quines són totes les modes ara?'+table(v,c),updated,[[v[0],v[2]],[v[1],v[3]],[v[0]]],
          'Recalcula les freqüències i comprova si s’iguala el màxim.','canvi');
      }],
      ['canvia-la-categoria-modal',()=>{
        const v=mix(colors),c=[5,4,2,1],updated=[...dataFrom(v,c),...repeat(v[1],3),v[2]];
        return find('S’afegeixen tres vots a «'+v[1]+'» i un a «'+v[2]+'». Quin color és ara la moda?'+table(v,c),updated,[v[0],v[2],v[3]],'Actualitza les dues files i compara els recomptes finals, no només els vots nous.','canvi');
      }]
    ])
  ];
  root.MIEstocMasteryModa=Object.freeze({key,tasks,
    create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}
  });
})(window);
