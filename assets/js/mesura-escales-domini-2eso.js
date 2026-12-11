/* Escales i mesures indirectes de 2n: nuclis de l’auditoria interna, sense afegir N3. */
(function(root){
  'use strict';
  const key='mi.2eso.mesura.escales.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/([a-z])\^?2/g,'$1²');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'escales',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).match(/^(\d+(?:[,.]\d+)?)\s*([a-z²]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u;
    };
    return ex(t,q,show(v),[v+1,v+2,v*10,v/10,v+3].map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  function enlarge(m){
    const k=r(2,5),v=r(6,12);
    if(m===1)return choice(5,'Una figura s’amplia a escala '+k+':1. Com es calcula cada longitud nova, si la inicial és '+v+' cm?',
      ['Multiplica per '+k,'Divideix per '+k,'Suma '+k,'Multiplica per '+k*k],0,
      'Una escala d’ampliació multiplica cada dimensió lineal pel primer terme.','La longitud nova és '+k*v+' cm.',{oracle:'label',i:0},'escala');
    return num(5,'Un segment de '+v+' cm s’amplia a escala '+k+':1. '+(m===0?'Quina longitud té el segment ampliat?':'Quants centímetres augmenta respecte de l’original?'),
      m===0?k*v:(k-1)*v,'cm','Multiplica la longitud inicial pel factor d’ampliació.','El segment nou mesura '+k*v+' cm.',
      {oracle:'enlarge',k,v,m},'escala');
  }
  function given(m){
    const a=r(2,5),b=r(4,7),k=r(2,6);
    const q=m===0?'x/'+a+' = '+b*k+'/'+b:m===1?a+'/x = '+a*k+'/'+(b*k):a+'/'+b+' = '+a*k+'/x';
    return num(11,'Resol la proporció ja plantejada: '+q+'.',[a*k,b,b*k][m],'','Identifica el factor que relaciona les parelles de termes equivalents.',
      'El factor entre les dues columnes és '+k+'.',{oracle:'given',a,b,k,m},'semblanca');
  }
  function linearFactor(m){
    const a=r(2,9),b=r(3,8),k=r(2,5);
    if(m===2)return choice(12,'Dos segments homòlegs mesuren '+a+' cm i '+a*k+' cm. Quina és la raó gran/petit?',
      [String(k),dec(1/k),String(a*k-a),String(a+k)],0,'Divideix la longitud gran per la petita.',
      a*k+' ÷ '+a+' = '+k+'.',{oracle:'label',i:0},'semblanca');
    return num(12,'Dues figures semblants tenen un costat homòleg de '+a+' cm i '+a*k+' cm. '+(m===0?'Quin és el factor de la petita a la gran?':'Un altre costat de la figura petita mesura '+b+' cm. Quant mesuraria a la gran si el factor d’ampliació és '+k+'?'),
      m===0?k:b*k,m===0?'':'cm','Les longituds homòlogues comparteixen el mateix factor.',
      m===0?'Factor: '+a*k+' ÷ '+a+' = '+k+'.':'El costat nou és '+b+' × '+k+'.',{oracle:'factor',a,b,k,m},'semblanca');
  }
  function homologues(m){
    const q=['En triangles semblants, AB correspon a DE i BC correspon a EF. Quina igualtat compara correctament els costats homòlegs?',
      'Un costat del petit mesura 4 cm i l’homòleg del gran en mesura 12. Quin quocient dona el factor petit → gran?',
      'En dos dibuixos semblants, la base correspon a la base i l’altura a l’altura. Quin criteri permet comprovar la semblança entre les dimensions donades?'][m];
    const opts=[['AB/DE = BC/EF','AB/EF = BC/DE','AB/BC = EF/DE','AB/DE = EF/BC'],
      ['4 ÷ 12','12 ÷ 4','12 − 4','4 + 12'],
      ['Restar totes les mesures','Comparar la base del petit amb l’altura del gran','Comparar el factor de les bases amb el de les altures','Ordenar els quatre costats sense identificar-los']][m];
    return choice(13,q,opts,m,'Posa en correspondència costats homòlegs i conserva sempre el mateix sentit de la raó.',
      opts[m]+'.',{oracle:'label',i:m},'semblanca');
  }
  function diagnose(m){
    const opts=['Cal multiplicar la longitud del mapa pel denominador de l’escala','El factor d’àrea és el quadrat del factor lineal','Abans de formar la raó, les dues longituds han d’estar en la mateixa unitat','L’escala no afecta cap resultat'];
    const q=['Algú divideix la longitud en un mapa a escala 1:500 pel denominador 500 per trobar la longitud real. Quin és l’error?',
      'Un alumne diu que una ampliació de factor lineal 3 multiplica l’àrea també per 3. Què cal corregir?',
      'Algú calcula l’escala comparant directament 3 cm del plànol amb 12 m reals, sense cap conversió. Què cal fer?'][m];
    return choice(14,q,opts,m,'Distingeix la direcció del factor, el nombre de dimensions i les unitats.',
      opts[m]+'.',{oracle:'label',i:m},'errors');
  }
  function actual(m){
    const k=m===0?r(2,9)*100:r(2,8)*10000,a=r(2,7),b=r(2,5),n=m===2?a+b:a,u=m===0?'m':'km',d=m===0?100:100000;
    const q='L’escala és 1:'+k+'. '+(m===2?'Una ruta del mapa té dos trams consecutius de '+a+' cm i '+b+' cm.':'La distància dibuixada és de '+a+' cm.')+' Quina distància real hi correspon, en '+u+'?';
    return num([1,2,17][m],q,n*k/d,u,'Passa primer a centímetres reals i després a les unitats demanades.',
      'Al mapa hi ha '+n+' cm. La distància real és '+n*k+' cm.',{oracle:'actual',n,k,d},'real');
  }
  function drawing(m){
    const k=r(2,8)*100,a=r(3,9),b=r(1,5),s=[a,a+b,a][m];
    const q=m===0?'Una paret de '+a*k/100+' m es representa en un plànol 1:'+k+'. Quant mesura al plànol, en cm?':
      m===1?'Un recorregut real té trams consecutius de '+a*k/100+' m i '+b*k/100+' m. Quants cm ocupa en total en un plànol 1:'+k+'?':
      'Dues distàncies reals, de '+(2*a*k/100)+' m i '+a*k/100+' m, es representen en un plànol 1:'+k+'. Quants centímetres més fa la primera que la segona al plànol?';
    return num(3,q,s,'cm','Converteix la longitud real a centímetres i divideix pel denominador de l’escala.',
      (m===2?'La diferència és de ':'En total són ')+s*k+' cm reals. Dividim per '+k+'.',{oracle:'drawing',real:s*k,k},'dibuix');
  }
  function recover(m){
    const a=r(3,9),b=r(1,7)*100,k=m===1?b*100:b,n=a*k+(m===2?1:0);
    const real=m===0?dec(n/100)+' m':m===1?dec(n/100000)+' km':n+' cm';
    const q=m===2?'Vols que '+real+' reals ocupin com a màxim '+a+' cm al dibuix. Quin és el mínim denominador enter n de l’escala 1:n?':
      'Al plànol hi ha '+a+' cm i en realitat '+real+'. Quin és el denominador n de l’escala 1:n?';
    return num(m===2?15:4,q,m===2?Math.ceil(n/a):k,'','Unifica les unitats i divideix la longitud real per la del plànol.',
      m===2?'Cal que n sigui almenys '+n+'/'+a+'. Pren el primer enter que compleix la cota.':'En la mateixa unitat: '+n+' ÷ '+a+' = '+k+'.',{oracle:'recover',n,a,m},'trobar');
  }
  function area(m){
    const a=r(2,6),b=r(3,7),k=r(2,5)*100;
    const q=m===0?'Un rectangle fa '+a+' cm per '+b+' cm en un plànol 1:'+k+'. Quina àrea té en realitat, en m²?':
      m===1?'Un rectangle real fa '+a*k/100+' m per '+b*k/100+' m. Quina àrea fa en cm² en un plànol 1:'+k+'?':
      'El plànol 1:'+k+' mostra una zona d’àrea '+a*b+' cm². Quina àrea real representa, en m²?';
    return num(m===1?7:6,q,m===1?a*b:a*b*(k/100)**2,m===1?'cm²':'m²','El factor de conversió d’àrees és el quadrat del factor lineal.',
      'Les dimensions del dibuix són '+a+' i '+b+' cm; les reals, '+a*k/100+' i '+b*k/100+' m.',
      {oracle:'area',a,b,k,m},'arees');
  }
  function perimeter(m){
    const a=r(2,6),b=r(3, m===2?Math.min(7,2*a-1):7),k=r(2,7)*100,s=m===0?2*(a+b):m===1?4*a:2*a+b;
    const shape=m===0?'un rectangle amb costats de '+a+' cm i '+b+' cm':m===1?'un quadrat de costat '+a+' cm':
      'un triangle isòsceles amb costats '+a+' cm, '+a+' cm i '+b+' cm';
    return num(16,'Un plànol 1:'+k+' mostra '+shape+'. Quin és el seu perímetre real, en m?',s*k/100,'m',
      'El perímetre és una longitud. Suma els costats i aplica el factor lineal.',
      'El contorn dibuixat fa '+s+' cm; multiplicat pel factor i passat a metres dona el perímetre real.',
      {oracle:'perimeter',a,b,k,m},'real');
  }
  function shadow(m){
    const a=r(2,4),s=r(2,5),k=r(3,6),obj=m===1?'l’edifici':'l’arbre';
    const q='A la mateixa hora, un pal de '+a+' m fa '+s+' m d’ombra. '+
      (m===2?'L’arbre fa '+a*k+' m d’alçada. Quants metres fa la seva ombra?':'L’ombra de '+obj+' fa '+s*k+' m. Quants metres fa '+obj+' d’alçada?');
    return num([8,9,18][m],q,m===2?s*k:a*k,'m','Amb sol al mateix angle, la raó alçada/ombra és constant.',
      'El factor entre els dos triangles és '+k+'.',{oracle:'shadow',a,s,k,m},'tales');
  }
  function similar(m){
    const a=r(3,6),b=r(5,9),k=r(2,4);
    const q=m===0?'Un triangle té costats de '+a+' i '+b+' cm. Un triangle semblant té un costat de '+a*k+' cm homòleg al de '+a+' cm. Quant mesura l’homòleg del de '+b+' cm?':
      m===1?'Un triangle gran té costats de '+a*k+' i '+b*k+' cm. En el petit, el costat corresponent al de '+a*k+' cm fa '+a+' cm. Quant mesura l’altre costat homòleg?':
      'Dos rectangles semblants tenen bases de '+a+' i '+a*k+' cm, respectivament. El petit té altura '+b+' cm. Quina altura té el gran?';
    return num(10,q,m===1?b:b*k,'cm','Identifica primer quines dimensions corresponen entre si; després aplica el factor en el sentit correcte.',
      'El factor de petit a gran és '+k+'.',{oracle:'similar',b,k,m},'semblanca');
  }
  const tasks=[
    task('ampliacio-lineal',1,[['longitud-ampliada',()=>enlarge(0)],['triar-operacio-dampliacio',()=>enlarge(1)],['augment-de-longitud',()=>enlarge(2)]]),
    task('proporcio-ja-plantejada',1,[['resoldre-numerador-amb-factor-conegut',()=>given(0)],['resoldre-denominador-al-primer-membre',()=>given(1)],['resoldre-denominador-al-segon-membre',()=>given(2)]]),
    task('factor-lineal',1,[['calcular-factor-gran-petit',()=>linearFactor(0)],['aplicar-factor-a-un-costat-homoleg',()=>linearFactor(1)],['triar-quocient-del-factor',()=>linearFactor(2)]]),
    task('parelles-homologues',1,[['triar-raons-de-costats-que-corresponen',()=>homologues(0)],['situar-els-termes-segons-el-sentit',()=>homologues(1)],['reconeixer-factor-comu-en-dimensions',()=>homologues(2)]]),
    task('diagnosi-escala',1,[['trobar-error-en-el-sentit-del-factor',()=>diagnose(0)],['trobar-error-dimensio-quadratica',()=>diagnose(1)],['trobar-error-unitats-no-unificades',()=>diagnose(2)]]),
    task('dibuix-a-real',2,[['passar-de-planol-a-metres',()=>actual(0)],['passar-de-mapa-a-quilometres',()=>actual(1)],['sumar-trams-abans-de-convertir',()=>actual(2)]]),
    task('real-a-dibuix',2,[['reduir-dimensio-del-planol',()=>drawing(0)],['reduir-recorregut-de-dos-trams',()=>drawing(1)],['reduir-una-distancia-real',()=>drawing(2)]]),
    task('reconstruccio-escala',2,[['trobar-escala-de-cm-a-metres',()=>recover(0)],['trobar-escala-de-cm-a-quilometres',()=>recover(1)],['establir-una-escala-a-partir-del-segment-desitjat',()=>recover(2)]]),
    task('superficie-a-escala',2,[['calcular-superficie-real-de-dues-dimensions',()=>area(0)],['calcular-superficie-del-dibuix',()=>area(1)],['passar-area-dibuixada-directament-a-real',()=>area(2)]]),
    task('perimetre-a-escala',2,[['contorn-rectangular',()=>perimeter(0)],['contorn-quadrat',()=>perimeter(1)],['contorn-triangular',()=>perimeter(2)]]),
    task('mesures-indirectes-per-ombres',2,[['calcular-altura-darbre',()=>shadow(0)],['calcular-altura-dedifici',()=>shadow(1)],['recuperar-una-ombra-des-de-laltura',()=>shadow(2)]]),
    task('costats-de-figures-semblants',2,[['trobar-costat-del-triangle-gran',()=>similar(0)],['trobar-costat-del-triangle-petit',()=>similar(1)],['trobar-altura-del-rectangle-gran',()=>similar(2)]])
  ];
  root.MIMesuraMasteryEscales2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
