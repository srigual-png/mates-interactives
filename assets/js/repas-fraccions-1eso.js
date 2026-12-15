(()=>{
  'use strict';
  function mount(slot){
    const template=document.getElementById('mi-fractions-quick-template'),bank=window.MIFraccions;
    if(!slot||!template||!bank)return;
    const ask=template.content.firstElementChild.cloneNode(true);
    slot.replaceChildren(ask);
    const get=id=>ask.querySelector('#mi-rq-'+id);
  const skills=[
    ['F18','Identificar una fracció','representacio-visual',[[6,2],[8,3],[7,4],[5,2],[9,4]]],
    ['F20','Trobar fraccions equivalents','equivalents-restriccions',[[2,5,3],[3,7,2],[3,4,3],[2,7,4],[1,6,5]]],
    ['F01','Simplificar una fracció','simplificar',[[3,5,4],[4,7,3],[2,7,5],[5,8,2],[4,9,3]]],
    ['F05','Comparar fraccions','comparar',[[3,5,2,3],[3,4,4,7],[2,5,3,7],[4,7,3,8],[4,9,2,5]]],
    ['F09','Calcular una fracció d’una quantitat','quantitat',[[5,4,3],[6,3,4],[8,3,3],[4,5,3],[7,3,3]]],
  ];
  let questions=[], lastVariants=[], current=0, marked=false, results=[];
  const randint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  function generate([id,name,anchor,variants],ix){
    const choices=variants.filter((_,i)=>i!==lastVariants[ix]);
    const v=choices[randint(0,choices.length-1)];lastVariants[ix]=variants.indexOf(v);
    const fixed=id==='F18'?[2,5,2,5,...v]:id==='F20'||id==='F01'?[v[0],v[1],1,3,v[2]]:
      id==='F05'?v:[2,v[0],1,v[1],v[1]-1,1,v[2]];
    let i=0;
    const q=bank.generate(id,(a,b)=>{const n=fixed[i++];return Number.isInteger(n)&&n>=a&&n<=b?n:randint(a,b)});
    return {...q,name,anchor,choices:id==='F05'?['<','=','>']:q.options};
  }
  function focus(el){el.focus({preventScroll:true});const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-65)ask.scrollIntoView({block:'start'});}
  function render(){
    const q=questions[current];
    marked=false;get('question').innerHTML=q.question;
    get('feedback').replaceChildren();get('next').hidden=true;
    get('options').replaceChildren(...q.choices.map(value=>{
      const b=document.createElement('button');b.type='button';b.textContent=value;b.dataset.value=value;
      if(q.variantId==='F05')b.setAttribute('aria-label',{'<':'Menor que','=':'Igual que','>':'Més gran que'}[value]);
      b.addEventListener('click',()=>answer(value));return b;
    }));
    focus(get('question'));
  }
  function answer(value){
    if(marked)return;marked=true;const q=questions[current];
    const ok=bank.matches(q.fractionsAnswer,value);
    results.push(ok);get('progress').value=results.length;
    for(const b of get('options').children){
      b.disabled=true;
      const right=b.dataset.value===q.correct;
      if(right)b.classList.add('is-right');
      if(!ok&&b.dataset.value===value)b.classList.add('is-wrong');
    }
    const label=document.createElement('strong');label.textContent=ok?'Correcte!':'No ben bé. La resposta és '+q.correct+'.';
    const steps=document.createElement('ul');
    for(const text of q.solution){const li=document.createElement('li');li.textContent=text;steps.append(li);}
    get('feedback').replaceChildren(label,steps);
    const next=get('next');next.textContent=current===questions.length-1?'Veure el resum →':'Següent →';next.hidden=false;focus(next);
  }
  function track(action){
    // Només es compten inicis i finals, mai les respostes ni la puntuació.
    window.MIAnalytics?.track('mi/repas-rapid/'+action+'/1eso/fraccions');
  }
  function start(){
    questions=skills.map(generate);results=[];current=0;
    get('start').hidden=true;get('done').hidden=true;get('progress').value=0;
    get('panel').hidden=false;render();track('started');
  }
  function finish(){
    get('panel').hidden=true;get('done').hidden=false;get('review').replaceChildren();
    const score=results.filter(Boolean).length;
    get('result').textContent=score+' de '+questions.length+' respostes correctes';
    get('tail').textContent=score===questions.length?'Ho tens! Has encertat les cinc preguntes.':'Si vols repassar els errors, ves directament a:';
    questions.forEach((q,i)=>{
      if(results[i])return;
      const li=document.createElement('li'), a=document.createElement('a');
      a.href='teoria/numeric/fraccions-1r-eso.html#'+q.anchor;a.textContent=q.name;
      li.append(a);get('review').append(li);
    });focus(get('result'));track('completed');
  }
  get('next').addEventListener('click',()=>{if(!marked)return;if(++current===questions.length)finish();else render();});
  get('start').addEventListener('click',start);get('again').addEventListener('click',start);
  }
  window.MIQuickFractions=Object.freeze({mount});
})();
