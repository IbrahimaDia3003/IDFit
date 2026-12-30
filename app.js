const workouts={
"Upper A":{day:"Lundi",meta:"Haut du corps",items:[
{name:"Pompes",sets:4,reps:"10–20",rest:90,equipment:"Poids du corps",art:"push",sec:35},
{name:"Rowing élastique",sets:4,reps:"12–20",rest:90,equipment:"Élastique 10 kg",art:"row",sec:35},
{name:"Pompes pike",sets:3,reps:"8–12",rest:90,equipment:"Poids du corps",art:"pike",sec:35},
{name:"Élévations latérales",sets:3,reps:"12–20",rest:60,equipment:"Haltère 5 kg",art:"raise",sec:35},
{name:"Curl biceps",sets:3,reps:"12–20",rest:60,equipment:"Élastique 10 kg",art:"curl",sec:35},
{name:"Extension triceps",sets:3,reps:"12–20",rest:60,equipment:"Haltère 5 kg",art:"triceps",sec:35}]},
"Lower A":{day:"Mardi",meta:"Bas du corps",items:[
{name:"Squat goblet",sets:4,reps:"15–20",rest:90,equipment:"Haltère 5 kg",art:"squat",sec:40},
{name:"Fentes bulgares",sets:3,reps:"10–15 / jambe",rest:90,equipment:"Poids du corps ou haltère",art:"lunge",sec:45},
{name:"Soulevé de terre roumain",sets:3,reps:"12–15",rest:90,equipment:"Haltère 5 kg",art:"hinge",sec:40},
{name:"Pont fessier",sets:3,reps:"15–20",rest:60,equipment:"Poids du corps",art:"bridge",sec:35},
{name:"Mollets debout",sets:4,reps:"20–25",rest:60,equipment:"Poids du corps",art:"calf",sec:35},
{name:"Relevés de jambes",sets:3,reps:"12–15",rest:60,equipment:"Poids du corps",art:"legraise",sec:35},
{name:"Gainage planche",sets:3,reps:"40–60 s",rest:60,equipment:"Poids du corps",art:"plank",sec:50}]},
"Upper B":{day:"Jeudi",meta:"Haut du corps",items:[
{name:"Rowing un bras",sets:4,reps:"15–20 / bras",rest:90,equipment:"Haltère 5 kg",art:"row",sec:40},
{name:"Rowing serré",sets:3,reps:"12–20",rest:90,equipment:"Élastique 10 kg",art:"row",sec:35},
{name:"Pompes prise serrée",sets:3,reps:"8–15",rest:90,equipment:"Poids du corps",art:"push",sec:35},
{name:"Face pull",sets:3,reps:"15–20",rest:60,equipment:"Élastique 10 kg",art:"facepull",sec:35},
{name:"Curl marteau",sets:3,reps:"12–20",rest:60,equipment:"Haltère 5 kg",art:"curl",sec:35},
{name:"Extension triceps",sets:3,reps:"12–20",rest:60,equipment:"Élastique 10 kg",art:"triceps",sec:35},
{name:"Oiseau inversé",sets:2,reps:"15–20",rest:60,equipment:"Haltère ou élastique",art:"reversefly",sec:35}]},
"Lower B":{day:"Vendredi",meta:"Bas du corps",items:[
{name:"Fentes arrière",sets:3,reps:"12–15 / jambe",rest:90,equipment:"Poids du corps ou haltère",art:"lunge",sec:45},
{name:"Squat tempo",sets:3,reps:"15",rest:90,equipment:"Poids du corps",art:"squat",sec:45},
{name:"Soulevé de terre une jambe",sets:3,reps:"12 / jambe",rest:90,equipment:"Haltère 5 kg",art:"hinge",sec:45},
{name:"Pont fessier une jambe",sets:3,reps:"12–15 / jambe",rest:60,equipment:"Poids du corps",art:"bridge",sec:40},
{name:"Mollets une jambe",sets:3,reps:"15–20 / jambe",rest:60,equipment:"Poids du corps",art:"calf",sec:35},
{name:"Crunch",sets:3,reps:"15–20",rest:60,equipment:"Poids du corps",art:"crunch",sec:35},
{name:"Gainage latéral",sets:3,reps:"30–45 s / côté",rest:60,equipment:"Poids du corps",art:"sideplank",sec:45}]}
};
const days=[["Lun","Upper A"],["Mar","Lower A"],["Mer","Repos"],["Jeu","Upper B"],["Ven","Lower B"],["Sam","Repos"],["Dim","Repos"]];

