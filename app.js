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

let current="Upper A";
const saved=JSON.parse(localStorage.getItem("idfit-progress")||"{}");
const week=document.querySelector("#week"),list=document.querySelector("#exercises");
function svgArt(type){
const poses={
push:["M18 67 L42 58 L70 58 L88 67","M42 58 L50 35 L62 35","M50 35 L35 20 L26 20","M62 35 L78 18 L88 18","M42 58 L32 76 L20 76","M70 58 L82 76 L94 76"],
row:["M26 28 L51 48 L76 43","M51 48 L47 73 L34 83","M51 48 L71 66 L84 78","M26 28 L17 50 L22 72","M76 43 L84 25 L93 25"],
pike:["M18 72 L48 38 L78 72","M48 38 L55 20 L68 20","M48 38 L28 19 L19 19","M18 72 L12 83 L25 83","M78 72 L88 83 L99 83"],
raise:["M50 29 L50 62","M50 40 L20 26 L12 15","M50 40 L80 26 L88 15","M50 62 L34 84 L27 84","M50 62 L66 84 L73 84"],
curl:["M50 28 L50 61","M50 42 L27 55 L23 38","M50 42 L73 55 L77 38","M50 61 L35 84 L28 84","M50 61 L65 84 L72 84"],
triceps:["M50 28 L50 60","M50 38 L33 23 L43 10","M50 38 L67 23 L57 10","M50 60 L35 84 L28 84","M50 60 L65 84 L72 84"],
squat:["M50 27 L50 48","M50 40 L28 50 L18 45","M50 40 L72 50 L82 45","M50 48 L31 63 L34 82","M50 48 L69 63 L66 82"],
lunge:["M50 27 L50 49","M50 39 L29 50 L19 44","M50 49 L28 64 L18 82","M50 49 L73 60 L87 82"],
hinge:["M50 28 L38 52 L64 60","M42 39 L23 52 L14 68","M44 40 L63 49 L83 48","M64 60 L48 79 L35 82","M64 60 L78 79 L91 82"],
bridge:["M17 70 L38 55 L64 55 L83 70","M38 55 L30 42 L20 42","M64 55 L76 42 L86 42","M17 70 L13 82 L26 82","M83 70 L89 82 L99 82"],
calf:["M50 28 L50 60","M50 40 L28 50 L20 43","M50 40 L72 50 L80 43","M50 60 L38 79 L28 79","M50 60 L62 77 L72 77"],
legraise:["M15 73 L43 64 L68 64","M43 64 L38 50 L26 50","M68 64 L84 38 L92 16","M68 64 L82 76 L94 76"],
plank:["M15 59 L42 49 L74 49 L91 59","M42 49 L32 32 L21 32","M74 49 L85 31 L94 31","M15 59 L10 76 L23 76","M91 59 L96 76 L84 76"],
facepull:["M50 28 L50 61","M50 40 L25 28 L14 28","M50 40 L75 28 L86 28","M50 61 L35 84 L28 84","M50 61 L65 84 L72 84"],
reversefly:["M50 31 L50 60","M50 42 L17 29 L8 20","M50 42 L83 29 L92 20","M50 60 L35 84 L28 84","M50 60 L65 84 L72 84"],
crunch:["M18 72 L43 60 L68 66","M43 60 L48 42 L60 37","M68 66 L86 78 L98 78","M18 72 L10 83 L24 83"],
sideplank:["M15 70 L47 56 L78 56","M47 56 L55 40 L65 40","M47 56 L38 40 L28 40","M15 70 L10 83 L22 83","M78 56 L91 42 L98 42"]
};
const lines=poses[type]||poses.push;
const arrows={push:"M84 56v-17m0 0l-5 6m5-6l5 6",row:"M83 30h-16m0 0l6-5m-6 5l6 5",pike:"M84 68V48m0 0l-5 6m5-6l5 6",raise:"M82 55l10-17m0 0l-7 2m7-2l-1 7",curl:"M82 62V43m0 0l-5 6m5-6l5 6",triceps:"M83 27v-12m0 0l-5 5m5-5l5 5",squat:"M84 31v22m0 0l-5-6m5 6l5-6",lunge:"M85 32v20m0 0l-5-6m5 6l5-6",hinge:"M83 29l-12 12m0 0l1-7m-1 7l7-1",bridge:"M83 70V51m0 0l-5 6m5-6l5 6",calf:"M84 72V53m0 0l-5 6m5-6l5 6",legraise:"M84 68l8-22m0 0l-7 3m7-3l1 7",plank:"M83 40h12m0 0l-5-5m5 5l-5 5",facepull:"M83 32h-13m0 0l5-5m-5 5l5 5",reversefly:"M83 45l12-10m0 0l-7 1m7-1l-2 7",crunch:"M84 63l-8-13m0 0l-1 7m1-7l6 3",sideplank:"M83 68V48m0 0l-5 6m5-6l5 6"};
const figure=(extra)=>'<circle cx="50" cy="17" r="8" fill="#b7f34b"/><g stroke="#b7f34b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">'+lines.map(d=>'<path d="'+d+'"/>').join("")+'</g>'+(extra||"");
const directional=arrows[type]||arrows.push;
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 132" role="img" aria-label="Illustration en deux étapes : départ, puis mouvement"><rect width="240" height="132" rx="12" fill="#151b1e"/><rect x="5" y="5" width="108" height="122" rx="8" fill="#1b2427" stroke="#3b494c"/><rect x="127" y="5" width="108" height="122" rx="8" fill="#1b2427" stroke="#3b494c"/><text x="59" y="19" text-anchor="middle" fill="#aebbbc" font-size="9" font-weight="700">1 · DÉPART</text><text x="181" y="19" text-anchor="middle" fill="#aebbbc" font-size="9" font-weight="700">2 · MOUVEMENT</text><g transform="translate(8 27) scale(.88)">'+figure("")+'</g><path d="M111 67h18m-6-6l6 6-6 6" stroke="#f4f7f7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g transform="translate(130 27) scale(.88)">'+figure('<path d="'+directional+'" stroke="#f4f7f7" stroke-width="2.5" stroke-linecap="round" fill="none"/>')+'</g><path d="M13 116h92M135 116h92" stroke="#35413a" stroke-width="2"/></svg>';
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
const label=document.createElement("label");label.className="exercise"+(saved[key]?" done":"");
const input=document.createElement("input");input.type="checkbox";input.checked=!!saved[key];
input.onchange=()=>{saved[key]=input.checked;localStorage.setItem("idfit-progress",JSON.stringify(saved));render()};
const art=document.createElement("div");art.className="exercise-art";const img=document.createElement("img");img.alt="Schéma en deux étapes du mouvement : "+item.name;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgArt(item.art));art.append(img);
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
body.append(details);label.append(input,art,body);list.append(label);
});
const count=data.items.filter((_,i)=>saved[current+"-"+i]).length;
document.querySelector("#progressText").textContent=count+" / "+data.items.length;
document.querySelector("#progressBar").style.width=(count/data.items.length*100)+"%";
}
document.querySelector("#reset").onclick=()=>{workouts[current].items.forEach((_,i)=>delete saved[current+"-"+i]);localStorage.setItem("idfit-progress",JSON.stringify(saved));render()};
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker:",err)))}
