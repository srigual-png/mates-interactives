(function(){
  'use strict';
  const catalog=window.MI_EXAM_CATALOG, byId=id=>document.getElementById(id);
  const course=byId('examCourse'),sense=byId('examSense'),level=byId('examLevel'),option=byId('examOption'),search=byId('examSearch'),results=byId('examCatalogResults');
  const courseNames={'1eso':'1r ESO','2eso':'2n ESO','3eso':'3r ESO','4eso':'4t ESO'};
  const senseNames={numeric:'Sentit numèric',mesura:'Sentit de la mesura',espacial:'Sentit espacial',algebraic:'Sentit algebraic',estocastic:'Sentit estocàstic'};
  const levelLabel=n=>n?'N'+n+' · '+['','Bàsic','Intermedi','Avançat'][n]:'Nivells mixtos';
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function linkFor(item,isPackage){
    const params=new URLSearchParams(isPackage?{examen:'paquet',paquet:item.code}:{examen:'tema',[item.course==='1eso'?'tema':'topic']:item.id,nivell:item.level});
    if(item.course==='4eso'){
      if(item.scope==='B')params.set('opcio','B');
      else if(course.value==='4eso'&&option.value)params.set('opcio',option.value);
    }
    return item.page+'?'+params;
  }
  function actions(url,name,label='Començar examen →'){
    return '<div class="exam-offer__actions"><a href="'+escape(url)+'">'+label+'</a><a href="'+escape(url+'&pdf=1')+'" aria-label="Generar PDF · '+escape(name)+'">Generar PDF</a></div>';
  }
  function render(){
    const q=search.value.trim().toLocaleLowerCase('ca'),c=course.value,s=sense.value,n=level.value,op=c==='4eso'?option.value:'';
    const inScope=o=>o.course!=='4eso'||op!=='A'||o.scope!=='B';
    const inFilters=o=>(!c||o.course===c)&&(!s||o.sense===s)&&(!n||o.level===Number(n))&&inScope(o);
    const contains=x=>!q||x.toLocaleLowerCase('ca').includes(q);
    const label=item=>escape(courseNames[item.course])+' · '+escape(senseNames[item.sense])+(item.scope==='B'?' · Matemàtiques B':'');
    const individuals=catalog.individuals.filter(o=>inFilters(o)&&contains(o.name+' '+o.id));
    const packages=catalog.packages.filter(p=>inFilters(p)&&contains((p.name||'')+' '+p.code+' '+p.topics.map(t=>t.name).join(' ')));
    const cards=individuals.map(o=>'<article class="exam-offer"><span class="exam-offer__badge">Individual · '+levelLabel(o.level)+'</span><h2>'+escape(o.name)+'</h2><p>'+label(o)+'</p>'+actions(linkFor(o,false),o.name)+'</article>');
    cards.push(...packages.map(p=>'<article class="exam-offer"><span class="exam-offer__badge">Combinat · '+escape(p.code)+' · '+levelLabel(p.level)+'</span><h2>'+(p.name?escape(p.name):p.topics.map(t=>escape(t.name)).join(' + '))+'</h2><p>'+label(p)+(p.declaredFamilies?' · '+p.declaredFamilies+' famílies':'')+'</p>'+(p.name?'<p>'+p.topics.map(t=>escape(t.name)).join(' · ')+'</p>':'')+actions(linkFor(p,true),p.name||p.code)+'</article>'));
    const modes=(catalog.modes||[]).filter(o=>(!c||o.course===c)&&(!s||o.sense===s)&&!n&&contains(o.name+' '+senseNames[o.sense]));
    cards.push(...modes.map(m=>'<article class="exam-mode-offer"><span class="exam-offer__badge">Mode mixt · 20 preguntes</span><h2>'+escape(m.name)+'</h2><p>'+label(m)+' · Tria els blocs abans de començar.</p>'+actions(m.page+'?examen='+m.exam,m.name,'Configurar examen →')+'</article>'));
    results.innerHTML=cards.length?cards.join(''):'<p class="exam-catalog__empty">No hi ha cap oferta que coincideixi amb aquests filtres.</p>';
    const available=[...new Set([...catalog.individuals,...catalog.packages,...(catalog.modes||[])].filter(o=>(!c||o.course===c)&&inScope(o)).map(o=>o.sense))];
    const prior=sense.value;sense.innerHTML='<option value="">Tots els sentits</option>'+available.map(id=>'<option value="'+id+'">'+escape(senseNames[id])+'</option>').join('');if(available.includes(prior))sense.value=prior;
    byId('examOptionField').hidden=c!=='4eso';
    byId('backLink').href=c?c+'/index.html'+(op?'?opcio='+op:''):'index.html';
  }
  course.addEventListener('change',()=>{sense.value='';render();});
  sense.addEventListener('change',render);level.addEventListener('change',render);option.addEventListener('change',render);search.addEventListener('input',render);
  const params=new URLSearchParams(location.search);
  if(Object.hasOwn(courseNames,params.get('curs')))course.value=params.get('curs');
  if(['A','B'].includes(params.get('opcio')))option.value=params.get('opcio');
  render();
})();