const exerciseGuides={
"Pompes":{start:"Mains au sol légèrement plus larges que les épaules, corps aligné de la tête aux talons.",move:"Plie les coudes pour rapprocher la poitrine du sol, puis pousse pour revenir.",breath:"Inspire en descendant, expire en poussant.",focus:"Garde les abdos serrés et les coudes orientés à environ 30–45° du buste.",mistake:"Évite de creuser le bas du dos ou de laisser tomber la tête."},
"Rowing élastique":{start:"Assis ou debout, élastique sécurisé devant toi, bras tendus et dos neutre.",move:"Tire les coudes vers les hanches en rapprochant les omoplates, puis reviens lentement.",breath:"Expire en tirant, inspire au retour.",focus:"Garde les épaules basses et le buste immobile.",mistake:"Ne balance pas le tronc et ne hausse pas les épaules."},
"Pompes pike":{start:"Mains au sol, hanches hautes en forme de V inversé, tête entre les bras.",move:"Plie les coudes pour descendre la tête vers le sol, puis repousse.",breath:"Inspire en descendant, expire en repoussant.",focus:"Dirige les coudes légèrement vers l'arrière et garde les hanches hautes.",mistake:"Ne transforme pas le mouvement en pompe classique."},
"Élévations latérales":{start:"Debout, haltère dans une main ou une charge adaptée dans chaque main, bras près du corps.",move:"Lève les bras sur les côtés jusqu'à hauteur des épaules, puis redescends lentement.",breath:"Expire en levant, inspire en descendant.",focus:"Garde les coudes légèrement fléchis et le poignet neutre.",mistake:"Ne donne pas d'élan avec le dos. Avec un seul haltère, alterne les côtés."},
"Curl biceps":{start:"Debout, bras près du corps, élastique sous les pieds et paumes vers l'avant.",move:"Plie les coudes pour rapprocher les mains des épaules, puis tends lentement.",breath:"Expire en montant, inspire en descendant.",focus:"Garde les coudes proches du buste.",mistake:"Ne balance pas les épaules et ne cambre pas le dos."},
"Extension triceps":{start:"Tiens l'haltère à deux mains au-dessus de la tête, coudes dirigés vers l'avant.",move:"Plie les coudes pour descendre l'haltère derrière la tête, puis tends les bras.",breath:"Inspire en descendant, expire en tendant.",focus:"Garde les bras près des oreilles et le ventre gainé.",mistake:"Ne laisse pas les coudes s'ouvrir excessivement."},
"Squat goblet":{start:"Pieds environ largeur d'épaules, haltère tenu contre la poitrine.",move:"Pousse les hanches vers l'arrière et plie les genoux, puis pousse le sol pour remonter.",breath:"Inspire en descendant, expire en remontant.",focus:"Garde les talons au sol et les genoux dans l'axe des pieds.",mistake:"Évite d'arrondir le dos ou de laisser les genoux rentrer."},
"Fentes bulgares":{start:"Pied arrière posé sur un support stable, pied avant suffisamment avancé.",move:"Descends verticalement en pliant les deux genoux, puis pousse avec le pied avant.",breath:"Inspire en descendant, expire en remontant.",focus:"Garde le bassin face à l'avant et le genou avant aligné avec le pied.",mistake:"Ne place pas le pied avant trop près du support."},
"Soulevé de terre roumain":{start:"Debout, haltère devant les cuisses, genoux légèrement fléchis.",move:"Recule les hanches et fais glisser la charge le long des jambes, puis redresse-toi.",breath:"Inspire en descendant, expire en remontant.",focus:"Dos neutre, charge proche du corps, mouvement initié par les hanches.",mistake:"Ne transforme pas le mouvement en squat et n'arrondis pas le dos."},
"Pont fessier":{start:"Allongé sur le dos, genoux pliés, pieds au sol près des fessiers.",move:"Pousse dans les talons pour soulever le bassin, serre les fessiers, puis redescends.",breath:"Expire en montant, inspire en descendant.",focus:"Garde les côtes basses et termine sans cambrer.",mistake:"Ne pousse pas avec le bas du dos."},
"Mollets debout":{start:"Debout, pieds parallèles, appui léger sur un mur si nécessaire.",move:"Monte sur la pointe des pieds, marque une pause, puis descends sous contrôle.",breath:"Expire en montant, inspire en descendant.",focus:"Garde les chevilles dans l'axe et utilise toute l'amplitude confortable.",mistake:"Évite les rebonds rapides."},
"Relevés de jambes":{start:"Allongé sur le dos, jambes tendues ou légèrement fléchies, lombaires contrôlées.",move:"Lève les jambes sans élan, puis redescends lentement sans perdre le contrôle du bassin.",breath:"Expire en levant, inspire en descendant.",focus:"Contracte les abdominaux et garde le bas du dos stable.",mistake:"Ne laisse pas les lombaires se creuser."},
"Gainage planche":{start:"Avant-bras au sol, coudes sous les épaules, jambes tendues.",move:"Maintiens une ligne droite de la tête aux talons sans bouger.",breath:"Respire lentement et régulièrement.",focus:"Serre les abdominaux et les fessiers.",mistake:"Ne laisse ni le bassin tomber ni les fesses monter."},
"Rowing un bras":{start:"Une main en appui sur un support stable, dos neutre, haltère dans l'autre main.",move:"Tire l'haltère vers la hanche en gardant le coude près du corps, puis redescends.",breath:"Expire en tirant, inspire au retour.",focus:"Garde les épaules parallèles au sol et le tronc immobile.",mistake:"Ne tourne pas le buste pour soulever la charge."},
"Rowing serré":{start:"Élastique sécurisé devant toi, bras tendus, mains rapprochées.",move:"Ramène les coudes près du corps vers l'arrière, puis tends les bras lentement.",breath:"Expire en tirant, inspire au retour.",focus:"Garde les épaules basses et serre les omoplates.",mistake:"Ne compense pas avec une bascule du buste."},
"Pompes prise serrée":{start:"Position de pompe, mains un peu moins larges que les épaules sans coller les poignets.",move:"Descends en gardant les coudes près du corps, puis repousse le sol.",breath:"Inspire en descendant, expire en poussant.",focus:"Garde le corps aligné et les poignets confortables.",mistake:"Ne force pas une prise trop étroite si les poignets sont gênés."},
"Face pull":{start:"Élastique fixé à hauteur du visage, bras tendus et posture stable.",move:"Tire l'élastique vers le visage en écartant les mains et les coudes.",breath:"Expire en tirant, inspire au retour.",focus:"Garde les épaules basses et contrôle le retour.",mistake:"Ne cambre pas le dos et ne tire pas vers la poitrine."},
"Curl marteau":{start:"Debout, haltère tenu le long du corps, paume tournée vers l'intérieur.",move:"Plie le coude sans tourner le poignet, puis redescends lentement.",breath:"Expire en montant, inspire en descendant.",focus:"Garde le coude fixe près du buste.",mistake:"Ne balance pas le corps."},
"Oiseau inversé":{start:"Buste incliné avec dos neutre, haltères légers ou élastique, bras sous les épaules.",move:"Ouvre les bras sur les côtés en rapprochant les omoplates, puis reviens lentement.",breath:"Expire en ouvrant, inspire au retour.",focus:"Garde une légère flexion des coudes et le cou détendu.",mistake:"N'arrondis pas le dos et n'utilise pas d'élan."},
"Fentes arrière":{start:"Debout, pieds largeur du bassin, buste droit.",move:"Fais un pas vers l'arrière, descends les deux genoux, puis reviens en poussant le pied avant.",breath:"Inspire en reculant, expire en revenant.",focus:"Garde le poids surtout sur le pied avant et le bassin stable.",mistake:"Évite de perdre l'équilibre ou de laisser le genou avant rentrer."},
"Squat tempo":{start:"Pieds largeur d'épaules, poids réparti sur tout le pied.",move:"Descends lentement sur trois secondes, marque une courte pause, puis remonte avec contrôle.",breath:"Inspire pendant la descente, expire en remontant.",focus:"Garde les genoux dans l'axe des orteils.",mistake:"Ne rebondis pas en bas et ne relâche pas le tronc."},
"Soulevé de terre une jambe":{start:"Debout sur une jambe, haltère dans la main opposée ou du même côté selon équilibre.",move:"Bascule le buste vers l'avant en envoyant la jambe libre vers l'arrière, puis redresse-toi.",breath:"Inspire en basculant, expire en revenant.",focus:"Garde les hanches face au sol et le dos neutre.",mistake:"Ne tourne pas le bassin et ne cherche pas à descendre plus bas que ta mobilité."},
"Pont fessier une jambe":{start:"Allongé sur le dos, un pied au sol, l'autre jambe levée.",move:"Pousse dans le talon au sol pour monter le bassin, puis redescends lentement.",breath:"Expire en montant, inspire en descendant.",focus:"Garde le bassin horizontal et serre le fessier de la jambe d'appui.",mistake:"Ne laisse pas le bassin pivoter ou le dos se cambrer."},
"Mollets une jambe":{start:"Debout sur un pied, main en appui léger pour l'équilibre.",move:"Monte sur la pointe du pied, marque une pause, puis redescends lentement.",breath:"Expire en montant, inspire en descendant.",focus:"Garde la cheville stable et le genou déverrouillé.",mistake:"Ne rebondis pas et ne laisse pas la cheville s'effondrer."},
"Crunch":{start:"Allongé sur le dos, genoux pliés, pieds au sol, mains croisées sur la poitrine.",move:"Enroule doucement les épaules vers le bassin, puis redescends sans tirer sur la nuque.",breath:"Expire en montant, inspire en redescendant.",focus:"Rapproche les côtes du bassin avec une petite amplitude.",mistake:"Ne tire pas la tête avec les mains."},
"Gainage latéral":{start:"Allongé sur le côté, coude sous l'épaule, jambes tendues ou genoux fléchis.",move:"Soulève le bassin pour aligner épaules, hanches et jambes, puis maintiens.",breath:"Respire lentement sans bloquer la respiration.",focus:"Pousse le sol avec l'avant-bras et garde les hanches empilées.",mistake:"Ne laisse pas le bassin s'affaisser ni l'épaule se rapprocher de l'oreille."}
};
function guideFor(name){return exerciseGuides[name]||{start:"Adopte une posture stable et confortable avant de commencer.",move:"Effectue chaque répétition lentement, avec une amplitude maîtrisée.",breath:"Respire sans bloquer l'air.",focus:"Privilégie le contrôle et l'alignement.",mistake:"Évite les mouvements brusques et les compensations."};}


