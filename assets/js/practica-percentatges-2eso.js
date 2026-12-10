/* Només pràctica: les variants d'una mateixa tasca comparteixen identificador. */
(function(root){
  'use strict';
  const families=[
    [1,'significat-i-equivalencies','Significat i equivalències',[
      ['interpretar-percentatge',1],['convertir-fraccio-decimal',2]
    ]],
    [1,'calcular-part-percentual','Calcular una part percentual',[
      ['calcular-part',3,8,16,17]
    ]],
    [1,'percentatge-duna-part','Trobar el percentatge que representa una part',[
      ['trobar-percentatge',4]
    ]],
    [1,'canvi-percentual-directe','Aplicar un canvi percentual',[
      ['aplicar-canvi',6,7]
    ]],
    [2,'reconstruccio-total-inicial','Reconstruir el total o el valor inicial',[
      ['recuperar-total',5],['desfer-canvi',9,10]
    ]],
    [2,'taxa-de-variacio','Trobar la taxa de variació',[
      ['trobar-taxa',11,12]
    ]],
    [2,'canvis-successius-i-comparacio','Analitzar canvis successius i comparar descomptes',[
      ['compondre-descomptes',13],['avaluar-canvis-oposats',14],['comparar-promocions',15]
    ]],
    [2,'percentatge-compost-en-context','Calcular una part d’un subconjunt',[
      ['calcular-part-de-part',18]
    ]]
  ];
  const tasks=Object.freeze(families.flatMap(([level,family,label,items])=>items.map(([id,...types])=>
    Object.freeze({id,level,family,label,types:Object.freeze(types)}))));
  const shuffle=(items,random)=>items.map(item=>({item,rank:random()})).sort((a,b)=>a.rank-b.rank).map(x=>x.item);

  function create(random=Math.random){
    const remaining=shuffle(tasks,random),attempts=new Map(),history=new Map();
    const seenFamilies=new Map();
    let errors=0,lastTask=null,current=null,answered=false;
    function next(){
      if(current&&!answered)return current;
      if(!remaining.length)return null;
      // Una resposta errònia no tanca la tasca ni permet saltar el nivell.
      const level=Math.min(...remaining.map(item=>item.level));
      let candidates=remaining.filter(item=>item.level===level);
      if(candidates.length>1)candidates=candidates.filter(item=>item!==lastTask);
      const n=Math.min(...candidates.map(item=>attempts.get(item.id)||0));
      candidates=candidates.filter(item=>(attempts.get(item.id)||0)===n);
      if(lastTask&&candidates.some(item=>item.family!==lastTask.family))candidates=candidates.filter(item=>item.family!==lastTask.family);
      current=candidates.sort((a,b)=>(seenFamilies.get(a.family)||0)-(seenFamilies.get(b.family)||0))[0];
      answered=false;
      return current;
    }
    function answer(ok){
      if(!current||answered)return;
      answered=true;
      lastTask=current;
      attempts.set(current.id,(attempts.get(current.id)||0)+1);
      seenFamilies.set(current.family,(seenFamilies.get(current.family)||0)+1);
      if(ok)remaining.splice(remaining.indexOf(current),1);
      else errors++;
    }
    function exercise(generate,open,number){
      const task=next();
      if(!task)return null;
      const previous=history.get(task.id);
      const alternate=task.types.filter(type=>type!==previous?.type);
      const types=alternate.length?alternate:task.types;
      const type=types[Math.floor(random()*types.length)];
      let question=generate(type);
      for(let i=0;previous?.question===question.question&&i<12;i++)question=generate(type);
      history.set(task.id,{type,question:question.question});
      question={...question,taskDifficulty:task.level,coverageTask:task.id,coverageFamily:task.family};
      if(open&&question.allowOpen===false)question=asOpen(question,number);
      return question;
    }
    return Object.freeze({exercise,answer,summary:()=>({
      total:tasks.length,solved:tasks.length-remaining.length,errors,finished:remaining.length===0
    })});
  }
  function asOpen(ex,number){
    let prompt,check,question=ex.question;
    const normalize=value=>value.trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!]$/,'').trim();
    if(ex.type===1){
      prompt='Escriu-ho amb l’expressió «… de cada 100».';
      check=value=>normalize(value)===normalize(ex.correct);
    }else if(ex.type===2){
      prompt='Escriu la fracció simplificada i el decimal, separats per un punt i coma.';
      const [,fraction,decimal]=ex.correct.split(' = ').map(s=>s.trim());
      check=value=>{
        const parts=value.split(';').map(s=>s.trim());
        if(parts.length!==2||parts[0].replace(/\s+/g,'')!==fraction)return false;
        const actual=number(parts[1]),expected=number(decimal);
        return !!actual&&!!expected&&!parts[1].includes('%')&&!parts[1].includes('/')&&actual[0]*expected[1]===expected[0]*actual[1];
      };
    }else if(ex.type===14){
      question=question.replace('Torna al valor inicial?','El resultat queda per sota, igual o per sobre del valor inicial?');
      prompt='Escriu «per sota», «igual» o «per sobre».';
      check=value=>/^(per sota( del valor inicial)?|queda per sota del valor inicial)$/.test(normalize(value));
    }else if(ex.type===15){
      prompt='Escriu «A» o «B».';
      check=value=>normalize(value)===normalize(ex.correct)||normalize(value)===ex.correct.slice(-1).toLowerCase();
    }else throw new Error('Falta el format de resposta oberta d’aquest exercici.');
    return {...ex,question,allowOpen:true,openHint:prompt,coverageOpenCheck:check};
  }
  root.MIPercentCoverage2ESO=Object.freeze({tasks,create});
})(window);
