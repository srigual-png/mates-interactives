/* Cinc famílies validades del tema. Tres casos acreditables per família. */
(function(root){
  'use strict';
  const key='mi.1eso.algebraic.computacional.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/−/g,'-').replace(/\s+/g,' ');
  const number=(answer,s)=>/^[+-]?\d+(?:[.,]\d+)?$/.test(normalize(s))&&Number(normalize(s).replace(',','.'))===answer;
  function item(question,result,distractors,guide,solution,{aliases=[],hint='',svg=''}={}){
    const correct=String(result);
    const accepted=new Set([correct,...aliases].map(normalize));
    const check=typeof result==='number'?v=>number(result,v):v=>accepted.has(normalize(v));
    const eligible=[...new Set(distractors.map(String))].filter(s=>!check(s));
    if(eligible.length<3)throw new Error('Falten distractors: '+question);
    return {topicId:'computacional',question,correct,options:shuffle([correct,...eligible.slice(0,3)]),guide,solution,svg,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(typeof result==='number'?'Escriu el nombre.':'Escriu la instrucció.')};
  }
  const task=(family,level,theoryAnchor,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make:()=>({...make(),theoryAnchor})}))});
  const chain=(start,add,factor)=>'<svg class="mi-elements-diagram" viewBox="0 0 310 78" role="img" aria-label="Comença amb '+start+'; suma '+add+'; multiplica per '+factor+'." xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="currentColor" stroke-width="1.7"><rect x="10" y="24" width="48" height="31" rx="4"/><rect x="132" y="24" width="48" height="31" rx="4"/><rect x="252" y="24" width="48" height="31" rx="4"/><path d="M58 39 H130 m-6 -4 6 4 -6 4 M180 39 H250 m-6 -4 6 4 -6 4"/></g><g fill="currentColor" text-anchor="middle" font-size="15"><text x="34" y="45">'+start+'</text><text x="94" y="26">+'+add+'</text><text x="156" y="45">…</text><text x="215" y="26">×'+factor+'</text><text x="276" y="45">…</text></g></svg>';
  const steps=['Pas 1','Pas 2','Pas 3','Cap pas'];
  const ordinals={1:['primer pas','el primer pas','primer'],2:['segon pas','el segon pas','segon'],3:['tercer pas','el tercer pas','tercer']};
  const debug=(q,k,guide,solution)=>item(q,'Pas '+k,steps,guide,solution,{aliases:[String(k),'el pas '+k,...ordinals[k]],hint:'Escriu el número del primer pas incorrecte.'});
  const tasks=[
    task('executar-algorisme-amb-operacions-ordenades',1,'algorisme',[
      ['seguir-el-diagrama-fins-al-final',()=>{const a=rand(4,8),b=rand(3,6),m=rand(2,4),r=(a+b)*m;return item('Quin valor surt a l’<b>última caixa</b> del diagrama?',r,[a+b*m,a*m+b,a+b+m,r+m],['Segueix les fletxes d’esquerra a dreta.'],[a+' + '+b+' = '+(a+b), (a+b)+' × '+m+' = '+r],{svg:chain(a,b,m)});}],
      ['identificar-resultat-intermedi',()=>{const n=rand(5,9),m=rand(2,4),s=rand(3,4),r=n*m-s;return item('Comença amb <b>'+n+'</b>. Pas 1: multiplica per '+m+'. Pas 2: resta '+s+'. Pas 3: suma 7. Quin és el valor <b>just abans</b> d’executar el pas 3?',r,[n*m,r+7,n*(m+s),r+s+1],['Atura’t després de la segona instrucció.'],['Pas 1: '+n+' × '+m+' = '+n*m,'Pas 2: '+n*m+' − '+s+' = '+r,'Encara no s’ha de sumar 7.']);}],
      ['comparar-dos-ordres',()=>{const n=rand(5,10),b=rand(2,5),m=rand(2,4),a=(n+b)*m,c=n*m+b;return item('Dues màquines comencen en <b>'+n+'</b>. A: suma '+b+' i després multiplica per '+m+'. B: multiplica per '+m+' i després suma '+b+'. Quants més en dona <b>A que B</b>?',a-c,[b+m,a,c,(a-c)+1,b*m],['Executa cada seqüència per separat abans de comparar.'],['A: ('+n+' + '+b+') × '+m+' = '+a,'B: '+n+' × '+m+' + '+b+' = '+c,'Diferència: '+a+' − '+c+' = '+(a-c)]);}]
    ]),
    task('iterar-instruccio-additiva',1,'iteracio',[
      ['trobar-el-final',()=>{const a=rand(4,9),d=rand(2,5),n=rand(4,6),r=a+d*n;return item('Comença en <b>'+a+'</b> i repeteix «suma '+d+'» <b>'+n+' vegades</b>. On acabes?',r,[a+d,d*n,a+d*(n-1),a+d*(n+1)],['El valor inicial no és una repetició.'],[n+' × '+d+' = '+n*d+' de canvi total.',a+' + '+n*d+' = '+r]);}],
      ['completar-una-traça-parcial',()=>{const a=rand(3,8),d=rand(3,6),r=a+3*d;return item('La traça comença a <b>'+a+'</b> i a cada fletxa se suma '+d+': '+a+' → '+(a+d)+' → '+(a+2*d)+' → <b>?</b> → '+(a+4*d)+'. Quin valor falta?',r,[a+d,a+2*d,a+4*d,3*d],['Aplica una vegada la instrucció a la caixa anterior.','Comprova si en surt la caixa següent.'],[(a+2*d)+' + '+d+' = '+r,r+' + '+d+' = '+(a+4*d)+', que és la caixa següent.']);}],
      ['recuperar-el-nombre-de-repeticions',()=>{const a=rand(2,7),d=rand(3,5),n=rand(4,6),r=a+n*d;return item('Comences en <b>'+a+'</b> i apliques «suma '+d+'» fins a arribar exactament a <b>'+r+'</b>. Quantes vegades l’has aplicada?',n,[n-1,n+1,r-a,a+d],['Primer troba el canvi total; després compta quants augments iguals hi caben.'],[r+' − '+a+' = '+(r-a),'('+r+' − '+a+') ÷ '+d+' = '+n+' repeticions.']);}]
    ]),
    task('reconstruir-instruccio-absent',1,'instruccio',[
      ['reconstruir-un-canvi-additiu',()=>{const a=rand(10,17),d=rand(3,8),r=a-d;return item('De <b>'+a+'</b> passem a <b>'+r+'</b> amb una única <b>suma o resta</b>. Quina instrucció falta?','Restar '+d,['Sumar '+d,'Restar '+(d-1),'Sumar '+r,'Restar '+(d+1)],['Com que el valor baixa, ha de ser una resta.','Calcula la diferència entre el valor inicial i el final.'],[a+' − '+r+' = '+d,'La instrucció és restar '+d+'.'],{aliases:['resta '+d,'resta-li '+d,'treure '+d,'treu '+d,'- '+d,'-'+d]});}],
      ['reconstruir-un-factor',()=>{const a=rand(4,8),m=rand(3,6),r=a*m;return item('Una màquina transforma <b>'+a+'</b> en <b>'+r+'</b> amb una sola <b>multiplicació</b>. Per quin nombre multiplica?',m,[a+m,a,r-a,r],['El factor és el resultat dividit pel valor inicial.'],[r+' ÷ '+a+' = '+m,a+' × '+m+' = '+r]);}],
      ['reconstruir-una-divisio-en-una-traca',()=>{const n=rand(5,9),q=rand(2,4),a=n*q;return item('La traça comença a <b>'+a+'</b>. Primer divideix per un nombre desconegut i dona <b>'+n+'</b>. Després suma 5 i dona '+(n+5)+'. Quin <b>divisor</b> falta al primer pas?',q,[q+1,q+2,n,a-n],['Fixa’t només en els valors d’entrada i sortida del primer pas.','El divisor ha de convertir '+a+' en '+n+'.'],[a+' ÷ '+n+' = '+q,'Comprovació: '+a+' ÷ '+q+' = '+n+'.']);}]
    ]),
    task('executar-branca-condicional',2,'condicio',[
      ['escollir-branca-de-paritat',()=>{const n=2*rand(4,8)+1,a=n*3;return item('Regla: si n és <b>parell</b>, divideix-lo per 2; si és <b>senar</b>, triplica’l i suma 1. Quin resultat dona amb <b>n = '+n+'</b>?',a+1,[a,n+1,2*n,Math.floor(n/2)],['Comprova la paritat abans d’aplicar cap operació.'],[n+' és senar. Només cal executar aquesta branca.',n+' × 3 + 1 = '+(a+1)]);}],
      ['tractar-el-valor-del-llindar',()=>{const l=rand(9,14),d=rand(3,7),r=l+d;return item('Una instrucció diu: «si x és <b>més gran que '+l+'</b>, resta '+d+'; si no, suma '+d+'». Què dona quan <b>x = '+l+'</b>?',r,[l-d,l,l+2*d,l-d+1],['«Més gran que» no inclou la igualtat.'],[l+' no és més gran que '+l+', perquè és igual al llindar.',l+' + '+d+' = '+r]);}],
      ['condicio-sobre-un-resultat-intermedi',()=>{const n=rand(6,9),s=rand(2,4),m=n+s,l=n+1,r=m*2;return item('Comença en <b>'+n+'</b> i suma '+s+'. Amb el <b>resultat</b>, aplica aquesta regla: si és més gran que '+l+', multiplica’l per 2; si no, resta-li 1. Quin valor final obtens?',r,[n*2,m-1,n-1,r+s],['Fes la suma abans de comprovar la condició.'],[n+' + '+s+' = '+m,m+' > '+l+', de manera que '+m+' × 2 = '+r]);}]
    ]),
    task('detectar-primer-error-dalgorisme',2,'depuracio',[
      ['localitzar-un-error-que-sarrossega',()=>{const a=rand(4,8),d=rand(2,5),t=a+d+1;return debug('<b>Valor inicial: '+a+'.</b> Pas 1: suma '+d+' → '+t+'. Pas 2: multiplica per 2 → '+t*2+'. Pas 3: resta 3 → '+(t*2-3)+'. Quin és el <b>primer pas incorrecte</b>?',1,['Recalcula des del valor inicial; els resultats posteriors poden arrossegar un error.'],['El primer pas hauria de donar '+a+' + '+d+' = '+(a+d)+', no '+t+'.']);}],
      ['localitzar-una-repeticio-omesa',()=>{const a=rand(3,8),d=rand(2,6),b=a*d,t=b+2*3;return debug('<b>Valor inicial: '+a+'.</b> Pas 1: multiplica per '+d+' → '+b+'. Pas 2: repeteix «suma 3» tres vegades → '+t+'. Pas 3: suma 2 → '+(t+2)+'. Quin és el <b>primer pas incorrecte</b>?',2,['Un cop verificat el pas 1, comprova quantes sumes s’han aplicat.'],['El pas 1 és correcte: '+a+' × '+d+' = '+b+'.','Al pas 2, tres sumes de 3 donen '+(b+9)+', no '+t+'.']);}],
      ['localitzar-la-branca-equivocada',()=>{const a=rand(5,10),b=a+4,c=b*2;return debug('<b>Valor inicial: '+a+'.</b> Pas 1: suma 4 → '+b+'. Pas 2: duplica → '+c+'. Pas 3: si el valor és parell, suma 3; si és senar, resta 3. S’ha anotat <b>'+ (c-3)+'</b>. Quin és el <b>primer pas incorrecte</b>?',3,['Comprova la suma, la duplicació i finalment quina branca s’ha aplicat.'],['Els passos 1 i 2 són correctes. '+c+' és parell.', 'Al pas 3 cal sumar: '+c+' + 3 = '+(c+3)+', no restar.']);}]
    ])
  ];
  root.MIAlgebraMasteryComputacional=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