const exerciseSprites={
"Rowing élastique":[1,0],"Pompes pike":[2,0],"Élévations latérales":[3,0],
"Curl biceps":[0,1],"Extension triceps":[1,1],"Squat goblet":[2,1],
"Fentes bulgares":[3,1],"Soulevé de terre roumain":[0,2],"Pont fessier":[1,2],
"Mollets debout":[2,2],"Relevés de jambes":[3,2],"Gainage planche":[0,3],
"Rowing un bras":[1,3],"Rowing serré":[1,0],"Face pull":[2,3],
"Curl marteau":[0,1],"Oiseau inversé":[3,0],"Fentes arrière":[3,1],
"Squat tempo":[2,1],"Soulevé de terre une jambe":[0,2],
"Pont fessier une jambe":[1,2],"Mollets une jambe":[2,2],
"Crunch":[3,2],"Gainage latéral":[0,3]
};
const approximateExerciseVisuals=new Set(["Rowing élastique","Rowing serré","Pompes prise serrée","Face pull","Curl marteau","Oiseau inversé","Fentes arrière","Soulevé de terre une jambe","Pont fessier une jambe","Mollets une jambe","Crunch","Gainage latéral"]);\nfunction exerciseVisual(name){
 if(name==="Pompes"||name==="Pompes prise serrée")return {kind:"photo",src:"./assets/exercises/push-up-two-poses.webp"};
 const cell=exerciseSprites[name]||[0,0];
 return {kind:"atlas",x:cell[0],y:cell[1]};
}
function applyExerciseVisual(node,name){
 const visual=exerciseVisual(name);
 node.setAttribute("role","img");
 node.setAttribute("aria-label","Illustration de référence : "+name);
 if(visual.kind==="photo"){
  node.style.backgroundImage="url('"+visual.src+"')";
  node.style.backgroundSize="cover";
  node.style.backgroundPosition="center";
 }else{
  node.style.backgroundImage="url('./assets/exercises/exercise-atlas.webp')";
  node.style.backgroundSize="400% 400%";
  node.style.backgroundPosition=(visual.x*100/3)+"% "+(visual.y*100/3)+"%";
 }
}
function openExerciseDetail(item){
 const guide=guideFor(item.name), visual=exerciseVisual(item.name);
 const page=document.querySelector("#exerciseDetail");
 const visualStyle=visual.kind==="photo"
  ? "background-image:url('"+visual.src+"');background-size:contain;background-position:center;background-repeat:no-repeat;"
  : "background-image:url('./assets/exercises/exercise-atlas.webp');background-size:400% 400%;background-position:"+(visual.x*100/3)+"% "+(visual.y*100/3)+"%;";
 page.innerHTML=`
 <div class="detail-shell">
  <header class="detail-header"><button class="detail-back" type="button" aria-label="Retour à la séance">← Retour</button><span class="eyebrow">FICHE EXERCICE</span></header>
  <div class="detail-content">
   <p class="eyebrow">DÉMONSTRATION VISUELLE</p><h1>${item.name}</h1>
   <p class="detail-subtitle">${item.sets} séries · ${item.reps} répétitions · repos ${item.rest} s</p>
   <figure class="detail-visual ${visual.kind}" style="${visualStyle}" role="img" aria-label="Illustration de ${item.name}"><figcaption>${visual.kind==="photo"?"Position de départ → position basse":(approximateExerciseVisuals.has(item.name)?"Illustration indicative — suis les consignes":"Illustration du mouvement")}</figcaption></figure>
   <div class="detail-facts"><div><small>MATÉRIEL</small><b>${item.equipment}</b></div><div><small>VOLUME</small><b>${item.sets} × ${item.reps}</b></div><div><small>RÉCUPÉRATION</small><b>${item.rest} secondes</b></div></div>
   <section class="detail-section"><h2>Comment réaliser l'exercice</h2><div class="detail-step"><b>1. Position de départ</b><p>${guide.start}</p></div><div class="detail-step"><b>2. Exécution du mouvement</b><p>${guide.move}</p></div></section>
   <section class="detail-section"><h2>Respiration</h2><p>${guide.breath}</p></section>
   <section class="detail-section"><h2>Point technique</h2><p>${guide.focus}</p></section>
   <section class="detail-section detail-warning"><h2>Erreurs à éviter</h2><p>${guide.mistake}</p></section>
   <p class="detail-credit">Illustrations originales préparées pour IDFit.</p>
  </div>
 </div>`;
 page.hidden=false;document.body.classList.add("detail-open");
 page.querySelector(".detail-back").addEventListener("click",closeExerciseDetail);
 page.scrollTop=0;
}
function closeExerciseDetail(){const page=document.querySelector("#exerciseDetail");page.hidden=true;page.innerHTML="";document.body.classList.remove("detail-open")}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeExerciseDetail()});

