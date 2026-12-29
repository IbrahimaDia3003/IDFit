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
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 100"><rect width="110" height="100" rx="10" fill="#151b1e"/><circle cx="50" cy="17" r="8" fill="#b7f34b"/><g stroke="#b7f34b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">${lines.map(d=>`<path d="${d}"/>`).join("")}</g><path d="M12 91h86" stroke="#35413a" stroke-width="2"/><path d="M87 12l7 0 -3 7" fill="none" stroke="#b7f34b" stroke-width="2"/></svg>`;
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
const art=document.createElement("div");art.className="exercise-art";const img=document.createElement("img");img.alt="Illustration du mouvement : "+item.name;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svgArt(item.art));art.append(img);
const body=document.createElement("div");body.className="exercise-info";
const top=document.createElement("div");top.className="exercise-top";
const h=document.createElement("h3");h.textContent=item.name;
const rest=document.createElement("span");rest.className="rest-chip";rest.textContent="Repos "+item.rest+" s";top.append(h,rest);
const p=document.createElement("p");p.textContent=item.sets+" séries × "+item.reps+" répétitions";
const meta=document.createElement("div");meta.className="exercise-meta";
[item.equipment,"≈ "+Math.round(item.sets*item.sec/60*10)/10+" min de travail"].forEach(v=>{const s=document.createElement("span");s.textContent=v;meta.append(s)});
body.append(top,p,meta);label.append(input,art,body);list.append(label);
});
const count=data.items.filter((_,i)=>saved[current+"-"+i]).length;
document.querySelector("#progressText").textContent=count+" / "+data.items.length;
document.querySelector("#progressBar").style.width=(count/data.items.length*100)+"%";
}
document.querySelector("#reset").onclick=()=>{workouts[current].items.forEach((_,i)=>delete saved[current+"-"+i]);localStorage.setItem("idfit-progress",JSON.stringify(saved));render()};
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker:",err)))}
