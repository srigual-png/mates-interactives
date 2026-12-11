/* Inventari de pràctica; conserva les famílies i els nivells validats. */
(function(root){
  'use strict';
  const families={
    metric: [
      ["escala-decimal-longitud-capacitat",1,[1,3]],
      ["equivalencies-massa-factor-1000",1,[2]],
      ["mesura-mixta",2,[1002]],
      ["talls-combinats",3,[1001]]
    ],
    conversions: [
      ["conversio-superficies",2,[1,4]],
      ["mesura-mixta",2,[2]],
      ["comparar-equivalencies",1,[3]],
      ["carrega-amb-dos-limits",3,[1001]],
      ["ordenar-mesures",2,[1003]],
      ["operar-arees-mixtes",2,[1004]],
      ["diagnosticar-error-superficie",2,[1005]]
    ],
    temps: [
      ["equivalencies-temporals",1,[1,5]],
      ["hora-final",2,[2]],
      ["durada-entre-hores",2,[3]],
      ["descompondre-durades",2,[4]],
      ["reconstruir-hora-inicial",2,[1002]],
      ["operar-durades-i-pausas",2,[1003]],
      ["detectar-error-base-sexagesimal",2,[1004]],
      ["seleccionar-unitat-temporal",1,[1005]],
      ["comparar-durades",2,[1006]],
      ["transbordament-invers",3,[1001]]
    ],
    perimetres: [
      ["perimetre-directe",1,[1,2,3,6,7]],
      ["circumferencia-directa",2,[4]],
      ["figura-l-cantonada",2,[5]],
      ["reconstruir-costat-des-del-perimetre",2,[1002]],
      ["circumferencia-inversa",2,[1003]],
      ["contorn-entallat",2,[1004]],
      ["perimetre-unitats-mixtes",2,[1005]],
      ["comparar-perimetres",2,[1006]],
      ["diagnosticar-error-perimetre",2,[1007]],
      ["perimetre-amb-obertura",2,[1008]],
      ["cost-material-per-contorn",2,[1009]],
      ["voltes-circumferencia",2,[1010]],
      ["optimitzar-area-amb-tanca",3,[1001]]
    ],
    arees: [
      ["producte-base-alcada",1,[1,2,7]],
      ["meitat-producte-dimensions",1,[3,4]],
      ["comptar-quadrats-unitat",1,[1003]],
      ["area-trapezi",2,[5]],
      ["compondre-arees-figures",2,[6,1002]],
      ["costat-quadrat-des-de-larea",2,[1004]],
      ["reconstruir-dimensio-rectangle-area",2,[1005]],
      ["reconstruir-dimensio-meitat-producte",2,[1006]],
      ["reconstruir-dimensio-trapezi",2,[1007]],
      ["comparar-arees",2,[1008]],
      ["cobrir-superficie",2,[1009]],
      ["cost-per-superficie",2,[1010]],
      ["diagnosticar-error-area",2,[1011]],
      ["reconstruir-dimensio-figura-composta",2,[1012]],
      ["perimetre-minim-amb-area-fixada",3,[1001]]
    ],
    mesurament: [
      ["seleccionar-instrument",1,[1]],
      ["seleccionar-unitat-mesura",1,[2]],
      ["identificar-magnitud-plana",1,[8]],
      ["llegir-graduacions",1,[1002]],
      ["comparar-resolucio-instruments",1,[1003]],
      ["raio-circumferencia-diametre",1,[7]],
      ["escala-proporcional",2,[3,1004]],
      ["error-absolut",2,[4,1005]],
      ["error-relatiu-percentual",2,[5,1006]],
      ["suma-angles-interiors-poligon",2,[6]],
      ["arrodonir-mesura",2,[1007]],
      ["interval-incertesa-lectura",2,[1008]],
      ["comparar-mesures-amb-incertesa",2,[1009]],
      ["angle-gir-rellotge",2,[1010]],
      ["encaix-amb-tolerancies",3,[1001]]
    ],
    estimacio: [
      ["estimacio-per-referents",1,[1,2,3,4]],
      ["estimacio-amb-limit-superior",2,[1002,"estimacio-comparada"]],
      ["estimacio-amb-garantia",3,[1001]]
    ]
  };
  // Més d'una tasca dins d'una família només quan canvia el procediment.
  // Una font [tipus, camp, valors] tria un subtipus del mateix generador.
  const splits={
    'temps/equivalencies-temporals':[[1],[5]],
    'perimetres/perimetre-directe':[[1,6],[2],[3,7]],
    'perimetres/reconstruir-costat-des-del-perimetre':[[[1002,'kind',[0,3]]],[[1002,'kind',[1]]],[[1002,'kind',[2]]]],
    'arees/compondre-arees-figures':[[6],[1002]],
    'mesurament/escala-proporcional':[[3,[1004,'mode',[0,2]]],[[1004,'mode',[1]]],[[1004,'mode',[3]]],[[1004,'mode',[4]]]],
    'mesurament/error-absolut':[[4,[1005,'mode',[0]]],[[1005,'mode',[1]]],[[1005,'mode',[2]]]],
    'mesurament/encaix-amb-tolerancies':[[[1001,'mode',[0]]],[[1001,'mode',[1]]]]
  };
  // Problemes de context també reutilitza famílies dels altres temes.
  // Inclou tots els patrons actius i agrupa contextos que demanen el mateix.
  const contextSplits={
    'durada-entre-hores':[['T01'],['T04']],
    'cost-material-per-contorn':[['P02'],['I01']],
    'voltes-circumferencia':[['P04'],['I04']],
    'cobrir-superficie':[['A01'],['A02','I02']],
    'escala-proporcional':[['S01','S03'],['S02'],['S04']],
    'error-relatiu-percentual':[['M04'],['M05']]
  };
  const keepOptions=new Set([
    'comparar-equivalencies','estimacio-per-referents','seleccionar-instrument',
    'seleccionar-unitat-mesura','seleccionar-unitat-temporal','identificar-magnitud-plana',
    'comparar-resolucio-instruments','comparar-mesures-amb-incertesa'
  ]);
  const target=3;
  const pick=(list,random)=>list[Math.floor(random()*list.length)];
  const storageKey=topic=>'mi.1eso.mesura.domini.v1.'+topic;
  const variantKey=ex=>ex.question.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  function browserStorage(){try{return root.localStorage;}catch{return null;}}
  function clear(topic,storage=browserStorage()){
    try{storage?.removeItem(storageKey(topic));}catch{}
  }
  function create(topic,make,patterns=[],random=Math.random,storage=null){
    const groups=topic==='problemes'?contextGroups(patterns):families[topic];
    if(!groups)return null;
    const tasks=groups.flatMap(([family,level,types])=>
      (splits[topic+'/'+family]||(topic==='problemes'?contextSplits[family]:null)||[types])
        .map((sources,i)=>({id:topic+'/'+family+'/'+(i+1),family,level,sources})));
    const byType=new Map(patterns.map(p=>[p.type,p]));
    let saved;
    try{saved=JSON.parse(storage?.getItem(storageKey(topic))||'null');}catch{}
    const credits=new Map(tasks.map(t=>[t.id,new Set(
      (Array.isArray(saved?.credits?.[t.id])?saved.credits[t.id]:[])
        .filter(key=>typeof key==='string'&&key.length&&key.length<=2000).slice(0,target)
    )]));
    const count=t=>credits.get(t.id).size;
    const attempts=new Map(tasks.map(t=>{
      const n=saved?.attempts?.[t.id];
      return [t.id,Number.isSafeInteger(n)&&n>=count(t)?n:count(t)];
    }));
    const history=new Map(tasks.map(t=>{
      const h=saved?.history?.[t.id];
      return [t.id,typeof h?.key==='string'&&Number.isInteger(h.index)?h:null];
    }));
    let errors=Number.isSafeInteger(saved?.errors)&&saved.errors>=0?saved.errors:0;
    let lastTask=tasks.find(t=>t.id===saved?.lastTask);
    let current=null,rendered=null,draw=null;
    function save(){
      try{
        storage?.setItem(storageKey(topic),JSON.stringify({
          credits:Object.fromEntries(tasks.map(t=>[t.id,[...credits.get(t.id)]])),
          attempts:Object.fromEntries(attempts),history:Object.fromEntries(history),
          lastTask:lastTask.id,errors
        }));
      }catch{ /* La pràctica es pot continuar encara que el navegador no permeti desar. */ }
    }
    function next(){
      const remaining=tasks.filter(t=>count(t)<target);
      if(!remaining.length)return null;
      const level=Math.min(...remaining.map(t=>t.level));
      let candidates=remaining.filter(t=>t.level===level);
      if(candidates.length>1)candidates=candidates.filter(t=>t!==lastTask);
      const n=Math.min(...candidates.map(t=>attempts.get(t.id)));
      candidates=candidates.filter(t=>attempts.get(t.id)===n);
      const otherFamily=candidates.filter(t=>t.family!==lastTask?.family);
      return pick(otherFamily.length?otherFamily:candidates,random);
    }
    function generate(source){
      if(topic==='problemes')return byType.get(source).make();
      if(!Array.isArray(source))return make(source);
      const [type,field,accepted]=source;
      for(let i=0;i<120;i++){
        const ex=make(type);
        if(accepted.includes(ex.reasoningData?.[field]))return ex;
      }
      throw Error('No s’ha pogut generar el subtipus de la tasca.');
    }
    function exercise(){
      if(rendered)return rendered;
      const task=next();
      if(!task)return null;
      const prior=history.get(task.id),earned=credits.get(task.id);
      const indices=task.sources.map((_,i)=>i);
      const alternate=indices.filter(i=>i!==prior?.index);
      let candidate=null,fallback=null;
      for(let i=0;i<160;i++){
        const index=pick(i<20&&alternate.length?alternate:indices,random);
        const ex=generate(task.sources[index]),key=variantKey(ex);
        if(earned.has(key))continue;
        if(key===prior?.key){fallback??={ex,key,index};continue;}
        candidate={ex,key,index};
        break;
      }
      // Amb un banc petit, es pot repetir una variant fallada, però mai
      // una variant ja encertada ni comptar només l'ordre de les opcions.
      candidate??=fallback;
      if(!candidate)throw Error('No hi ha una variant nova de '+task.id);
      current=task;
      draw={key:candidate.key,index:candidate.index};
      return rendered={...candidate.ex,coverageTask:task.id,coverageFamily:task.family,coverageLevel:task.level,coverageOptions:keepOptions.has(task.family)};
    }
    function answer(ok){
      if(!current||!draw)return;
      lastTask=current;
      attempts.set(current.id,attempts.get(current.id)+1);
      history.set(current.id,draw);
      if(ok)credits.get(current.id).add(draw.key);
      else errors++;
      current=null;rendered=null;draw=null;
      save();
    }
    function summary(){
      const mastered=tasks.filter(t=>count(t)===target).length;
      return {total:tasks.length*target,solved:tasks.reduce((n,t)=>n+count(t),0),
        tasks:tasks.length,mastered,errors,finished:mastered===tasks.length};
    }
    return Object.freeze({exercise,answer,inventory:()=>tasks.slice(),summary});
  }
  function contextGroups(patterns){
    const map=new Map();
    for(const {family,level,type} of patterns){
      if(!map.has(family))map.set(family,[family,level,[]]);
      map.get(family)[2].push(type);
    }
    return [...map.values()];
  }
  root.MIMesuraCoverage1ESO=Object.freeze({create,variantKey,browserStorage,clear,has:id=>id==='problemes'||Object.hasOwn(families,id)});
})(window);
