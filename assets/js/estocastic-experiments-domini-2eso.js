/* Experiments compostos de 2n: nuclis didàctics provisionals, amb la classificació revisada. */
(function(root){
  'use strict';
  const key='mi.2eso.estocastic.experiments.domini.v1',r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const dec=x=>String(Number(x.toFixed(8))).replace('.',',');
  const norm=x=>String(x).trim().toLowerCase().replace(/−/g,'-').replace(/([a-z])\^?2/g,'$1²').replace(/([a-z])\^?3/g,'$1³');
  function mix(a){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=r(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;}
  const task=(id,level,rows)=>({id,family:id,level,cases:rows.map(([caseId,make])=>({id:caseId,make:()=>({...make(),familyId:id,diff:level})}))});
  function ex(type,q,c,wrong,guide,solution,check,facts,openHint,anchor){
    c=String(c);
    const choices=[...new Set(wrong.map(String))].filter(v=>!check(v));
    if(choices.length<3||!check(c))throw Error('Cas no vàlid: '+q);
    return {topicId:'experiments',course:'2n',type,question:q,correct:c,options:mix([c,...choices.slice(0,3)]),
      guide:[guide],solution:Array.isArray(solution)?solution:[solution],allowOpen:true,coverageOpenCheck:check,facts,openHint,familyAnchor:anchor};
  }
  function num(t,q,v,u,h,s,f,a){
    v=Number(v.toFixed(8));
    const show=x=>dec(x)+(u?' '+u:'');
    const check=x=>{
      const m=norm(x).replace(/^x\s*=\s*/,'').match(/^(-?\d+(?:[,.]\d+)?)\s*([a-z²³%°€/]*)$/);
      return !!m&&Number(m[1].replace(',','.'))===v&&m[2]===u.toLowerCase();
    };
    const wrong=[v+1,v+2,v-1,-v,v+3];
    return ex(t,q,show(v),wrong.map(show),h,s+' Resultat: '+show(v)+'.',check,f,
      u?'Escriu el valor i la unitat '+u+'.':'Escriu només el valor numèric.',a);
  }
  function choice(t,q,opts,i,h,s,f,a){
    const l=['A','B','C','D'];return ex(t,q+'<br>'+opts.map((v,j)=>'<b>'+l[j]+'.</b> '+v).join('<br>')+'<br>Escriu o tria la lletra.',
      l[i],l,h,s,x=>norm(x)===l[i].toLowerCase(),f,'Indica només la lletra.',a);
  }
  const tasks=[];
  function chance(t,q,a,b,g,facts,anchor){
    const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(a,b),answer=(a/d)+'/'+(b/d);
    const check=input=>{
      const s=String(input).trim().replace(/\s/g,'').replace(',','.');if(s.length>30)return false;
      const f=s.match(/^(\d{1,6})\/(\d{1,6})$/);
      if(f)return Number(f[2])>0&&Number(f[1])*b===Number(f[2])*a;
      const m=s.match(/^(\d{1,3}(?:\.\d{1,8})?)(%)?$/);
      return !!m&&Math.abs(Number(m[1])/(m[2]?100:1)-a/b)<1e-12;
    };
    return ex(t,q,answer,[(a+1)+'/'+b,(a+2)+'/'+b,a+'/'+(b+1),a+'/'+(b+2),(b-a)+'/'+b],
      g,g+' Probabilitat: '+answer+'.',check,{...facts,a,b},
      'Escriu una fracció exacta, un decimal exacte o un percentatge exacte.',anchor);
  }
  function options(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,q,opts,i,g])=>[id,()=>choice(t,typeof q==='function'?q():q,opts,i,g,g,{id},anchor)])));
  }
  function probs(id,level,anchor,rows){
    tasks.push(task(id,level,rows.map(([id,t,make])=>[id,()=>{
      const n=r(2,4),[q,a,b,g,facts]=make(n);
      return chance(t,q,a,b,g,{id,n,...facts},anchor);
    }])));
  }
  const letters=['C','X'];
  function tree(n,mark){
    const vals=Array.from({length:n},(_,i)=>String(i+1));
    const alt='Arbre: primer C o X; de cada resultat surten les branques '+vals.join(', ')+
      (mark?'. Camí assenyalat: '+letters[mark[0]]+' i '+vals[mark[1]]:'.');
    const visual=typeof root.svgCompoundTree==='function'?root.svgCompoundTree(letters,vals,mark):'';
    return visual?'<div role="img" aria-label="'+alt+'">'+visual+'</div>':'<p>'+alt+'</p>';
  }
  options('representar-etapes',1,'arbre',[
    ['reconeixer-experiment-compost',1,'Quin experiment és compost?',['Llançar una moneda i després un dau','Llançar una sola moneda','Extreure una única fitxa i anotar només el color','Fer una sola tirada de ruleta'],0,'Amb moneda i dau encadenes dues etapes i registres tots dos resultats.'],
    ['enumerar-dues-monedes',3,'Llançaments ordenats de dues monedes, C = cara i X = creu. Quin és l’espai mostral?',['{CC, CX, XX}','{CC, CX, XC, XX}','{C, X}','{CC, XX}'],1,'L’ordre distingeix CX de XC.'],
    ['distingir-resultat-dun-cami',4,()=> 'Quin resultat representa el camí assenyalat?'+tree(3,[1,1]),['C i 2','X i 1','X i 2','C i 3'],2,'Llegeix primer la branca inicial i després la branca marcada del segon pas.']
  ]);
  const sums=(s,total)=>Array.from({length:s},(_,i)=>i+1).flatMap(x=>
      Array.from({length:s},(_,i)=>[x,i+1])).filter(([x,y])=>x+y===total).length;
  tasks.push(task('comptar-combinacions',1,[
    ['tres-etapes',()=>{const n=r(2,4),g='Multiplica les opcions de les etapes, quan totes les combinacions es poden fer.';return num(2,'Hi ha 2 gorres, '+n+' samarretes i 3 parells de sabates. Quants conjunts diferents hi ha amb una peça de cada classe?',6*n,'',g,g,{id:'tres-etapes',n},'taula');}],
    ['comptar-fulles',()=>{const n=r(2,4),g='Cada fulla és un final; hi ha el mateix nombre de sortides després de C que de X.';return num(4,'Quants resultats finals apareixen a l’arbre?'+tree(n,null),2*n,'',g,g,{id:'comptar-fulles',n},'arbre');}],
    ['comptar-parelles-amb-suma',()=>{const target=r(5,8),g='Compta les parelles ordenades (primer dau, segon dau) que donen la suma.';return num(6,'Llancem dos daus ordinaris. Quantes parelles ordenades tenen suma '+target+'?',sums(6,target),'',g,g,{id:'comptar-parelles-amb-suma',target},'daus');}]
  ]));
  probs('probabilitat-dun-cami',1,'arbre',[
    ['llegir-cami-marca',5,n=>['Llancem una moneda equilibrada i fem una tria equiprobable entre '+n+' nombres. Quina probabilitat té el camí marcat?'+tree(n,[1,0]),1,2*n,'Multiplica la probabilitat de la primera branca per la de la segona.',{}]],
    ['cami-amb-dues-etapes-descrites',5,n=>['Primer llancem una moneda equilibrada i després traiem a l’atzar una fitxa d’entre '+n+' fitxes numerades diferents. Quina probabilitat té el camí cara i fitxa 1?',1,2*n,'La probabilitat del camí és la meitat multiplicada per la d’una fitxa concreta.',{}]],
    ['cami-llegir-pesos',5,n=>['Un arbre d’un experiment independent té probabilitat 1/2 a la branca que ens interessa del primer pas i 1/'+n+' a la branca del segon pas. Quina probabilitat té aquest camí concret?',1,2*n,'En un camí complet cal que passin les dues etapes indicades.',{}]]
  ]);
  tasks.push(task('esperanca-en-compostos',1,[
    ['esperanca-de-dues-cares',()=>{const n=r(3,8),g='La probabilitat de dues cares és 1/4. Multiplica pel nombre de proves.';return num(13,'Llancem dues monedes equilibrades i independents en cadascuna de '+4*n+' proves. Quantes vegades esperem dues cares?',n,'',g,g,{id:'esperanca-de-dues-cares',n},'exemples');}],
    ['proves-per-obtenir-valors-esperats',()=>{const n=r(3,8),g='La probabilitat de cara i 6 és 1/12. Divideix el nombre esperat per 1/12.';return num(13,'Una prova combina una moneda equilibrada i un dau equilibrat independents. Quantes proves calen perquè s’esperin '+n+' resultats de cara i 6?',12*n,'',g,g,{id:'proves-per-obtenir-valors-esperats',n},'exemples');}],
    ['esperanca-dau-amb-monedes',()=>{const n=r(3,8),g='La probabilitat de cara i parell és 1/2 × 1/2 = 1/4. Aplica-la al total.';return num(13,'En '+4*n+' proves llancem una moneda i un dau equilibrats i independents. Quantes vegades esperem cara i un nombre parell?',n,'',g,g,{id:'esperanca-dau-amb-monedes',n},'exemples');}]
  ]));
  probs('interseccio-dos-resultats',2,'daus',[
    ['probabilitat-suma-en-daus',7,n=>{const target=n+4;return ['Llancem dos daus equilibrats i independents. Quina probabilitat hi ha que sumin '+target+'?',sums(6,target),36,'Compta totes les parelles que donen la suma i divideix pels 36 casos equiprobables.',{target}];}],
    ['cara-i-parell',8,n=>['Llancem una moneda i un dau equilibrats i independents. Quina probabilitat hi ha d’obtenir cara i un nombre parell?',3,12,'Per a cara hi ha tres resultats favorables del dau. Hi ha dotze parelles possibles.',{}]],
    ['creu-i-mes-gran-que-quatre',8,n=>['Llancem una moneda i un dau equilibrats i independents. Quina probabilitat hi ha d’obtenir creu i un nombre més gran que 4?',2,12,'Amb creu, hi ha dues cares del dau favorables: 5 i 6. Divideix entre les dotze parelles.',{}]]
  ]);
  probs('almenys-exactament-cap',2,'llenguatge',[
    ['almenys-una-cara',9,n=>['Llancem '+n+' monedes equilibrades i independents. Quina és la probabilitat d’obtenir almenys una cara?',2**n-1,2**n,'Resta de tots els resultats l’única seqüència amb totes les monedes de creu.',{}]],
    ['exactament-una-cara',10,n=>['Llancem '+n+' monedes equilibrades i independents. Quina probabilitat hi ha d’obtenir exactament una cara?',n,2**n,'Tria en quina posició surt l’única cara; totes les altres han de ser creu.',{}]],
    ['cap-cara',11,n=>['Llancem '+n+' monedes equilibrades i independents. Quina probabilitat hi ha de no obtenir cap cara?',1,2**n,'Només una seqüència és favorable: totes de creu.',{}]]
  ]);
  probs('unio-amb-solapament',2,'taula',[
    ['cara-o-parell',12,n=>['Llancem una moneda i un dau equilibrats i independents. Quina probabilitat hi ha de cara O nombre parell (o tots dos)?',9,12,'Suma els casos de cara i de parell i resta els tres casos comuns, comptats dues vegades.',{}]],
    ['creu-o-dau-gran',12,n=>['Llancem una moneda i un dau equilibrats i independents. Quina probabilitat hi ha de creu O un nombre més gran que 4 (o tots dos)?',8,12,'Hi ha 6 casos amb creu i 4 amb nombre superior a 4. Dos casos compleixen totes dues coses i no s’han de duplicar.',{}]],
    ['cara-o-multiple-de-tres',12,n=>['Llancem una moneda i un dau equilibrats i independents. Quina probabilitat hi ha de cara O un múltiple de tres (o tots dos)?',8,12,'Compta les sis parelles de cara i, de la fila de creu, afegeix només els múltiples 3 i 6.',{}]]
  ]);
  root.MIEstocasticMasteryExperiments2ESO=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),
    restart:()=>{root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});}});
})(window);
