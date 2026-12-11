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
  const target=3;
  const storageKey='mi.2eso.percentatges.domini.v1';

  // Canvis successius: la resposta no és sempre «per sota», a diferència
  // del tipus 14 original. Només s'usa aquesta variant a la pràctica.
  const comparisons=[[10,10],[20,20],[25,25],[20,30],[25,40],[50,120],[20,25],[50,100]];
  function comparison([down,up]){
    const final=(100-down)*(100+up)/100;
    const correct=final<100?'Per sota':final>100?'Per sobre':'Igual';
    const fmt=n=>String(n).replace('.',',');
    return {
      topicId:'percentatges',type:14,course:'2n',
      question:`Una quantitat baixa un <b>${down}%</b> i després puja un <b>${up}%</b> sobre el valor rebaixat. Com queda respecte del valor inicial?`,
      correct,options:['Per sota','Igual','Per sobre'],
      guide:['Pots començar amb un valor de 100.','Calcula la pujada sobre el valor que queda, no sobre l’inicial.'],
      solution:[`De 100 passem a ${100-down} després de la baixada.`,`Després de la pujada queda ${fmt(final)}.`,`Comparat amb 100: ${correct.toLowerCase()}.`],
      allowOpen:false
    };
  }
  function signature(ex){
    // Intercanviar l'ordre de dos descomptes no crea una evidència nova.
    if(ex.type===13)return '13:'+ex.question.match(/\d+/g).map(Number).sort((a,b)=>a-b).join(',');
    return ex.question.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  }
  function read(storage){
    try{return JSON.parse(storage?.getItem(storageKey)||'null');}
    catch{return null;}
  }
  function create(random=Math.random,storage){
    const saved=read(storage);
    const credits=new Map(tasks.map(task=>[task.id,new Set(
      (Array.isArray(saved?.credits?.[task.id])?saved.credits[task.id]:[])
        .filter(key=>typeof key==='string'&&key.length&&key.length<=500).slice(0,target)
    )]));
    const attempts=new Map(tasks.map(task=>[task.id,Number.isSafeInteger(saved?.attempts?.[task.id])&&saved.attempts[task.id]>=0?saved.attempts[task.id]:credits.get(task.id).size]));
    const history=new Map(tasks.map(task=>[task.id,typeof saved?.history?.[task.id]?.key==='string'?saved.history[task.id]:null]));
    const count=task=>credits.get(task.id).size;
    const pick=items=>items[Math.floor(random()*items.length)];
    let lastTask=tasks.find(task=>task.id===saved?.lastTask);
    let errors=Number.isSafeInteger(saved?.errors)&&saved.errors>=0?saved.errors:0;
    let current=null,currentEx=null,currentKey=null;
    function save(){
      try{
        storage?.setItem(storageKey,JSON.stringify({
          credits:Object.fromEntries(tasks.map(task=>[task.id,[...credits.get(task.id)]])),
          attempts:Object.fromEntries(attempts),history:Object.fromEntries(history),
          lastTask:lastTask.id,errors
        }));
      }catch{ /* La pràctica continua encara que no es pugui desar. */ }
    }
    function next(){
      const remaining=tasks.filter(task=>count(task)<target);
      if(!remaining.length)return null;
      const level=Math.min(...remaining.map(task=>task.level));
      let candidates=remaining.filter(task=>task.level===level);
      if(candidates.length>1)candidates=candidates.filter(task=>task!==lastTask);
      const least=Math.min(...candidates.map(task=>attempts.get(task.id)));
      candidates=candidates.filter(task=>attempts.get(task.id)===least);
      const otherFamily=candidates.filter(task=>task.family!==lastTask?.family);
      return pick(otherFamily.length?otherFamily:candidates);
    }
    function answer(ok){
      if(!current||!currentEx)return;
      const id=current.id;
      if(ok)credits.get(id).add(currentKey);
      else errors++;
      lastTask=current;
      attempts.set(id,attempts.get(id)+1);
      history.set(id,{key:currentKey,type:currentEx.type});
      current=null;currentEx=null;currentKey=null;
      save();
    }
    function exercise(generate,open,number){
      if(currentEx)return open&&currentEx.allowOpen===false?asOpen(currentEx,number):currentEx;
      const task=next();
      if(!task)return null;
      const earned=credits.get(task.id),previous=history.get(task.id);
      const alternate=task.types.filter(type=>type!==previous?.type);
      const types=alternate.length?alternate:task.types;
      let ex,key;
      if(task.types.includes(14)){
        const pool=comparisons.map(comparison);
        const usedOutcomes=new Set(pool.filter(item=>earned.has(signature(item))).map(item=>item.correct));
        const unseen=pool.filter(item=>!usedOutcomes.has(item.correct));
        let variants=unseen.filter(item=>signature(item)!==previous?.key);
        if(!variants.length)variants=unseen;
        ex=pick(variants);
        key=signature(ex);
      }else{
        // La coincidència accidental mai no dona un altre encert.
        // Totes les tasques tenen com a mínim tres variants disponibles.
        for(let i=0;i<120;i++){
          ex=generate(pick(i<20?types:task.types));
          key=signature(ex);
          if(!earned.has(key)&&(key!==previous?.key||i>=60))break;
          ex=null;
        }
        if(!ex)throw new Error('No s’ha pogut generar una variant nova de '+task.id);
      }
      current=task;currentKey=key;
      currentEx={...ex,taskDifficulty:task.level,coverageTask:task.id,coverageFamily:task.family};
      return open&&ex.allowOpen===false?asOpen(currentEx,number):currentEx;
    }
    const summary=()=>{
      const mastered=tasks.filter(task=>count(task)===target).length;
      return {total:tasks.length*target,solved:tasks.reduce((sum,task)=>sum+count(task),0),
        tasks:tasks.length,mastered,errors,finished:mastered===tasks.length};
    };
    return Object.freeze({exercise,answer,summary});
  }
  function localStorageOrNull(){
    try{return root.localStorage;}catch{return null;}
  }
  function resume(){return create(Math.random,localStorageOrNull());}
  function restart(){
    try{localStorageOrNull()?.removeItem(storageKey);}catch{}
    return create(Math.random,localStorageOrNull());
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
      prompt='Escriu «per sota», «igual» o «per sobre».';
      check=value=>normalize(value).replace(/^(queda |és )/,'').replace(/ (del|al) valor inicial$/,'')===normalize(ex.correct);
    }else if(ex.type===15){
      prompt='Escriu «A» o «B».';
      check=value=>normalize(value)===normalize(ex.correct)||normalize(value)===ex.correct.slice(-1).toLowerCase();
    }else throw new Error('Falta el format de resposta oberta d’aquest exercici.');
    return {...ex,question,allowOpen:true,openHint:prompt,coverageOpenCheck:check};
  }
  root.MIPercentCoverage2ESO=Object.freeze({tasks,create,resume,restart});
})(window);
