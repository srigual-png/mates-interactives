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
  const pick=(list,random)=>list[Math.floor(random()*list.length)];
  function create(topic,make,patterns=[],random=Math.random){
    const groups=topic==='problemes'?contextGroups(patterns):families[topic];
    if(!groups)return null;
    const tasks=groups.flatMap(([family,level,types])=>
      (splits[topic+'/'+family]||(topic==='problemes'?contextSplits[family]:null)||[types])
        .map((sources,i)=>({id:topic+'/'+family+'/'+(i+1),family,level,sources})));
    const remaining=tasks.map(task=>({task,key:random()})).sort((a,b)=>a.key-b.key).map(x=>x.task);
    const attempts=new Map(),history=new Map(),seenFamilies=new Map();
    let errors=0,lastTask=null,current=null,answered=false,rendered=null;
    function next(){
      if(current&&!answered)return current;
      if(!remaining.length)return null;
      const level=Math.min(...remaining.map(t=>t.level));
      let candidates=remaining.filter(t=>t.level===level);
      if(candidates.length>1)candidates=candidates.filter(t=>t!==lastTask);
      const n=Math.min(...candidates.map(t=>attempts.get(t.id)||0));
      candidates=candidates.filter(t=>(attempts.get(t.id)||0)===n);
      if(lastTask&&candidates.some(t=>t.family!==lastTask.family))candidates=candidates.filter(t=>t.family!==lastTask.family);
      current=candidates.sort((a,b)=>(seenFamilies.get(a.family)||0)-(seenFamilies.get(b.family)||0))[0];
      answered=false;rendered=null;
      return current;
    }
    function exercise(){
      const task=next();
      if(!task)return null;
      if(rendered)return rendered;
      const prior=history.get(task.id),sources=task.sources;
      const alternate=sources.filter(src=>src!==prior?.source);
      const source=pick(alternate.length?alternate:sources,random);
      const q=()=>{
        if(topic==='problemes')return patterns.find(p=>p.type===source).make();
        if(!Array.isArray(source))return make(source);
        const [type,field,accepted]=source;
        for(let i=0;i<120;i++){const trial=make(type);if(accepted.includes(trial.reasoningData?.[field]))return trial;}
        throw Error('No s’ha pogut generar una variant de la tasca.');
      };
      let ex=q();
      for(let i=0;i<24&&prior?.question===ex.question;i++)ex=q();
      history.set(task.id,{source,question:ex.question});
      return rendered={...ex,coverageTask:task.id,coverageFamily:task.family,coverageLevel:task.level,coverageOptions:keepOptions.has(task.family)};
    }
    function answer(ok){
      if(!current||answered)return;
      answered=true;lastTask=current;
      attempts.set(current.id,(attempts.get(current.id)||0)+1);
      seenFamilies.set(current.family,(seenFamilies.get(current.family)||0)+1);
      if(ok)remaining.splice(remaining.indexOf(current),1);
      else errors++;
    }
    return Object.freeze({exercise,answer,inventory:()=>tasks.slice(),summary:()=>({
      total:tasks.length,solved:tasks.length-remaining.length,errors,finished:remaining.length===0
    })});
  }
  function contextGroups(patterns){
    const map=new Map();
    for(const {family,level,type} of patterns){
      if(!map.has(family))map.set(family,[family,level,[]]);
      map.get(family)[2].push(type);
    }
    return [...map.values()];
  }
  root.MIMesuraCoverage1ESO=Object.freeze({create,has:id=>id==='problemes'||Object.hasOwn(families,id)});
})(window);
