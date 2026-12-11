/* Polígons de freqüències: vuit famílies validades, tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.poligons.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const text=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[−–]/g,'-').replace(/\s+/g,' ');
  const number=(answer,s)=>{const a=text(s);return /^\+?\d+(?:[.,]\d+)?$/.test(a)&&Number(a.replace(',','.'))===answer;};
  const LETTERS=['A','B','C','D'];
  const X=[1,2,3,4];
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const freqs=()=>shuffle([rand(2,3),rand(4,5),rand(6,7),rand(8,9)]);
  function item(question,result,distractors,guide,solution,{aliases=[],check,svg='',hint=''}={}){
    const correct=String(result), valid=new Set([correct,...aliases].map(text));
    check??=typeof result==='number'?v=>number(result,v):v=>valid.has(text(v).replace(/\.$/,''));
    const options=[...new Set(distractors.map(String))].filter(s=>!check(s));
    if(options.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'poligons',question,correct,options:shuffle([correct,...options.slice(0,3)]),guide,solution,svg,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(typeof result==='number'?'Escriu el nombre.':'Escriu la resposta.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,theoryAnchor,make])=>({id,make:()=>({...make(),theoryAnchor})}))});
  const label=(x,y,s,size=13)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="currentColor" text-anchor="middle" stroke="none">'+s+'</text>';
  const line=(x,y,u,v,thin=false)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="currentColor" '+(thin?'opacity=".22"':'')+'/>';
  function chart(xs,fs,{max=10,step=2,marked=-1}={}){
    const x0=48,x1=288,y0=133,y1=21;
    const px=x=>x0+(x1-x0)*(x-xs[0]+.5)/(xs.at(-1)-xs[0]+1);
    const py=f=>y0-f*(y0-y1)/max;
    const ticks=[];
    for(let n=0;n<=max;n+=step){const p=py(n);ticks.push(line(x0,p,306,p,true),label(x0-17,p+4,n,11));}
    const grid=xs.flatMap((x,i)=>[line(px(x),y1,px(x),y0,true),label(px(x),y0+17,x,12)]);
    const dots=xs.flatMap((x,i)=>fs[i]==null?[]:['<circle cx="'+px(x)+'" cy="'+py(fs[i])+'" r="'+(i===marked?6:4.3)+'" fill="'+(i===marked?'#a12767':'#5b47bd')+'" stroke="white" stroke-width="1"/>']);
    const segments=xs.flatMap((x,i)=>i===0||fs[i]==null||fs[i-1]==null?[]:['<path d="M'+px(xs[i-1])+' '+py(fs[i-1])+' L'+px(x)+' '+py(fs[i])+'" fill="none" stroke="#5b47bd" stroke-width="2.7"/>']);
    const alt='Polígon de freqüències. Eix Y fins a '+max+', de '+step+' en '+step+'. '+xs.map((x,i)=>x+': '+(fs[i]??'punt pendent')).join('; ')+'.';
    return '<svg class="mi-elements-diagram" style="display:block;width:100%;max-width:400px;height:auto;margin:8px auto" viewBox="0 0 320 178" role="img" aria-label="'+alt+'" xmlns="http://www.w3.org/2000/svg"><g>'+label(55,13,'Freqüència',11)+ticks.join('')+grid.join('')+line(x0,y0,306,y0)+line(x0,y0,x0,y1)+segments.join('')+dots.join('')+label(174,172,'Valor',11)+'</g></svg>';
  }
  function mini(options){
    const alt=options.map((a,i)=>LETTERS[i]+': '+a.join(', ')).join('. ');
    const chunks=options.map((ar,i)=>{
      const x=44+153*(i%2),y=66+80*Math.floor(i/2);
      const points=ar.map((v,j)=>[x+j*24,y-v*5]);
      return label(x+24,y-49,LETTERS[i],12)+[0,2,4,6,8].map(n=>line(x-9,y-n*5,x+57,y-n*5,true)+label(x-17,y-n*5+3,n,8)).join('')+line(x-9,y,x+57,y)+line(x-9,y,x-9,y-42)+
        '<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#5b47bd" stroke-width="2"/>'+
        points.map(([u,v],j)=>'<circle cx="'+u+'" cy="'+v+'" r="3" fill="#5b47bd"/>'+label(u,y+12,j+1,9)).join('');
    });
    return '<svg class="mi-elements-diagram" style="display:block;width:100%;max-width:400px;height:auto;margin:8px auto" viewBox="0 0 320 162" role="img" aria-label="Quatre polígons, freqüències dels valors 1, 2 i 3: '+alt+'" xmlns="http://www.w3.org/2000/svg">'+chunks.join('')+'</svg>';
  }
  const choice=(q,c,g,s,svg)=>item(q,c,LETTERS,g,s,{svg,aliases:['opció '+c,'la '+c],hint:'Escriu només la lletra.'});
  const table=(xs,fs)=>'<br>Valors: <b>'+xs.join(', ')+'</b>.<br>Freqüències respectives: <b>'+fs.join(', ')+'</b>.';
  const tasks=[
    task('lectura-freq-barra',1,[
      ['llegir-frequencia-dun-valor','llegir',()=>{const v=freqs(),i=rand(0,3);return item('Quina freqüència té el valor <b>'+X[i]+'</b>?',v[i],v.filter((_,k)=>k!==i),['Localitza el valor a l’eix X i llegeix l’altura del seu punt.'],['El punt corresponent és ('+X[i]+', '+v[i]+').'],{svg:chart(X,v)});}],
      ['trobar-el-valor-duna-frequencia','coordenades',()=>{const v=freqs(),i=rand(0,3);return item('Quin valor té una freqüència de <b>'+v[i]+'</b>?',X[i],X.filter((_,k)=>k!==i),['Busca l’altura '+v[i]+' i llegeix a l’eix X el valor del punt que hi coincideix.'],['El punt té coordenades ('+X[i]+', '+v[i]+'). El valor és '+X[i]+'.'],{svg:chart(X,v)});}],
      ['llegir-escala-amb-salts','eixos',()=>{const v=shuffle([5,10,15,20]),i=rand(0,3);return item('Quina és la freqüència del <b>punt ressaltat</b>? L’eix vertical augmenta de 5 en 5.',v[i],[v[i]/5,v[i]+5,v[i]+1,X[i]],['Cada pas de l’escala vertical compta 5, no 1.'],['Des del zero hi ha '+v[i]/5+' passos de 5: la freqüència és '+v[i]+'.'],{svg:chart(X,v,{max:25,step:5,marked:i})});}]
    ]),
    task('identificar-categoria-mes-frequent',1,[
      ['valor-amb-frequencia-maxima','llegir',()=>{const v=freqs(),m=Math.max(...v),i=v.indexOf(m);return item('Quin <b>valor</b> és el més freqüent?',X[i],X.filter((_,k)=>k!==i),['Troba el punt més alt; respon el valor de l’eix X, no l’altura.'],['El punt més alt és ('+X[i]+', '+m+'), per tant el valor és '+X[i]+'.'],{svg:chart(X,v)});}],
      ['valor-amb-frequencia-minima-zero','llegir',()=>{const a=rand(3,4),xs=[2,3,4,5],v=shuffle([0,a,6,8]),i=v.indexOf(0);return item('Entre els <b>quatre valors representats</b>, quin és el menys freqüent, inclosos els de freqüència zero?',xs[i],xs.filter((_,k)=>k!==i),['Inclou també el punt que toca l’eix horitzontal.'],['El punt més baix és ('+xs[i]+', 0). El valor és '+xs[i]+'.'],{svg:chart(xs,v)});}],
      ['dos-valors-amb-el-mateix-maxim','llegir',()=>{const m=rand(7,9),v=[m,3,m,5];return item('El màxim es repeteix. Quins <b>dos valors</b> el comparteixen?', '1 i 3',['1 i 2','2 i 3','3 i 4'],['Busca tots els punts a l’altura màxima; no n’has d’escollir només un.'],['Els punts (1, '+m+') i (3, '+m+') estan a la mateixa altura màxima.'],{svg:chart(X,v),aliases:['3 i 1','1, 3','3, 1','1,3','3,1','1;3','3;1','1; 3','3; 1','1 3','3 1'],hint:'Escriu les dues xifres separades per «i» o una coma.'});}]
    ]),
    task('comparar-frequencies-barres',1,[
      ['comparar-dos-valors-concrets','llegir',()=>{const v=freqs(),xs=[2,3,4,5],r=v[1]>v[3]?3:5;return item('Entre <b>3 i 5</b>, quin dels dos valors té freqüència més gran?',r,xs.filter(k=>k!==r),['Compara només les altures dels punts amb X = 3 i X = 5.'],['Les freqüències són '+v[1]+' i '+v[3]+', respectivament. Entre aquests dos valors, guanya el '+r+'.'],{svg:chart(xs,v)});}],
      ['comparar-dues-frequencies-iguals','llegir',()=>{const m=rand(5,7),v=[m,2,9,m];return item('Comparada amb la del valor 4, com és la freqüència del <b>valor 1</b>?', 'Igual',['Més gran','Més petita','No es pot comparar'],['Comprova si els dos punts estan al mateix nivell.'],['Tots dos tenen coordenada vertical '+m+'.'],{svg:chart(X,v),aliases:['Mateixa','La mateixa freqüència','És igual','Són iguals']});}],
      ['comparar-lordre-entre-tres','llegir',()=>{const v=[4,8,2,rand(6,7)];return choice('Quina llista ordena les freqüències dels valors <b>1, 2 i 3</b> de més alta a més baixa?<br>A: 1, 2, 3.<br>B: 3, 1, 2.<br>C: 2, 1, 3.<br>D: 2, 3, 1.','C',['Compara les tres altures, no la posició dels punts d’esquerra a dreta.'],['El 2 té 8, el 1 té 4 i el 3 té 2: l’ordre correcte és 2, 1, 3.'],chart(X,v));}]
    ]),
    task('calcular-diferencia-frequencies',2,[
      ['restar-frequencies-entre-valors','llegir',()=>{const v=[rand(2,3),9,7,rand(4,5)],r=v[2]-v[3];return item('Quantes observacions <b>més</b> té el valor 3 que el valor 4?',r,[v[2],v[3],v[2]+v[3],r+1,r+2],['Llegeix ambdues freqüències; després resta la de 4 a la de 3.'],[v[2]+' − '+v[3]+' = '+r+'.'],{svg:chart(X,v)});}],
      ['trobar-amplitud-de-frequencies','estrategia',()=>{const v=freqs(),lo=Math.min(...v),hi=Math.max(...v),r=hi-lo;return item('Quina diferència hi ha entre la freqüència <b>màxima</b> i la <b>mínima</b>?',r,[hi+lo,hi,lo,r+1,r+2],['Identifica el punt més alt i el més baix, on siguin del gràfic.'],[hi+' − '+lo+' = '+r+'.'],{svg:chart(X,v)});}],
      ['calcular-canvi-dun-valor-al-seguent','segments',()=>{const v=[3,8,rand(4,5),7],r=v[1]-v[2];return item('En passar del valor 2 al valor 3, <b>en quant disminueix</b> la freqüència?',r,[v[1],v[2],v[1]+v[2],r+1,r+2],['Segueix només el segment de 2 a 3 i llegeix les coordenades verticals dels seus extrems.'],['La freqüència baixa de '+v[1]+' a '+v[2]+', és a dir, '+r+' observacions menys.'],{svg:chart(X,v)});}]
    ]),
    task('sumar-frequencies-parcials',2,[
      ['sumar-dues-frequencies-no-consecutives','estrategia',()=>{const v=freqs(),r=v[0]+v[2];return item('Quantes observacions sumen <b>només</b> els valors 1 i 3?',r,[v[0],v[2],4,sum(v),r+1],['Llegeix les dues altures, no els dos valors de l’eix X.'],[v[0]+' + '+v[2]+' = '+r+'.'],{svg:chart(X,v)});}],
      ['sumar-valors-dins-un-interval','estrategia',()=>{const xs=[1,2,3,4],v=freqs(),r=sum(v.slice(1));return item('Quantes observacions corresponen a un valor entre <b>2 i 4, tots dos inclosos</b>?',r,[sum(v),v[2],v[1]+v[2],v[2]+v[3],r+1],['Inclou les freqüències de 2, 3 i 4, però no la d’1.'],[v.slice(1).join(' + ')+' = '+r+'.'],{svg:chart(xs,v)});}],
      ['sumar-per-condicio-sobre-la-frequencia','llegir',()=>{const v=shuffle([5,3,rand(6,7),rand(8,9)]),u=v.filter(x=>x>5),r=sum(u);return item('Suma les freqüències dels valors que apareixen <b>més de 5 vegades</b>. Quin subtotal obtens?',r,[u[0],u[1],r+5,sum(v)],['Inclou només els punts amb la coordenada vertical per sobre de 5.'],['Hi entren les freqüències '+u.join(' i ')+', que sumen '+r+'. No s’hi inclou el punt d’altura 5.'],{svg:chart(X,v)});}]
    ]),
    task('totalitzar-freq-absolutes',1,[
      ['sumar-totes-les-frequencies-dun-poligon','estrategia',()=>{const v=freqs(),r=sum(v);return item('Quantes observacions representa tot el polígon?',r,[Math.max(...v),r-v[0],r-v[3],r+4],['Suma les quatre freqüències, no els quatre valors de l’eix X.'],[v.join(' + ')+' = '+r+'.'],{svg:chart(X,v)});}],
      ['decidir-quines-coordenades-sumar','coordenades',()=>{const v=[4,6,3,7];return choice('Cada punt té la forma (valor, freqüència). Quina suma dona el <b>nombre total d’observacions</b>?<br>A: 1 + 2 + 3 + 4.<br>B: 4 + 6 + 3 + 7.<br>C: 1×4 + 2×6 + 3×3 + 4×7.<br>D: 7 + 4.','B',['Les freqüències són les segones coordenades.'],['Cal sumar les freqüències, no la posició ni els productes.'],chart(X,v));}],
      ['sumar-amb-dos-punts-de-frequencia-repetida','estrategia',()=>{const a=rand(3,4),v=[a,a,6,8],r=sum(v);return item('Dos valors diferents tenen la mateixa freqüència. Calcula el <b>total d’observacions</b>, comptant tots els valors representats.',r,[r-a,r-6,r-8,r+a],['Suma una freqüència per cada valor. Si dos valors tenen la mateixa freqüència, compten tots dos.'],[v.join(' + ')+' = '+r+'. L’altura '+a+' se suma dues vegades perquè hi ha dos punts a aquesta altura.'],{svg:chart(X,v)});}]
    ]),
    task('interpretar-convencions-poligon',1,[
      ['interpretar-eixos-del-poligon','eixos',()=>item('Què es llegeix a l’<b>eix X</b> d’un polígon de freqüències?', 'Els valors de la variable',['Les freqüències absolutes','Els percentatges acumulats','La suma total dels recomptes'],['L’eix horitzontal indica a quin valor de la variable correspon cada punt.'],['L’eix X mostra els valors i el Y, les freqüències.'],{aliases:['valors','els valors','valors de la variable','els valors observats']})],
      ['interpretar-parell-ordenat','coordenades',()=>{const x=rand(2,5),n=rand(6,9),correct='El valor '+x+' apareix '+n+' vegades';return item('Què vol dir que hi hagi el punt <b>('+x+', '+n+')</b>?',correct,['El valor '+n+' apareix '+x+' vegades','Hi ha '+(x+n)+' observacions en total','Entre els valors '+x+' i '+n+' no hi ha observacions'],['La primera coordenada és el valor; la segona, el recompte.'],[correct+'.'],{aliases:[x+' apareix '+n+' vegades','el '+x+' apareix '+n+' vegades',x+' te frequencia '+n,'el valor '+x+' te frequencia '+n,x+': '+n,'frequencia de '+x+': '+n],hint:'Escriu què representa cada coordenada.'});}],
      ['no-inventar-observacions-amb-el-segment','segments',()=>item('Entre els punts corresponents a 2 i 3 hi ha un segment dibuixat. Això vol dir que el valor <b>2,5</b> també s’ha observat?', 'No; el segment només uneix punts',['Sí; tots els valors del segment són observacions','Sí; el 2,5 té la freqüència mitjana dels dos extrems','Sí; cada segment afegeix una observació'],['Els valors observats es representen amb punts. El segment serveix per mostrar el canvi.'],['El segment, tot sol, no indica que 2,5 s’hagi observat.'],{aliases:['no','no, el segment nomes uneix punts','nomes uneix punts','no indica observacions noves']})]
    ]),
    task('construir-diagrama-poligon',2,[
      ['trobar-el-punt-que-falta','coordenades',()=>{const v=[2,8,4,6],p='(2, 8)';return item('Completa el polígon segons la taula. Quin <b>punt</b> cal dibuixar a l’espai de valor 2?'+table(X,v),p,['(8, 2)','(2, 4)','(3, 8)'],['A la taula, el valor 2 té freqüència 8. Escriu primer el valor.'],['Cal afegir (2, 8) i connectar-lo als seus veïns a l’eix horitzontal.'],{svg:chart(X,[2,null,4,6]),check:s=>/^\(?\s*2\s*[,;]\s*8\s*\)?$/.test(text(s)),hint:'Escriu el punt com (valor, freqüència).'});}],
      ['escollir-el-poligon-segons-la-taula','estrategia',()=>{const good=[4,7,3],rest=[[7,4,3],[4,3,7],[4,7,5]],i=rand(0,3),all=[...rest];all.splice(i,0,good);return choice('Polígon de la taula següent: quin s’ha dibuixat correctament? Tots tenen la mateixa escala.'+table([1,2,3],good),LETTERS[i],['Comprova que els tres punts coincideixen amb els parells de la taula, i després que van units d’esquerra a dreta.'],['Només '+LETTERS[i]+' passa pels punts (1, 4), (2, 7) i (3, 3).'],mini(all));}],
      ['ordenar-punts-abans-dunir-los','segments',()=>{const a=rand(5,7),xs=[4,1,3,2],v=[a,3,7,4];return choice('La taula està desordenada. Per construir el polígon d’<b>esquerra a dreta</b>, en quin ordre cal unir els valors?'+table(xs,v)+'<br>A: 4, 1, 3, 2.<br>B: 1, 2, 4, 3.<br>C: 1, 2, 3, 4.<br>D: 4, 3, 2, 1.','C',['Ordena els punts pels valors de la variable a l’eix X. No els ordenis per freqüència.'],['El punt més a l’esquerra té valor 1 i el més a la dreta, valor 4. Cal unir-los en ordre 1, 2, 3, 4.']);}]
    ])
  ];
  root.MIEstocMasteryPoligons=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
