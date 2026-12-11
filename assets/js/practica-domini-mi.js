/* Pràctica per domini: cada cas acredita un sol encert; la represa és per tema. */
(function(root){
  'use strict';
  function browserStorage(){try{return root.localStorage;}catch{return null;}}
  function clear(key,storage=browserStorage()){
    try{storage?.removeItem(key);}catch{}
  }
  function create(tasks,{key,random=Math.random,storage=browserStorage()}={}){
    let saved;
    try{saved=JSON.parse(storage?.getItem(key)||'null');}catch{}
    const ids=tasks.flatMap(t=>t.cases.map(c=>t.id+'/'+c.id));
    const valid=new Set(ids);
    if(valid.size!==ids.length||tasks.some(t=>!t.cases.length))throw Error('Inventari de pràctica invàlid');
    const credits=new Set((Array.isArray(saved?.credits)?saved.credits:[]).filter(id=>valid.has(id)));
    const attempts=new Map(ids.map(id=>[id,Number.isSafeInteger(saved?.attempts?.[id])&&saved.attempts[id]>=0?saved.attempts[id]:0]));
    let errors=Number.isSafeInteger(saved?.errors)&&saved.errors>=0?saved.errors:0;
    let lastTask=tasks.find(t=>t.id===saved?.lastTask);
    let lastId=valid.has(saved?.lastId)?saved.lastId:null;
    let active=null;
    const pick=list=>list[Math.floor(random()*list.length)];
    const pending=t=>t.cases.filter(c=>!credits.has(t.id+'/'+c.id));
    const fewest=(list,n)=>{
      const min=Math.min(...list.map(n));
      return list.filter(x=>n(x)===min);
    };
    function exercise(){
      if(active)return active.question;
      const remain=tasks.filter(t=>pending(t).length);
      if(!remain.length)return null;
      const level=Math.min(...remain.map(t=>t.level));
      let candidates=remain.filter(t=>t.level===level);
      if(candidates.length>1)candidates=candidates.filter(t=>t!==lastTask);
      candidates=fewest(candidates,t=>t.cases.reduce((n,c)=>n+attempts.get(t.id+'/'+c.id),0));
      const otherFamily=candidates.filter(t=>t.family!==lastTask?.family);
      const task=pick(otherFamily.length?otherFamily:candidates);
      let cases=pending(task);
      if(cases.length>1)cases=cases.filter(c=>task.id+'/'+c.id!==lastId);
      const slot=pick(fewest(cases,c=>attempts.get(task.id+'/'+c.id)));
      const id=task.id+'/'+slot.id;
      const question={...slot.make(),familyId:task.family,coverageTask:task.id,coverageCase:slot.id,coverageLevel:level,taskDifficulty:level};
      active={id,task,question};
      return question;
    }
    function answer(ok){
      if(!active)return;
      const {id,task}=active;
      if(ok)credits.add(id);
      else errors++;
      attempts.set(id,attempts.get(id)+1);
      lastTask=task;lastId=id;active=null;
      try{storage?.setItem(key,JSON.stringify({credits:[...credits],attempts:Object.fromEntries(attempts),lastTask:task.id,lastId:id,errors}));}catch{}
    }
    function summary(){return {total:ids.length,solved:credits.size,tasks:tasks.length,
      mastered:tasks.filter(t=>!pending(t).length).length,errors,finished:credits.size===ids.length};}
    return Object.freeze({exercise,answer,summary});
  }
  root.MIPracticeMastery=Object.freeze({create,clear});
})(window);
