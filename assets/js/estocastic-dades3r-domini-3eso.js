(function(root){
  'use strict';
  const {task,bank,r,num,letter}=root.MIEstocastic3ESO.course('dades3r');
  const tasks=[
    task('identificar-poblacio-mostra-individu',1,'estudi',[
      ['poblacio',1,()=>letter('Es pregunta a 30 alumnes de 3r d’un institut sobre el transport per saber com hi arriba tot 3r. Quina és la població? A: tota la ciutat; B: els 30 enquestats; C: tots els alumnes de 3r de l’institut; D: els autobusos.','C','Identifica a qui volem aplicar la conclusió.','La població objectiu és tot l’alumnat de 3r del centre.')],
      ['mostra',2,()=>letter('Per estimar el temps de son de 2n d’ESO, s’enquesta una selecció de 50 alumnes. Quina és la mostra? A: tot 2n; B: els 50 seleccionats; C: les hores de son; D: cada centre del país.','B','La mostra és el conjunt que s’observa efectivament.','Les dades realment es recullen dels 50 alumnes.')],
      ['individu',3,()=>letter('Es pesa una selecció d’ampolles d’un lot. Què és un individu estadístic? A: una ampolla; B: una mesura en grams; C: tot el lot; D: la mitjana dels pesos.','A','És la unitat d’observació, no la dada mesurada.','Cada ampolla és una observació individual.')]
    ]),
    task('classificar-variables',1,'tipus',[
      ['qualitativa',4,()=>letter('Quina variable és qualitativa? A: massa; B: alçada; C: nombre de germans; D: grup sanguini.','D','Les variables qualitatives expressen categories.', 'El grup sanguini s’anota per categories.')],
      ['discreta',5,()=>letter('Quina variable és quantitativa discreta? A: talla de peus mesurada en cm; B: nombre de llibres a casa; C: temps d’arribada; D: color de la motxilla.','B','Busca un recompte de valors enters.', 'Els llibres es compten d’un en un.')],
      ['continua',6,()=>letter('Quina variable pot prendre valors intermedis arbitràriament fins? A: temperatura corporal; B: nombre d’aules; C: nombre de germans; D: codi del grup.','A','Una mesura contínua pot afinar-se tant com permeti l’instrument.', 'La temperatura és contínua.')]
    ]),
    task('distingir-codi-de-quantitat',1,'tipus',[
      ['numero-identificador',7,()=>letter('Les aules tenen identificadors 101, 102 i 103. Quin tipus de variable és el número d’aula si només serveix per identificar? A: contínua; B: discreta de mesura; C: qualitativa; D: hores acumulades.','C','Un número també pot servir només com a etiqueta.', 'No té sentit fer la mitjana dels identificadors per mesurar una quantitat.')],
      ['discernir-mesura-arrodonida',8,()=>letter('Les altures es registren arrodonides al cm. Quin tipus de variable és l’altura abans d’arrodonir? A: qualitativa; B: quantitativa contínua; C: discreta perquè tots els registres són enters; D: una categoria nominal.','B','Distingim la realitat mesurada de com l’anotem.', 'L’altura continua sent contínua; l’arrodoniment és una decisió de registre.')],
      ['ordinal',9,()=>letter('La satisfacció s’indica com baixa, mitjana o alta. Com es classifica? A: qualitativa ordenada; B: quantitativa contínua; C: recompte; D: percentatge.','A','Les categories tenen ordre però no diferències numèriques definides.', 'És una variable qualitativa ordinal.')]
    ]),
    task('dissenyar-mostreig',2,'mostra',[
      ['seleccio-aleatoria-per-grups',10,()=>letter('Vols estimar la lectura setmanal de tot un institut. Quina selecció sol ser més representativa? A: voluntaris del club de lectura; B: la primera classe del matí; C: només alumnat que fa servir la biblioteca; D: noms a l’atzar de diferents cursos.','D','L’accés a la mostra no ha de dependre del mateix hàbit que mesures.', 'Seleccionar a l’atzar entre cursos redueix l’exclusió de grups.')],
      ['estrats-proporcionals',11,()=>{const a=r(3,6),b=r(4,8);return num(`En un centre, ${a*20} alumnes són de 1r i ${b*20} de 2n. Prenem un 10% de cada curs. Quants de 1r entren a la mostra?`,2*a,[a,2*b,20*a],'Aplica el 10% només al grup demanat.',`${a*20}·0,10 = ${2*a}.`);}],
      ['marc-incomplet',12,()=>letter('Per enquestar totes les famílies, només s’usen els correus inscrits a una activitat extraescolar. Quin problema hi ha? A: el març no té prou dies; B: el marc deixa fora famílies no inscrites; C: totes passen a ser la població; D: una mostra ha de ser sempre igual de gran.','B','Revisa qui pot ser seleccionat abans de començar.', 'La llista d’extraescolars no cobreix la població objectiu.')]
    ]),
    task('detectar-biaix',2,'mostra',[
      ['voluntariat',10,()=>letter('Es publiquen comentaris voluntaris sobre el menjador. Quin grup pot aparèixer desproporcionadament? A: les persones amb opinions molt marcades; B: necessàriament tots els alumnes; C: només qui mai hi dina; D: cap grup, perquè Internet és aleatori.','A','Qui respon voluntàriament pot ser diferent de qui no ho fa.', 'Les opinions extremes sovint motiven més a participar.')],
      ['franja-horaria',11,()=>letter('Es pregunta per l’horari de la biblioteca només a qui hi va al matí. Quin biaix és més probable? A: no hi ha cap; B: hi sobren les respostes de tarda; C: s’infravaloren les necessitats dels usuaris de tarda; D: les hores no es poden estudiar.','C','Pensa en quins usuaris no poden aparèixer a la mostra.', 'No es recullen necessitats específiques de tarda.')],
      ['mostra-gran-esbiaixada',12,()=>letter('Hi ha 700 respostes però totes del mateix grup de nivell. Què no arregla el nombre elevat de respostes? A: el biaix de cobertura; B: el recompte de respostes; C: la longitud del formulari; D: la data.','A','La mida no substitueix la diversitat de la selecció.', 'Si alguns grups en queden fora, augmentar respostes del mateix grup no els incorpora.')]
    ]),
    task('limitar-generalitzacions',2,'abast',[
      ['conclusio-limitada',13,()=>letter('En una enquesta d’un únic centre, el 60% de la mostra va a peu. Quina conclusió és defensable sense altres dades? A: el 60% de tots els joves del país hi va a peu; B: el 60% de la mostra d’aquell estudi hi va a peu; C: tots els del centre hi van a peu; D: anar a peu causa bones notes.','B','Diferencia els resultats observats i la població que no s’ha estudiat.', 'La dada descriu la mostra, no tot el país.')],
      ['poblacio-canviada',13,()=>letter('Una mostra representativa de 3r serveix per inferir una preferència de 3r. Es pot extrapolar directament al professorat? A: sí, perquè són al mateix edifici; B: sí, si hi ha més de 30 respostes; C: no, és una altra població; D: sí, si el percentatge és parell.','C','Revisa qui formava la població de l’estudi.', 'El professorat no va formar part de la població mostrejada.')],
      ['percentatge-mostra-a-recompte',14,()=>{const a=r(2,7),n=20*r(2,4);return num(`El ${5*a}% dels ${n} enquestats tria l’opció A. Quants enquestats l’han triada?`,n*a/20,[5*a,n+a,n*(1-a/20)],'El percentatge s’aplica al total realment enquestat.',`${n}·${5*a}/100 = ${n*a/20}.`);}]
    ])
  ];
  root.MIEstocasticMasteryDades3r3ESO=bank(tasks);
})(window);