let current="Upper A";
const saved=JSON.parse(localStorage.getItem("idfit-progress")||"{}");
const week=document.querySelector("#week"),list=document.querySelector("#exercises");
function svgArt(type,name){
const P=(head,neck,sh,elL,handL,elR,handR,hip,kneeL,footL,kneeR,footR)=>({head,neck,sh,elL,handL,elR,handR,hip,kneeL,footL,kneeR,footR});
const poses={
push:[P([18,39],[25,44],[30,46],[39,48],[48,49],[39,54],[48,55],[58,57],[74,65],[89,67],[75,72],[91,74]),P([18,48],[25,51],[30,52],[36,60],[46,64],[36,66],[46,70],[58,57],[74,65],[89,67],[75,72],[91,74])],
row:[P([35,20],[40,29],[42,34],[53,39],[65,43],[55,34],[68,37],[58,58],[67,78],[71,99],[82,75],[90,98]),P([35,20],[40,29],[42,34],[49,48],[54,56],[52,42],[58,49],[58,58],[67,78],[71,99],[82,75],[90,98])],
pike:[P([50,56],[50,61],[50,65],[41,73],[34,82],[59,73],[66,82],[50,42],[32,29],[19,29],[69,29],[82,29]),P([50,68],[50,72],[50,76],[41,80],[34,88],[59,80],[66,88],[50,42],[32,29],[19,29],[69,29],[82,29])],
raise:[P([50,18],[50,29],[50,34],[43,46],[42,58],[57,46],[58,58],[50,61],[43,81],[39,102],[57,81],[61,102]),P([50,18],[50,29],[50,34],[32,32],[20,27],[68,32],[80,27],[50,61],[43,81],[39,102],[57,81],[61,102])],
curl:[P([50,18],[50,29],[50,34],[40,47],[39,62],[60,47],[61,62],[50,61],[43,81],[39,102],[57,81],[61,102]),P([50,18],[50,29],[50,34],[39,36],[43,24],[61,36],[57,24],[50,61],[43,81],[39,102],[57,81],[61,102])],
triceps:[P([50,18],[50,29],[50,34],[40,23],[42,10],[60,23],[58,10],[50,61],[43,81],[39,102],[57,81],[61,102]),P([50,18],[50,29],[50,34],[43,25],[56,40],[57,25],[44,40],[50,61],[43,81],[39,102],[57,81],[61,102])],
squat:[P([50,18],[50,29],[50,34],[39,44],[31,48],[61,44],[69,48],[50,61],[42,81],[39,102],[58,81],[61,102]),P([50,23],[50,34],[50,39],[38,49],[30,54],[62,49],[70,54],[50,68],[35,76],[25,96],[65,76],[75,96])],
lunge:[P([50,18],[50,29],[50,34],[39,44],[31,48],[61,44],[69,48],[50,61],[38,80],[34,102],[66,79],[83,98]),P([50,25],[50,36],[50,41],[39,51],[31,56],[61,51],[69,56],[50,69],[34,81],[25,99],[68,76],[86,90])],
hinge:[P([50,18],[50,29],[50,34],[39,45],[35,57],[61,45],[65,57],[50,61],[43,81],[39,102],[57,81],[61,102]),P([35,31],[42,39],[44,43],[34,52],[28,63],[54,49],[59,59],[65,58],[54,79],[47,100],[77,76],[86,96])],
bridge:[P([17,82],[28,79],[34,77],[31,68],[25,62],[44,68],[49,62],[59,76],[70,65],[85,65],[74,65],[89,65]),P([17,82],[28,79],[34,77],[31,68],[25,62],[44,68],[49,62],[59,52],[70,65],[85,65],[74,65],[89,65])],
calf:[P([50,18],[50,29],[50,34],[39,44],[31,48],[61,44],[69,48],[50,61],[43,81],[39,102],[57,81],[61,102]),P([50,12],[50,24],[50,29],[39,40],[31,44],[61,40],[69,44],[50,56],[43,79],[39,102],[57,79],[61,102])],
legraise:[P([16,82],[27,79],[34,77],[31,69],[25,64],[44,69],[49,64],[59,76],[70,79],[84,79],[72,40],[76,17]),P([16,82],[27,79],[34,77],[31,69],[25,64],[44,69],[49,64],[59,76],[70,42],[73,17],[72,40],[76,17])],
plank:[P([17,56],[27,57],[34,58],[39,65],[42,73],[48,65],[51,73],[62,61],[76,68],[91,70],[77,73],[93,75]),P([17,56],[27,57],[34,58],[39,65],[42,73],[48,65],[51,73],[62,61],[76,68],[91,70],[77,73],[93,75])],
facepull:[P([50,18],[50,29],[50,34],[39,43],[29,48],[61,43],[71,48],[50,61],[43,81],[39,102],[57,81],[61,102]),P([50,18],[50,29],[50,34],[42,31],[48,23],[58,31],[52,23],[50,61],[43,81],[39,102],[57,81],[61,102])],
reversefly:[P([50,24],[50,34],[50,39],[42,51],[41,63],[58,51],[59,63],[50,64],[43,83],[39,102],[57,83],[61,102]),P([50,24],[50,34],[50,39],[26,37],[14,31],[74,37],[86,31],[50,64],[43,83],[39,102],[57,83],[61,102])],
crunch:[P([18,78],[29,75],[35,73],[31,66],[25,61],[45,66],[50,61],[60,76],[71,81],[86,81],[72,81],[88,81]),P([27,60],[35,57],[41,55],[35,49],[30,43],[49,49],[54,43],[60,76],[71,81],[86,81],[72,81],[88,81])],
sideplank:[P([17,80],[27,75],[34,72],[31,64],[26,58],[44,64],[49,58],[59,75],[70,83],[82,88],[72,91],[85,98]),P([17,80],[27,75],[34,72],[31,64],[26,58],[44,64],[49,58],[59,54],[70,62],[82,67],[72,70],[85,77])]
};
let pair=(poses[type]||poses.push).map(p=>({...p}));
if(name==="Soulevé de terre une jambe"){
 pair[0]={...pair[0],kneeR:[76,72],footR:[83,58]};
 pair[1]={...pair[1],kneeR:[82,62],footR:[96,43]};
}
if(name==="Pont fessier une jambe"){
 pair[0]={...pair[0],kneeR:[76,52],footR:[84,39]};
 pair[1]={...pair[1],kneeR:[77,35],footR:[88,22]};
}
if(name==="Mollets une jambe"){
 pair[0]={...pair[0],kneeR:[64,70],footR:[76,59]};
 pair[1]={...pair[1],kneeR:[64,68],footR:[76,57]};
}
if(name==="Fentes arrière"){
 pair[0]={...pair[0],kneeL:[66,79],footL:[83,98],kneeR:[38,80],footR:[34,102]};
 pair[1]={...pair[1],kneeL:[68,76],footL:[86,90],kneeR:[34,81],footR:[25,99]};
}
const drawPose=(v)=>{
const head=v.head,neck=v.neck,sh=v.sh,elL=v.elL,handL=v.handL,elR=v.elR,handR=v.handR,hip=v.hip,kneeL=v.kneeL,footL=v.footL,kneeR=v.kneeR,footR=v.footR;
const pt=a=>a[0]+","+a[1];
const seg=(a,b,w)=>'<path d="M'+pt(a)+' L'+pt(b)+'" stroke="#d7e2df" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>';
const joint=a=>'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="3.2" fill="#b7f34b"/>';
let s=seg(neck,hip,11);
s+='<path d="M'+(sh[0]-5)+' '+sh[1]+' Q'+sh[0]+' '+(sh[1]-4)+' '+(sh[0]+5)+' '+sh[1]+' L'+(hip[0]+7)+' '+(hip[1]-1)+' Q'+hip[0]+' '+(hip[1]+5)+' '+(hip[0]-7)+' '+(hip[1]-1)+' Z" fill="#8ca8a3" stroke="#d7e2df" stroke-width="1.5"/>';
s+=seg(sh,elL,7)+seg(elL,handL,6)+seg(sh,elR,7)+seg(elR,handR,6);
s+=seg(hip,kneeL,8)+seg(kneeL,footL,7)+seg(hip,kneeR,8)+seg(kneeR,footR,7);
s+='<circle cx="'+head[0]+'" cy="'+head[1]+'" r="6.8" fill="#e6b99a" stroke="#fff0e5" stroke-width="1.2"/>';
[sh,elL,elR,hip,kneeL,kneeR].forEach(a=>s+=joint(a));
s+='<path d="M'+(footL[0]-5)+' '+footL[1]+'h12 M'+(footR[0]-5)+' '+footR[1]+'h12" stroke="#d7e2df" stroke-width="4" stroke-linecap="round"/>';
if(type==="bridge"||type==="legraise"||type==="crunch") s+='<path d="M8 91h88" stroke="#718083" stroke-width="2" stroke-linecap="round"/>';
if(type==="push"||type==="plank"||type==="pike") s+='<path d="M7 91h90" stroke="#718083" stroke-width="2" stroke-linecap="round"/>';
if(type==="hinge"||type==="row"||type==="curl"||type==="raise"||type==="triceps"||type==="squat") s+='<rect x="78" y="14" width="9" height="3" rx="1.5" fill="#b7f34b" opacity=".85"/>';
if(name==="Rowing un bras") s+='<path d="M'+pt(handL)+'l-7 4m-2-4l2 4" stroke="#b7f34b" stroke-width="2"/>';
if(name==="Pompes prise serrée") s+='<path d="M44 52h12" stroke="#b7f34b" stroke-width="2.5" stroke-linecap="round"/>';
if(name==="Squat goblet") s+='<rect x="44" y="42" width="12" height="13" rx="3" fill="#b7f34b" stroke="#26321d"/>';
if(name==="Squat tempo") s+='<text x="82" y="18" fill="#b7f34b" font-size="8" font-weight="700">3 s</text>';
return s;
};
const panel=(pose,index)=>{
const label=index===0?"DÉPART":(type==="plank"||type==="sideplank"?"MAINTIEN":"MOUVEMENT");
return '<g transform="translate('+(index*150+8)+' 23)"><rect width="134" height="126" rx="12" fill="#1b2427" stroke="#405052"/><text x="67" y="15" text-anchor="middle" fill="#c8d2d0" font-size="9" font-weight="800" letter-spacing=".8">'+label+'</text><g transform="translate(8 18) scale(1.16 1.03)">'+drawPose(pose)+'</g></g>';
};
const arrow='<path d="M143 82h12m-5-5l5 5-5 5" stroke="#b7f34b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 157" role="img" aria-label="Démonstration originale de '+name+': position de départ et position du mouvement"><rect width="300" height="157" rx="14" fill="#111719"/>'+panel(pair[0],0)+arrow+panel(pair[1],1)+'</svg>';
}
function estimate(data){
const sets=data.items.reduce((n,x)=>n+x.sets,0);
const work=data.items.reduce((n,x)=>n+x.sets*x.sec,0);
const rest=data.items.reduce((n,x)=>n+(x.sets-1)*x.rest,0);
const transition=Math.max(0,data.items.length-1)*30;
const warmup=7*60,cooldown=4*60;
const total=warmup+work+rest+transition+cooldown;
return {sets,work,rest,transition,warmup,cooldown,total};
}
function mins(s){return Math.round(s/60)+" min"}
function render(){
week.innerHTML="";
days.forEach(([d,w])=>{const b=document.createElement("button");b.className="day"+(w===current?" active":"");b.innerHTML=`<b>${d}</b><small>${w==="Repos"?"Repos":w.replace(" ","<br>")}</small>`;b.onclick=()=>{if(w!=="Repos"){current=w;render()}};week.append(b)});
const data=workouts[current],t=estimate(data);
document.querySelector("#workoutTitle").textContent=current;
document.querySelector("#workoutMeta").textContent=data.day+" · "+data.meta;
document.querySelector("#sessionSummary").innerHTML=`<div class="summary-tile"><strong>${mins(t.total)}</strong><small>Durée estimée</small></div><div class="summary-tile"><strong>${t.sets}</strong><small>Séries au total</small></div><div class="summary-tile"><strong>${mins(t.rest)}</strong><small>Repos entre séries</small></div>`;
const parts=[["Échauffement",t.warmup],["Exécution",t.work],["Repos entre séries",t.rest],["Transitions",t.transition],["Retour au calme",t.cooldown]];
document.querySelector("#timeBreakdown").innerHTML="<h3>Répartition du temps</h3>"+parts.map(([label,sec])=>`<div class="time-row"><span>${label}</span><div class="time-track"><span style="width:${Math.max(2,sec/t.total*100)}%"></span></div><b>${mins(sec)}</b></div>`).join("")+`<p class="muted" style="font-size:10px;margin:12px 0 0">Estimation indicative : elle varie selon ton rythme, les répétitions et les transitions.</p>`;
list.innerHTML="";
data.items.forEach((item,i)=>{
const key=current+"-"+i;
const label=document.createElement("div");label.className="exercise"+(saved[key]?" done":"");
const input=document.createElement("input");input.type="checkbox";input.checked=!!saved[key];
input.onchange=()=>{saved[key]=input.checked;localStorage.setItem("idfit-progress",JSON.stringify(saved));render()};
const art=document.createElement("div");art.className="exercise-art";applyExerciseVisual(art,item.name);
const body=document.createElement("div");body.className="exercise-info";
const top=document.createElement("div");top.className="exercise-top";
const h=document.createElement("h3");h.textContent=item.name;
const rest=document.createElement("span");rest.className="rest-chip";rest.textContent="Repos "+item.rest+" s";top.append(h,rest);
const p=document.createElement("p");p.textContent=item.sets+" séries × "+item.reps+" répétitions";
const meta=document.createElement("div");meta.className="exercise-meta";
[item.equipment,"≈ "+Math.round(item.sets*item.sec/60*10)/10+" min de travail"].forEach(v=>{const s=document.createElement("span");s.textContent=v;meta.append(s)});
body.append(top,p,meta);
const guide=guideFor(item.name);
const details=document.createElement("details");details.className="exercise-guide";
details.innerHTML=`<summary>Voir la démonstration guidée</summary><div class="guide-grid"><div><b>1 · Position de départ</b><p>${guide.start}</p></div><div><b>2 · Mouvement</b><p>${guide.move}</p></div><div><b>Respiration</b><p>${guide.breath}</p></div><div><b>Point technique</b><p>${guide.focus}</p></div><div class="guide-warning"><b>À éviter</b><p>${guide.mistake}</p></div></div>`;
body.append(details);const openBtn=document.createElement("button");openBtn.type="button";openBtn.className="open-detail";openBtn.textContent="Ouvrir la fiche complète →";openBtn.onclick=()=>openExerciseDetail(item);body.append(openBtn);label.append(input,art,body);list.append(label);
});
const count=data.items.filter((_,i)=>saved[current+"-"+i]).length;
document.querySelector("#progressText").textContent=count+" / "+data.items.length;
document.querySelector("#progressBar").style.width=(count/data.items.length*100)+"%";
}
document.querySelector("#reset").onclick=()=>{workouts[current].items.forEach((_,i)=>delete saved[current+"-"+i]);localStorage.setItem("idfit-progress",JSON.stringify(saved));render()};
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker:",err)))}
