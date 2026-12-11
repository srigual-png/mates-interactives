/* Unitats i conversions: nuclis didàctics agrupats del banc revisat internament. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.unitats.domini.v1';
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(x).replace('.',',');
  const round=x=>Number(x.toFixed(9));
  const norm=s=>String(s).trim();
  const unit=s=>s.trim().toLowerCase().replace(/\s+/g,'').replace(/\^?2/g,'²').replace(/\^?3/g,'³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function exercise(type,question,correct,wrong,guide,solution,check,facts,openHint,anchor){
    const opts=[...new Set(wrong.map(String))].filter(x=>!check(x));
    if(opts.length<3||!check(correct))throw Error('Cas no vàlid: '+question);
    return {topicId:'unitats',course:'2n',type,question,correct,options:mix([correct,...opts.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,
      familyAnchor:anchor};
  }
  function quantity(t,q,v,u,h,s,f,anchor){
    v=round(v);
    const show=x=>dec(round(x))+' '+u;
    const check=x=>{const m=norm(x).match(/^(\d+(?:[.,]\d+)?)\s*([^\d].*)$/);return !!m&&unit(m[2])===unit(u)&&Number(m[1].replace(',','.'))===v;};
    return exercise(t,q,show(v),[v*10,v/10,v+1,v+2].map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      'Escriu el valor i la unitat '+u+'.',anchor);
  }
  function choice(t,q,opts,i,h,s,f,anchor){
    const labels=['A','B','C','D'];
    return exercise(t,q+'<br>'+opts.map((o,j)=>'<b>'+labels[j]+'.</b> '+o).join('<br>')+'<br>Escriu o tria la lletra.',
      labels[i],labels,h,s,x=>norm(x).toUpperCase()===labels[i],f,'Indica només la lletra.',anchor);
  }
  function convert(t,n,from,to,factor,anchor,q=''){
    const v=round(n*factor);
    return quantity(t,q||'Converteix '+dec(n)+' '+from+' a '+to+'.',v,to,
      'Fixa’t en les unitats i aplica el factor en la direcció demanada.',
      dec(n)+' '+from+' × '+dec(factor)+' = '+dec(v)+' '+to+'.',{oracle:'convert',n,from,to,factor},anchor);
  }
  function linear(m){
    const n=r(12,52)/10;
    if(m===0)return convert(1,n,'m','cm',100,'magnituds');
    if(m===1)return convert(4,n*100,'mL','L',0.001,'magnituds');
    return convert(5,n,'kg','g',1000,'magnituds');
  }
  function square(m){
    const n=r(15,75)/10;
    if(m===0)return convert(2,n,'m²','cm²',10000,'superficie');
    if(m===1)return convert(2,n*100,'dm²','m²',0.01,'superficie');
    return convert(11,n,'m²','dm²',100,'superficie','La superfície útil d’una sala és de '+dec(n)+' m². Expressa-la en dm².');
  }
  function cube(m){
    const n=r(12,60)/10;
    if(m===0)return convert(3,n,'m³','dm³',1000,'volum');
    if(m===1)return convert(3,n,'m³','cm³',1000000,'volum');
    return convert(3,n*1000,'cm³','dm³',0.001,'volum');
  }
  function capacity(m,chain=false){
    const n=r(12,65)/10;
    if(chain){
      if(m===0)return convert(6,n,'m³','L',1000,'capacitat');
      if(m===1)return convert(18,n*1000,'mL','dm³',0.001,'capacitat');
      return convert(6,n,'L','cm³',1000,'capacitat');
    }
    if(m===0)return convert(12,n,'dm³','L',1,'capacitat');
    if(m===1)return convert(6,n*100,'cm³','mL',1,'capacitat');
    return convert(6,n*100,'mL','cm³',1,'capacitat');
  }
  function chooseUnit(m){
    const q=['Quina unitat és més adient per indicar la distància entre dues ciutats separades per unes desenes o centenars d’unitats?','Quina unitat és més adient per indicar una dosi petita de líquid, d’unes desenes d’unitats?','Quina unitat és més adient per expressar l’àrea del terra d’una aula, d’unes desenes d’unitats?'][m];
    const opts=[['mm','cm','km','mL'],['m³','mL','km','kg'],['dm³','cm','m²','km²']][m];
    const i=[2,1,2][m];
    return choice(7,q,opts,i,'Primer identifica la magnitud; després, una escala amb un nombre raonable.',
      'La unitat més adient és '+opts[i]+'.',{oracle:'label',i},'magnituds');
  }
  function factor(m){
    const p=[1,2,3][m],s=['m','m²','m³'][m],d=['dm','dm²','dm³'][m],v=10**p;
    return choice(8,'Per convertir una mesura de '+s+' a '+d+', per quin nombre multipliques?',
      ['10','100','1.000','10.000'],m,'Aplica el factor 10 una vegada per dimensió.',
      'Hi ha '+p+' dimensions: factor '+v+'.',{oracle:'factor',p},m===0?'magnituds':m===1?'superficie':'volum');
  }
  function diagnose(m){
    const q=['Un alumne afirma que 1,7 m² = 170 dm². Com valores la igualtat?',
      'Algú converteix 4 m² a cm² i obté 400 cm². Quin factor cal aplicar de debò?',
      'Algú afirma que 3 dm³ no es poden convertir en litres. Quina equivalència ho corregeix?'][m];
    const opts=[['És correcta: el factor d’àrea és 100','És incorrecta: el factor és 10','És incorrecta: són 17 dm²','És incorrecta: no es poden comparar'],
      ['1.000','10.000','100','10'],['3 dm³ = 300 L','3 dm³ = 0,3 L','3 dm³ = 3 L','No hi ha equivalència']][m];
    return choice(m===0?13:17,q,opts,m,'Comprova si s’ha aplicat un factor lineal, quadràtic, cúbic o una equivalència directa.',
      ['1 m² = 100 dm², per tant 1,7 m² = 170 dm².','La longitud canvia per un factor 100; l’àrea canvia per 100² = 10.000.','1 dm³ equival exactament a 1 L.'][m],
      {oracle:'label',i:m},m===2?'capacitat':'superficie');
  }
  function compare(m){
    const a=r(12,63)*10,b=a+(m===0?-3:m===1?5:0);
    return choice(9,'Compara '+dec(a/100)+' m i '+b+' cm. Quina relació és correcta?',
      ['La primera longitud és més gran','La segona longitud és més gran','Són iguals','No es poden comparar'],m,
      'Expressa les dues longituds en centímetres abans de comparar.',
      'La primera longitud és '+a+' cm i la segona és '+b+' cm.',{oracle:'compare',a,b},'magnituds');
  }
  function combined(m){
    const a=r(16,59)*10,b=r(6,27),v=m===2?round(a/10+b/100):m===0?a+b:a-b,u=m===2?'dm²':'cm';
    const q=m===0?'A una cinta de '+dec(a/100)+' m s’hi afegeixen '+b+' cm. Quina llargada total té en cm?':
      m===1?'D’una cinta de '+dec(a/100)+' m en tallem '+b+' cm. Quants cm en queden?':
      'S’ajunten una peça de '+dec(a/1000)+' m² i una d’àrea '+b+' cm². Quina superfície total fan en dm²?';
    return quantity(m===2?15:10,q,v,u,'Converteix totes les mesures a la mateixa unitat abans d’operar.',
      m===2?'La primera peça té '+dec(a/10)+' dm² i la segona, '+dec(b/100)+' dm².':
        'La cinta inicial té '+a+' cm; '+(m===0?'s’hi afegeixen ':'se’n resten ')+b+' cm.',
      {oracle:'combined',a,b,m},m===2?'superficie':'magnituds');
  }
  const tasks=[
    task('conversio-decimal-lineal',1,[['longitud-m-a-cm',()=>linear(0)],['capacitat-ml-a-l',()=>linear(1)],['massa-kg-a-g',()=>linear(2)]]),
    task('conversio-de-superficie',1,[['convertir-m2-a-cm2',()=>square(0)],['convertir-dm2-a-m2',()=>square(1)],['convertir-superficie-en-context',()=>square(2)]]),
    task('conversio-de-volum',1,[['convertir-m3-a-dm3',()=>cube(0)],['convertir-m3-a-cm3',()=>cube(1)],['convertir-cm3-a-dm3',()=>cube(2)]]),
    task('unitat-adient',1,[['distancia-entre-ciutats',()=>chooseUnit(0)],['dosificacio-petita-de-liquid',()=>chooseUnit(1)],['superficie-duna-aula',()=>chooseUnit(2)]]),
    task('factors-de-conversio-dimensionals',1,[['factor-de-longitud',()=>factor(0)],['factor-darea',()=>factor(1)],['factor-de-volum',()=>factor(2)]]),
    task('volum-capacitat-directe',1,[['equivalencia-dm3-l',()=>capacity(0)],['equivalencia-cm3-ml',()=>capacity(1)],['equivalencia-ml-cm3',()=>capacity(2)]]),
    task('verificacio-i-diagnosi-de-conversio',1,[['validar-conversio-de-superficie',()=>diagnose(0)],['diagnosticar-factor-lineal-usat-en-area',()=>diagnose(1)],['diagnosticar-negacio-volum-capacitat',()=>diagnose(2)]]),
    task('compara-amb-unitats-diferents',2,[['primer-valor-superior',()=>compare(0)],['segon-valor-superior',()=>compare(1)],['valors-equivalents',()=>compare(2)]]),
    task('opera-amb-unitats-diferents',2,[['afegir-longituds',()=>combined(0)],['restar-longituds',()=>combined(1)],['afegir-arees-amb-dues-escales',()=>combined(2)]]),
    task('volum-capacitat-encadenat',2,[['encadenar-m3-i-l',()=>capacity(0,true)],['encadenar-ml-i-dm3',()=>capacity(1,true)],['encadenar-l-i-cm3',()=>capacity(2,true)]])
  ];
  root.MIMesuraMasteryUnitats2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
