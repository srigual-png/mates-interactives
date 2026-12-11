/* Recollida i inferència (1r ESO): deu famílies validades, tres casos per família. */
(function(root){
  'use strict';
  const key='mi.1eso.estocastic.recollida.domini.v1';
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const shuffle=a=>{const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(0,i);[out[i],out[j]]=[out[j],out[i]];}return out;};
  const normalize=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/[’']/g,' ').replace(/\s+/g,' ').replace(/[.!?;:]+$/,'');
  function item(question,result,distractors,guide,solution,theoryAnchor,{aliases=[],unit='',hint='',svg=''}={}){
    const number=typeof result==='number',correct=String(result),accepted=new Set([correct,...aliases].map(normalize));
    const units={percentatge:'%|per cent',persones:'persones?',alumnes:'alumnes?',registres:'registres?',minuts:'minuts?'};
    const regex=new RegExp('^([+]?\\d+(?:[.,]\\d+)?)'+(unit?'\\s*(?:'+units[unit]+')?':'')+'$','u');
    const check=value=>{
      const s=normalize(value);
      if(!number)return accepted.has(s);
      const m=s.match(regex);
      return !!m&&Number(m[1].replace(',','.'))===result;
    };
    const options=[...new Set(distractors.map(String))].filter(x=>!check(x));
    if(options.length!==3)throw new Error('Calen tres distractors diferents per a '+question);
    return {topicId:'recollida',question,correct,options:shuffle([correct,...options]),guide,solution,svg,theoryAnchor,
      answer:{val:correct,check},masteryOpenCheck:check,coverageHint:hint||(number?'Escriu el nombre.':'Escriu el terme estadístic.')};
  }
  const task=(family,level,rows)=>({id:family,family,level,cases:rows.map(([id,make])=>({id,make}))});
  function pick(q,right,wrong,g,s,anchor,{aliases=[]}={}){
    const rows=shuffle([right,...wrong]),i=rows.indexOf(right),letter='ABCD'[i];
    return item(q+'<br>'+rows.map((r,j)=>'<b>'+'ABCD'[j]+'.</b> '+r).join('<br>'),letter,[...'ABCD'].filter(x=>x!==letter),g,s,anchor,
      {aliases:[right,`Opció ${letter}`,`Resposta ${letter}`,...aliases],hint:'Escriu la lletra de l’opció.'});
  }
  const variable=['Qualitativa','Quantitativa discreta','Quantitativa contínua','No és una variable'];
  const type=(q,ix,why)=>item(q,variable[ix],variable.filter((_,j)=>j!==ix),['Pregunta’t si són categories, un recompte de dades o una mesura.'],[why],'variables',
    {aliases:ix===0?['Categòrica','Qualitativa nominal','Nominal']:ix===1?['Discreta','Numèrica discreta','Variable discreta']:['Contínua','Numèrica contínua','Variable contínua']});
  const methods=['Observació directa','Enquesta','Experiment','Fonts secundàries'];
  const method=(q,ix,why)=>item(q,methods[ix],methods.filter((_,j)=>j!==ix),['Distingeix entre registrar, preguntar, intervenir i reutilitzar dades.'],[why],'recollida',
    {aliases:[['Observació','Observar'],['Qüestionari','Preguntar'],['Experimentació','Fer un experiment'],['Font secundària','Dades secundàries','Fonts publicades']][ix]});
  const group=['Població','Mostra','Individu estadístic','Variable'];
  const groupCase=(q,ix,s)=>item(q,group[ix],group.filter((_,j)=>j!==ix),['Separa el conjunt d’interès, els qui es mesuren i una unitat.'],[s],'poblacio',{aliases:[['La població','Població estadística'],['La mostra','Mostra estadística'],['Individu','Una unitat estadística','Unitat estadística']][ix]});
  const census=['Cens','Estudi amb mostra','Cap dels dos','No es pot saber'];
  const how=(q,ix,s)=>item(q,census[ix],census.filter((_,j)=>j!==ix),['Compara a qui volem estudiar amb qui s’ha registrat efectivament.'],[s],'recollida',{aliases:ix===0?['Un cens','És un cens']:ix===1?['Mostra','Una mostra','Amb mostra']:[]});
  const tasks=[
    task('classificar-variable-estadistica',1,[
      ['codi-numeric-per-a-categories',()=>type('Un centre codifica el mitjà de transport així: 1 = a peu, 2 = bici, 3 = bus. Les xifres són només etiquetes. De quin tipus és la variable «mitjà de transport»?',0,'Els nombres només identifiquen categories. Per exemple, no té sentit fer la mitjana de «a peu» i «bus».')],
      ['recompte-dunitats',()=>type('El personal d’una biblioteca anota el <b>nombre de préstecs</b> de cada dia. Quin tipus de variable és?',1,'Es compten préstecs sencers. Entre 15 i 16 préstecs no hi ha cap altre valor possible.')],
      ['mesura-amb-valors-intermedis',()=>type('Es mesura <b>el temps que triga cada alumne</b> a arribar al centre. Es registra arrodonit al minut. Quin tipus de variable és el temps real mesurat?',2,'El temps admet valors intermedis entre minuts. Arrodonir-lo no canvia el tipus de variable que es mesura.')]
    ]),
    task('distingir-poblacio-mostra-individu',1,[
      ['delimitar-la-poblacio',()=>groupCase('Es vol conèixer l’ús de la biblioteca entre tots els alumnes de 1r d’un centre. Se’n pregunta a 30. Quin paper té <b>tot l’alumnat de 1r del centre</b>?',0,'L’estudi vol saber una cosa de tots els alumnes de 1r; aquest conjunt és la població.')],
      ['reconeixer-el-subconjunt-estudiat',()=>{const n=rand(20,40);return groupCase(`Una fàbrica vol estudiar la durada de tots els seus lots de bombetes. Prova <b>${n} lots triats a l’atzar</b>. Quin paper tenen plegats aquests ${n} lots?`,1,'Els lots triats constitueixen la part de la població que s’ha estudiat: la mostra.');}],
      ['trobar-la-unitat-dobservacio',()=>groupCase('Es compara l’ombra dels arbres d’un parc; cada fila de la taula recull l’ombra <b>d’un sol arbre</b>. Quin paper té cadascun dels arbres a la taula?',2,'Un arbre és una sola unitat estudiada. La variable és allò que se’n mesura: l’ombra.')]
    ]),
    task('distingir-cens-i-mostra',1,[
      ['registre-de-tota-la-poblacio',()=>{const n=rand(32,47);return how(`La població d’interès són les ${n} aules d’un institut. En queden registrades les ${n}, sense excepcions. Quin tipus d’estudi s’ha fet?`,0,'S’ha registrat tota la població d’interès. Per tant, s’ha fet un cens.');}],
      ['participacio-parcial-tot-i-convocar-tothom',()=>{const N=rand(300,380),n=rand(120,169);return how(`Es convida tot l’alumnat (${N} alumnes) a respondre. Només se n’obtenen ${n} respostes. Si mirem les dades que s’han recollit, quin tipus d’estudi permeten les dades recollides?`,1,'La invitació anava dirigida a tothom, però només s’ha observat una part. Les respostes formen una mostra no necessàriament representativa.');}],
      ['mateixes-dades-poblacio-diferent',()=>pick('S’ha mesurat l’alçada de tot l’alumnat de 1r A, però no la dels altres grups. Respecte de quina població <b>sí</b> que són un cens?',
        'L’alumnat de 1r A',['Tot l’alumnat de 1r de l’institut','Tot l’alumnat de l’institut','Tot l’alumnat de 1r del municipi'],
        ['El cens depèn del conjunt que has triat com a població.'],['S’ha mesurat tothom de 1r A i només una part de qualsevol altre conjunt proposat.'],'recollida')]
    ]),
    task('identificar-metode-recollida',1,[
      ['mesurar-no-es-intervenir',()=>{const k=rand(0,1);return k?method('Es reparteixen dues quantitats diferents d’aigua entre llavors del mateix tipus i es mesura el creixement. Quin mètode s’utilitza?',2,'Es modifica deliberadament una condició per comparar-ne els efectes.'):method('Es compten les bicicletes que passen durant una hora sense parlar amb ningú ni modificar el trànsit. Quin mètode s’utilitza?',0,'Es registra un fet tal com passa, sense intervenir-hi ni preguntar a les persones.');}],
      ['obtenir-respostes-de-persones',()=>method('Es demana als veïns, per escrit, quin mitjà de transport acostumen a fer servir. Quin és el mètode?',1,'Les dades són respostes que han donat les persones a una pregunta.')],
      ['reutilitzar-dades-existents',()=>method('Una classe descarrega les dades de pluja que una estació ja havia mesurat i publicat. Des del punt de vista de la classe, quin mètode empra?',3,'La classe no ha fet els mesuraments; reutilitza dades que una altra font ja havia recollit.')]
    ]),
    task('organitzar-estudi-estadistic',1,[
      ['primer-definir-la-pregunta',()=>pick('Encara no s’ha decidit què es vol descobrir sobre els desplaçaments a l’institut. Quin és el primer pas?',
        'Formular una pregunta concreta que es pugui respondre amb dades',['Dibuixar el gràfic abans de recollir dades','Triar una resposta i mirar només dades que la confirmin','Publicar una conclusió provisional com si fos definitiva'],
        ['Cal definir què es vol saber abans de decidir com estudiar-ho.'],['La pregunta permet decidir quina població, variable i recollida són pertinents.'],'estudi')],
      ['ordenar-i-resumir-registres',()=>pick('Les respostes estan recollides, ja es van revisar els errors i cada alumne només hi consta una vegada. Abans d’interpretar-les, quin pas toca?',
        'Organitzar i resumir les respostes en una taula o gràfic útil',['Canviar la pregunta de l’estudi','Fer desaparèixer les respostes menys habituals','Donar una conclusió sense revisar el conjunt'],
        ['Després de depurar, cal disposar les dades de manera que es puguin llegir i comparar.'],['Una taula o un gràfic és una manera d’organitzar les dades per analitzar-les.'],'estudi')],
      ['comunicar-informe-reproduible',()=>pick('Les dades ja s’han analitzat. Què cal incloure per explicar a altres classes com s’ha arribat al resultat?',
        'La pregunta, com s’han recollit les dades, els resultats i la conclusió',['Només una conclusió sense explicar d’on surt','Només la llista de noms dels participants','Només una predicció que no utilitza les dades'],
        ['Qui no ha vist l’estudi ha de poder entendre què s’ha fet.'],['Un informe ha de fer visibles el mètode, les dades resumides i la conclusió que en surt.'],'estudi')]
    ]),
    task('seleccionar-mostra-representativa',2,[
      ['cobrir-la-diversitat-de-grups',()=>pick('Es vol conèixer l’opinió dels quatre cursos de l’institut, de mides diferents. Es disposa de 80 places a l’enquesta. Quin pla representa millor tot el centre?',
        'Triar a l’atzar dins de cada curs i repartir les places d’acord amb la mida de cada curs',['Triar a l’atzar només dins del curs més gran','Entrar a la primera classe que quedi lliure','Acceptar només qui es presenti voluntari el primer dia'],
        ['Comprova la cobertura dels cursos i si la tria depèn de l’interès dels participants.'],['El primer pla inclou tots els cursos en un pes semblant al de la població i evita triar només voluntaris.'],'biaix')],
      ['detectar-no-resposta-selectiva',()=>pick('Una escola envia una enquesta sobre la connexió a internet a totes les famílies, però només es pot respondre en línia. Quin problema de representativitat pot aparèixer?',
        'Les llars amb pitjor accés poden tenir menys ocasions de respondre',['Totes les famílies necessàriament hi respondran en el mateix percentatge','S’ha canviat la unitat de mesura d’hores a minuts','Enviar-la a tothom garanteix que no hi hagi cap biaix'],
        ['Distingeix enviar una invitació i obtenir una resposta.'],['La probabilitat de respondre pot dependre precisament de l’accés a internet, que és allò que es vol estudiar.'],'biaix')],
      ['mida-gran-no-elimina-la-seleccio',()=>pick('Es vol saber quin transport utilitza habitualment el municipi. Hi ha 1.000 respostes de persones entrevistades a l’estació, o se’n poden obtenir 200 triant llars a l’atzar en diversos barris. Quina via està més ben justificada?',
        'Les 200 llars, perquè la selecció no es limita a persones que passen per l’estació',['Les 1.000, perquè el nombre de respostes elimina qualsevol biaix','Les 1.000, perquè el transport ferroviari representa necessàriament tots els mitjans','Totes dues són necessàriament igual de representatives'],
        ['Compara la forma de seleccionar les persones, no només la mida de la mostra.'],['Fer més entrevistes al mateix lloc no incorpora la gent que no hi passa. El mostreig de llars té una cobertura més àmplia.'],'biaix')]
    ]),
    task('detectar-pregunta-esbiaixada',2,[
      ['reconeixer-una-pregunta-dirigida',()=>pick('«Oi que el nou pati és molt millor que l’antic?» Per què pot esbiaixar les respostes?',
        'La paraula «millor» i el «oi que» orienten cap a estar-hi d’acord',['Perquè no dona l’edat del qui respon','Perquè es pot respondre amb una opinió','Perquè només pregunta per un aspecte'],
        ['Busca les paraules que ja suggereixen una valoració.'],['La formulació transmet la resposta que sembla esperada i pot pressionar cap a l’acord.'],'biaix')],
      ['reescriure-sense-pressuposar',()=>pick('Volem saber quantes hores dorm l’alumnat en nits lectives. Quina pregunta mesura directament aquesta quantitat sense suggerir cap resposta?',
        'Quantes hores dorms habitualment en una nit lectiva?',['Dorms les vuit hores que hauries de dormir, oi?','Per què dorms tan poc abans d’anar a classe?','No creus que els joves haurien de dormir més?'],
        ['La resposta ha de donar hores i la pregunta no ha de donar per fet cap hàbit.'],['La pregunta seleccionada demana la quantitat desitjada sense donar un nombre orientatiu ni pressuposa que es dormi poc.'],'biaix')],
      ['equilibrar-les-opcions-de-resposta',()=>pick('La pregunta és «Com valores el servei del menjador?». Quines opcions eviten afavorir una valoració positiva o negativa?',
        'Molt malament, malament, ni bé ni malament, bé, molt bé',['Bé, força bé, molt bé o excel·lent','Molt malament, malament, acceptable o bé','Sí, no o no ho sé'],
        ['Busca una escala amb el mateix nombre de categories negatives i positives.'],['L’escala és simètrica i inclou una posició neutra; les altres afavoreixen una banda o no responen a la pregunta.'],'biaix')]
    ]),
    task('depurar-dades',2,[
      ['verificar-unitat-o-error-de-registre',()=>{const n=rand(123,146);return pick(`A la columna d’edat d’alumnes de 1r hi apareix «${n} anys». Què cal fer abans d’incloure aquest registre als càlculs?`,
        'Contrastar-lo amb la font original abans de corregir-lo o marcar-lo com a no verificat',['Canviar-lo a 13 anys sense comprovar res','Sumar-lo a la mitjana com si fos segur','Esborrar també totes les edats que no siguin les més freqüents'],
        ['Una dada incoherent és un avís, no una autorització per inventar-ne el valor.'],['La font permet comprovar si era un error i quin valor és el correcte.'],'depurar');}],
      ['comprovar-duplicat-no-valors-iguals',()=>pick('Dues files tenen la mateixa edat. Dues altres comparteixen identificador i hora perquè la plataforma va importar dues vegades el mateix formulari. Quin parell es pot reduir a un sol registre?',
        'El parell verificat com a mateixa importació duplicada',['Totes les files que tinguin una edat igual','Qualsevol parell de files consecutives','Cap parell, encara que es confirmi una mateixa importació'],
        ['Una dada igual no implica que la persona sigui la mateixa.'],['Es pot corregir el duplicat verificat. Dues persones diferents poden compartir edat i han de continuar comptant.'],'depurar')],
      ['distingir-valor-buit-de-zero',()=>pick('En una taula de llibres llegits, una casella és buida perquè una persona no ha respost. Com s’ha de tractar abans d’analitzar les dades?',
        'Marcar-la com a dada absent i no substituir-la per zero',['Comptar-la sempre com a zero llibres','Assignar-li el valor més freqüent sense indicar-ho','Esborrar totes les dades de totes les persones per igual'],
        ['No respondre i dir «zero» aporten informació diferent.'],['Zero seria una resposta vàlida; una casella buida només indica que no se’n coneix el valor.'],'depurar')]
    ]),
    task('extreure-conclusio-justificada',2,[
      ['distingir-mostral-i-poblacional',()=>{const n=rand(45,55),k=n-rand(9,15);return pick(`D’una classe de ${n} alumnes, ${k} indiquen que venen a peu. No s’ha preguntat a cap altra classe. Quina conclusió es pot afirmar amb les dades?`,
        'En aquesta classe, la majoria dels alumnes diuen que venen a peu',['A tot l’institut hi ha la mateixa proporció exacta','Cap alumne de cap altre curs ve a peu','Caminar causa millors resultats acadèmics'],
        ['Separa què indiquen les dades de la classe i què no poden dir sobre altres grups.'],['La quantitat observada és més de la meitat. No hi ha dades dels altres cursos per afirmar el mateix de tot el centre.'],'inferir');}],
      ['diferenciar-estimacio-de-resultat-exacte',()=>{const p=rand(56,74);return pick(`Una mostra representativa estima que el ${p}% del municipi reutilitza bosses. Quina frase respecta la informació que tenim?`,
        `Les dades suggereixen que aproximadament un ${p}% del municipi reutilitza bosses`,[`S’ha establert que exactament el ${p}% de tots els habitants reutilitza bosses`,'El percentatge és necessàriament igual a tots els barris','La mostra demostra quantes bosses s’han estalviat al llarg de tot l’any'],
        ['Una mostra pot suggerir una estimació, però no és un recompte complet de la població.'],['Amb una mostra representativa es pot estimar la proporció, però no afirmar que sigui el percentatge exacte de cada grup.'],'inferir');}],
      ['associacio-no-es-causa',()=>pick('En una enquesta, els alumnes que dormen més hores també declaren fer més activitat física. No s’ha fet cap experiment. Quina conclusió permet el resultat?',
        'En les dades observades, dormir més i declarar més activitat apareixen associats',['Fer esport sempre fa dormir exactament dues hores més','Dormir més és la causa demostrada de fer més activitat','Cap alumne que dorm poc fa activitat física'],
        ['L’enquesta observa una relació: no ha aïllat ni modificat cap factor.'],['Es pot descriure l’associació a les dades, però no afirmar que un factor causi l’altre.'],'inferir')]
    ]),
    task('estimar-proporcio-poblacional',2,[
      ['convertir-mostra-a-percentatge',()=>{const u=rand(5,9),n=20*u,p=rand(11,14),k=p*u,r=5*p;return item(
        `En una mostra representativa de <b>${n} alumnes</b>, <b>${k}</b> arriben a peu. Quin percentatge de la població suggereix la mostra?`,r,[100-r,k===r?p:k,100],['Divideix la quantitat favorable pel total i multiplica per 100.'],[`${k} ÷ ${n} × 100 = ${r}%. És una estimació del percentatge poblacional.`],'inferir',{unit:'percentatge'});}],
      ['projectar-recompte-poblacional',()=>{const n=20*rand(2,5),k=n*3/5,N=100*rand(3,8),r=N*3/5;return item(
        `En una mostra representativa de <b>${n} persones</b>, <b>${k}</b> reciclen. Si la població té ${N} persones, quantes estimem que hi reciclen?`,r,[k,N-r,N],['Mantén la mateixa proporció entre la mostra i la població.'],[`${k} de ${n} és el 60%. El 60% de ${N} és ${r} persones aproximadament.`],'inferir',{unit:'persones'});}],
      ['comparar-proporcions-no-recomptes',()=>{const m=rand(2,4),n=rand(6,7),a=20*m,b=20*n,x=13*m,y=10*n;return pick(
        `Dues mostres representatives de dos centres estimen l’ús del bus: A: ${x} de ${a}; B: ${y} de ${b}. Quin centre té la proporció estimada més alta?`,
        'Centre A',['Centre B','Tenen la mateixa proporció estimada','No es poden comparar proporcions amb mides de mostra diferents'],
        ['Converteix les dades dels dos centres en percentatges i compara’ls.'],[`Centre A: ${x} ÷ ${a} = 65%. Centre B: ${y} ÷ ${b} = 50%. Encara que B tingui més respostes favorables, la proporció de la mostra és més alta a A.`],'inferir',{aliases:['Centre A','L A','A centre']});}]
    ])
  ];
  root.MIEstocMasteryRecollida=Object.freeze({key,tasks,create:()=>root.MIPracticeMastery.create(tasks,{key}),restart:()=>{
    root.MIPracticeMastery.clear(key);return root.MIPracticeMastery.create(tasks,{key});
  }});
})(window);
