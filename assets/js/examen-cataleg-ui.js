(function(){
  'use strict';
  const catalog=window.MI_EXAM_CATALOG;
  const course=document.getElementById('examCourse'),sense=document.getElementById('examSense'),level=document.getElementById('examLevel'),search=document.getElementById('examSearch'),results=document.getElementById('examCatalogResults');
  const senseNames={numeric:'Sentit numèric',mesura:'Sentit de la mesura',espacial:'Sentit espacial',algebraic:'Sentit algebraic',estocastic:'Sentit estocàstic'};
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function linkFor(item,isPackage){const params=new URLSearchParams(isPackage?{examen:'paquet',paquet:item.code}:{examen:'tema',tema:item.id,nivell:item.level});if(item.course==='2eso'&&!isPackage){params.delete('tema');params.set('topic',item.id);}return item.page+'?'+params;}
  function render(){
    const q=search.value.trim().toLocaleLowerCase('ca'),c=course.value,s=sense.value,n=level.value;
    const individuals=catalog.individuals.filter(o=>(!c||o.course===c)&&(!s||o.sense===s)&&(!n||o.level===Number(n))&&(!q||(o.name+' '+o.id).toLocaleLowerCase('ca').includes(q)));
    const packages=catalog.packages.filter(p=>(!c||p.course===c)&&(!s||p.sense===s)&&(!n||p.level===Number(n))&&(!q||(p.code+' '+p.topics.map(t=>t.name).join(' ')).toLocaleLowerCase('ca').includes(q)));
    const cards=individuals.map(o=>'<article class="exam-offer"><span class="exam-offer__badge">Individual · N'+o.level+' · '+['','Bàsic','Intermedi','Avançat'][o.level]+'</span><h2>'+escape(o.name)+'</h2><p>'+(o.course==='1eso'?'1r ESO':'2n ESO')+' · '+escape(senseNames[o.sense])+'</p><a href="'+escape(linkFor(o,false))+'">Començar examen →</a></article>');
    cards.push(...packages.map(p=>'<article class="exam-offer"><span class="exam-offer__badge">Combinat · '+escape(p.code)+' · N'+p.level+' · '+['','Bàsic','Intermedi','Avançat'][p.level]+'</span><h2>'+p.topics.map(t=>escape(t.name)).join(' + ')+'</h2><p>'+(p.course==='1eso'?'1r ESO':'2n ESO')+' · '+escape(senseNames[p.sense])+' · '+p.declaredFamilies+' famílies</p><a href="'+escape(linkFor(p,true))+'">Començar examen →</a></article>'));
    const modes=(catalog.modes||[]).filter(o=>(!c||o.course===c)&&(!s||o.sense===s)&&(!n)&&(!q||(o.name+' '+senseNames[o.sense]).toLocaleLowerCase('ca').includes(q)));
    cards.push(...modes.map(m=>'<article class="exam-mode-offer"><span class="exam-offer__badge">Mode mixt · 20 preguntes</span><h2>'+escape(m.name)+'</h2><p>2n ESO · '+escape(senseNames[m.sense])+' · Tria els blocs abans de començar.</p><a href="'+escape(m.page+'?examen='+m.exam)+'">Configurar examen →</a></article>'));
    results.innerHTML=cards.length?cards.join(''):'<p class="exam-catalog__empty">No hi ha cap oferta que coincideixi amb aquests filtres.</p>';
    const available=[...new Set([...catalog.individuals,...catalog.packages,...(catalog.modes||[])].filter(o=>!c||o.course===c).map(o=>o.sense))];
    const prior=sense.value;sense.innerHTML='<option value="">Tots els sentits</option>'+available.map(id=>'<option value="'+id+'">'+escape(senseNames[id])+'</option>').join('');if(available.includes(prior))sense.value=prior;
  }
  course.addEventListener('change',()=>{sense.value='';render();});sense.addEventListener('change',render);level.addEventListener('change',render);search.addEventListener('input',render);
  const params=new URLSearchParams(location.search);if(['1eso','2eso'].includes(params.get('curs')))course.value=params.get('curs');
  const back=document.getElementById('backLink');if(course.value==='1eso')back.href='1eso/index.html';else if(course.value==='2eso')back.href='2eso/index.html';
  render();
})();
