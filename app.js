const ICONS = {"settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "calendar-days": "<path d=\"M8 2v3\" />\n  <path d=\"M16 2v3\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M8 13h.01\" />\n  <path d=\"M12 13h.01\" />\n  <path d=\"M16 13h.01\" />\n  <path d=\"M8 17h.01\" />\n  <path d=\"M12 17h.01\" />\n  <path d=\"M16 17h.01\" />", "search": "<path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M12 2v2\" />\n  <path d=\"M12 20v2\" />\n  <path d=\"m4.93 4.93 1.41 1.41\" />\n  <path d=\"m17.66 17.66 1.41 1.41\" />\n  <path d=\"M2 12h2\" />\n  <path d=\"M20 12h2\" />\n  <path d=\"m6.34 17.66-1.41 1.41\" />\n  <path d=\"m19.07 4.93-1.41 1.41\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" />\n  <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "book-open": "<path d=\"M12 5v16\" />\n  <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "trending-up": "<path d=\"M16 7h6v6\" />\n  <path d=\"m22 7-8.5 8.5-5-5L2 17\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />\n  <path d=\"m15 5 4 4\" />", "contact-round": "<path d=\"M16 2v2\" />\n  <path d=\"M17.915 21a6 6 0 1 0-12 0\" />\n  <path d=\"M8 2v2\" />\n  <circle cx=\"12\" cy=\"11\" r=\"4\" />\n  <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" />"};

function icon(name,cls="ui-icon"){
 const body=ICONS[name];
 return body?`<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`:"";
}
function foodImage(food){
 const n=norm((food&&food.name)||"");
 if(/pizza/.test(n))return "images/pizza.jpg";
 if(/salada|alface|folhas/.test(n))return "images/salada-bowl.jpg";
 if(/frango.*grelhad|peito de frango/.test(n))return "images/frango-grelhado.jpg";
 if(/smoothie|vitamina verde/.test(n))return "images/smoothie.jpg";
 if(/cafe da manha|panqueca|iogurte.*fruta|aveia.*fruta/.test(n))return "images/cafe-da-manha.jpg";
 if(/massa|espaguete|macarrao|pasta/.test(n))return "images/massa.jpg";
 if(/frutas|salada de frutas|morango|uva|manga/.test(n))return "images/frutas.jpg";
 if(/legumes|berinjela|pimentao|vagem|quiabo/.test(n))return "images/legumes.jpg";
 if(/sobremesa|bolo de chocolate|chocolate/.test(n))return "images/sobremesa-chocolate.jpg";
 if(/avocado toast|torrada.*abacate/.test(n))return "images/avocado-toast.jpg";
 return "";
}
function photoMarkup(food,cls="food-thumb"){
 const src=foodImage(food);
 return src?`<img class="${cls}" src="${src}" alt="" loading="lazy">`:"";
}
/* NutriTrack 0.3.2 — dados armazenados localmente no navegador */
const DB_KEY = "nutritrack_local_v1";
const $ = s => document.querySelector(s);
const today = () => {const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+Math.random().toString(36).slice(2));
const round = n => Math.round((Number(n)||0)*10)/10;
const fmt = n => (Number(n)||0).toLocaleString("pt-BR",{maximumFractionDigits:1});
const escapeHtml = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const searchTokens = s => norm(s).replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);
const matchesWords = (name, query) => {const hay=searchTokens(name),need=searchTokens(query);return !need.length||need.every(t=>hay.some(w=>w.includes(t)));};
const seedFoods = [
 ["Arroz branco cozido","Cereais",128,2.5,28.1,0.2],["Arroz integral cozido","Cereais",124,2.6,25.8,1],["Feijão carioca cozido","Leguminosas",76,4.8,13.6,0.5],["Feijão preto cozido","Leguminosas",77,4.5,14,0.5],["Peito de frango grelhado","Carnes",159,32,0,2.5],["Carne bovina magra grelhada","Carnes",219,32,0,9],["Ovo de galinha cozido","Ovos",146,13.3,0.6,9.5],["Banana prata","Frutas",98,1.3,26,0.1],["Maçã com casca","Frutas",56,0.3,15.2,0],["Mamão papaya","Frutas",40,0.5,10.4,0.1],["Aveia em flocos","Cereais",394,13.9,66.6,8.5],["Pão francês","Pães",300,8,58.6,3.1],["Pão integral","Pães",253,9.4,49.9,3.7],["Leite integral","Laticínios",61,3.2,4.7,3.3],["Iogurte natural integral","Laticínios",51,4.1,1.9,3],["Queijo muçarela","Laticínios",330,22.6,3,25.2],["Batata inglesa cozida","Tubérculos",52,1.2,11.9,0],["Batata-doce cozida","Tubérculos",77,0.6,18.4,0.1],["Mandioca cozida","Tubérculos",125,0.6,30.1,0.3],["Tomate cru","Hortaliças",15,1.1,3.1,0.2],["Alface crespa","Hortaliças",11,1.3,1.7,0.2],["Brócolis cozido","Hortaliças",25,2.1,4.4,0.5],["Abacate","Frutas",96,1.2,6,8.4],["Laranja pera","Frutas",37,1,8.9,0.1],["Castanha-do-pará","Oleaginosas",643,14.5,15.1,63.5],["Amendoim torrado","Oleaginosas",606,22.5,18.7,54],["Azeite de oliva","Óleos",884,0,0,100],["Açúcar refinado","Açúcares",387,0,99.5,0],["Tapioca (goma hidratada)","Outros",240,0.2,60,0],["Cuscuz de milho cozido","Cereais",113,2.2,25.3,0.7]
].map((x,i)=>({id:"base-"+i,name:x[0],category:x[1],kcal:x[2],protein:x[3],carbs:x[4],fat:x[5],source:"Base inicial de referência",custom:false}));

const iterationFoods = [
 {id:"iter1-pizza-mussarela",name:"Pizza de mussarela",category:"Lanches",kcal:286,protein:14.1,carbs:28.9,fat:13.1,source:"TBCA BRC0225A",custom:false},
 {id:"iter1-pizza-calabresa",name:"Pizza de calabresa",category:"Lanches",kcal:294,protein:12.2,carbs:31.6,fat:13.2,source:"TBCA (linguiça calabresa, caseira)",custom:false},
 {id:"iter1-pizza-frango-catupiry",name:"Pizza de frango com catupiry",category:"Lanches",kcal:289,protein:13.0,carbs:38.6,fat:9.5,source:"TBCA BRC0678A",custom:false},
 {id:"iter1-esfiha-carne",name:"Esfiha de carne",category:"Lanches",kcal:275,protein:15.1,carbs:40.4,fat:6.2,source:"TBCA BRC0439A (média de sabores)",custom:false},
 {id:"iter1-esfiha-queijo",name:"Esfiha de queijo",category:"Lanches",kcal:275,protein:15.1,carbs:40.4,fat:6.2,source:"TBCA BRC0439A (média de sabores)",custom:false},
 {id:"iter1-cachorro-quente",name:"Cachorro-quente",category:"Lanches",kcal:218,protein:8.7,carbs:26.6,fat:8.9,source:"TBCA BRC0243A",custom:false},
 {id:"iter1-misto-quente",name:"Misto quente",category:"Lanches",kcal:256,protein:15.1,carbs:29.2,fat:9.1,source:"TBCA BRC0267A",custom:false},
 {id:"iter1-brigadeiro",name:"Brigadeiro (lata Moça)",category:"Doces",kcal:326,protein:7.2,carbs:59.6,fat:6.5,source:"TBCA BRC0010K",custom:false},
 {id:"iter1-sorvete-creme",name:"Sorvete de creme",category:"Doces",kcal:207,protein:3.5,carbs:23.6,fat:11.0,source:"USDA FDC 167575",custom:false},
 {id:"iter1-sorvete-chocolate",name:"Sorvete de chocolate",category:"Doces",kcal:216,protein:3.8,carbs:28.2,fat:11.0,source:"USDA FDC 168809",custom:false}
];

const defaultProfile = () => ({id:uid(),name:"Meu perfil",birth:"",sex:"other",height:0,activity:1.2,goals:{calories:2000,protein:120,carbs:220,fat:65,weight:0},weights:[],measurements:[],entries:[]});
let state, activeFilter="all", currentView="dashboard", editingEntryId=null, tacoFoods=[], selectedFoodId=null, dialogMealDefault="Café da manhã";
const UI_KEY="nutritrack_ui_v1";
let uiPrefs={theme:"system",favorites:[]}, storageLoadError=false;
function loadUiPrefs(){try{const v=JSON.parse(localStorage.getItem(UI_KEY)||"{}");return {theme:["light","dark","system"].includes(v.theme)?v.theme:"system",favorites:Array.isArray(v.favorites)?v.favorites.filter(x=>typeof x==="string"):[]};}catch(e){return {theme:"system",favorites:[]};}}
uiPrefs=loadUiPrefs();
function saveUiPrefs(){try{localStorage.setItem(UI_KEY,JSON.stringify(uiPrefs));}catch(e){toast("Não foi possível salvar preferências neste aparelho.");}}
function applyTheme(){const dark=uiPrefs.theme==="dark"||(uiPrefs.theme==="system"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=dark?"dark":"light";const meta=$("#themeColorMeta");if(meta)meta.content=dark?"#091711":"#102b24";const sel=$("#themePreference");if(sel)sel.value=uiPrefs.theme;const ti=$("#themeIcon");if(ti)ti.innerHTML=icon(dark?"moon":"sun");}
function toggleFavorite(id){uiPrefs.favorites=uiPrefs.favorites.includes(id)?uiPrefs.favorites.filter(x=>x!==id):[...uiPrefs.favorites,id];saveUiPrefs();renderFoods();toast(uiPrefs.favorites.includes(id)?"Adicionado aos favoritos.":"Removido dos favoritos.");}
function isFavorite(id){return uiPrefs.favorites.includes(id);}
const fmtN = v => v==null?"—":fmt(v);
const fmtMacro = v => v==null?"n/d":fmt(v);
function freshState(){const p=defaultProfile();return {version:1,activeProfileId:p.id,profiles:[p],customFoods:[]};}
function load(){try{const raw=localStorage.getItem(DB_KEY);if(!raw)return freshState();const d=JSON.parse(raw);const valid=d&&d.version===1&&Array.isArray(d.profiles)&&d.profiles.length>0&&Array.isArray(d.customFoods)&&d.profiles.every(p=>p&&typeof p.id==="string"&&Array.isArray(p.entries)&&Array.isArray(p.weights)&&Array.isArray(p.measurements)&&p.goals&&typeof p.goals==="object");if(!valid){storageLoadError=true;return freshState();}if(!d.profiles.some(p=>p.id===d.activeProfileId))d.activeProfileId=d.profiles[0].id;return d;}catch(e){storageLoadError=true;return freshState();}}
state=load();
function save(force=false){if(storageLoadError&&!force){toast("Dados locais inválidos: não salvarei por cima deles. Exporte ou restaure um backup.");return false;}try{localStorage.setItem(DB_KEY,JSON.stringify(state));storageLoadError=false;return true;}catch(e){toast("Armazenamento cheio. Exporte um backup.");return false;}}
function profile(){return state.profiles.find(p=>p.id===state.activeProfileId)||state.profiles[0];}
function foods(){return [...seedFoods,...iterationFoods,...tacoFoods,...state.customFoods];}
function foodMatchesFilter(f){if(activeFilter==="all"||activeFilter==="favorites")return true;if(activeFilter==="custom")return !!f.custom;if(activeFilter==="taco")return f.source==="TACO";if(activeFilter==="base")return !f.custom&&f.source!=="TACO";return true;}
async function loadTaco(){try{const r=await fetch("./foods-taco.json");if(!r.ok)return;const d=await r.json();if(!Array.isArray(d.foods))return;tacoFoods=d.foods.map(f=>({...f,custom:false}));if(currentView==="foods")renderFoods();if($("#foodDialog").open)fillFoodSelect();}catch(e){/* sem TACO: o app segue só com a base inicial + personalizados */}}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2300);}
function dateLabel(d){if(!d)return "";return new Date(d+"T12:00:00").toLocaleDateString("pt-BR");}
function ageOf(b){if(!b)return null;const d=new Date(b+"T12:00:00"),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))a--;return a>=0&&a<120?a:null;}
function sumEntries(entries){
  const totals={kcal:0,protein:0,carbs:0,fat:0},known={kcal:0,protein:0,carbs:0,fat:0};
  for(const e of entries){
    const f=e.snapshot||foods().find(x=>x.id===e.foodId)||{};
    const m=(Number(e.grams)||0)/100;
    for(const key of Object.keys(totals)){if(f[key]!=null&&Number.isFinite(Number(f[key]))){totals[key]+=Number(f[key])*m;known[key]++;}}
  }
  for(const key of Object.keys(totals))if(!known[key])totals[key]=null;
  return totals;
}
function dayEntries(p,d){return p.entries.filter(e=>e.date===d);}
function setView(v){currentView=v;document.querySelectorAll(".view").forEach(x=>x.classList.toggle("active",x.id==="view-"+v));document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.view===v));if(v==="foods")renderFoods();if(v==="progress")renderProgress();if(v==="profiles")renderProfiles();if(v==="diary")renderDiary();window.scrollTo(0,0);}
function renderProfileSelect(){const s=$("#activeProfile");s.innerHTML=state.profiles.map(p=>`<option value="${p.id}">${escapeHtml(p.name)}</option>`).join("");s.value=profile().id;}
function renderDashboard(){
 const p=profile(),d=today(),t=sumEntries(dayEntries(p,d)),g=p.goals||{},goal=Number(g.calories)||2000,kcal=t.kcal??0,pct=Math.round(kcal/goal*100);
 $("#todayLabel").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"}).toUpperCase();
 $("#profileGreeting").textContent=`Olá, ${p.name}. Veja como está seu dia.`;
 $("#calConsumed").textContent=fmtN(t.kcal);$("#calPercent").textContent=pct+"% da meta";
 $("#goalRing").style.setProperty("--angle",Math.min(pct,100)*3.6+"deg");
 $("#calProgress").style.width=Math.min(pct,100)+"%";
 $("#calRemaining").textContent=t.kcal==null?`Meta diária: ${fmt(goal)} kcal`:kcal<=goal?`Restam ${fmt(goal-kcal)} kcal`:`${fmt(kcal-goal)} kcal acima da meta`;
 $("#calGoal").textContent=`${fmtN(t.kcal)} / ${fmt(goal)} kcal`;
 for(const [key,label] of [["protein","protein"],["carbs","carbs"],["fat","fat"]]){
   const val=t[key],target=Number(g[label])||0;
   $("#"+key+"Val").textContent=fmtMacro(val)+" g";
   $("#"+key+"Goal").textContent=(val==null?"—":fmt(val))+" / "+(target?fmt(target)+" g":"—");
   $("#"+key+"Bar").style.width=(target&&val!=null?Math.min(100,val/target*100):0)+"%";
 }
 const groups=["Café da manhã","Almoço","Lanche","Jantar","Ceia"],entries=dayEntries(p,d);
 $("#todayMeals").innerHTML=entries.length?groups.filter(m=>entries.some(e=>e.meal===m)).map(m=>{const es=entries.filter(e=>e.meal===m),mt=sumEntries(es);return `<div class="meal-group"><div class="meal-group-head"><div><h3>${m}</h3><small>${fmtN(mt.kcal)} kcal</small></div><button type="button" class="meal-add" data-add-meal="${m}" aria-label="Adicionar em ${m}">+</button></div>${es.map(e=>entryHtml(e,false)).join("")}</div>`;}).join(""):'<div class="empty-state">Nenhum alimento registrado hoje.<br>Toque em Registrar alimento para começar.</div>';
 const ws=[...p.weights].sort((a,b)=>b.date.localeCompare(a.date)),latest=ws[0],oldest=ws[ws.length-1];
 $("#weightSummary").innerHTML=`<div><span class="muted">Peso mais recente</span><strong>${latest?fmt(latest.kg)+" kg":"—"}</strong></div><div><span class="muted">Variação total</span><strong>${latest&&oldest&&latest.id!==oldest.id?fmt(latest.kg-oldest.kg)+" kg":"—"}</strong></div><div><span class="muted">Meta</span><strong>${g.weight?fmt(g.weight)+" kg":"—"}</strong></div>`;
}
function entryHtml(e,allowDelete=true){
 const f=e.snapshot||foods().find(x=>x.id===e.foodId)||{name:"Alimento removido"};
 const n=sumEntries([{...e,snapshot:f}]),k=f.kcal==null?"—":fmt(n.kcal),photo=photoMarkup(f,"meal-photo");
 return `<div class="meal-entry">${photo}<div class="meal-entry-main">${escapeHtml(f.name)}<small>${fmt(e.grams)} g • ${k==="—"?"—":k+" kcal"}</small></div><div class="entry-actions"><strong>${k}</strong>${allowDelete?`<button data-repeat-entry="${e.id}" aria-label="Repetir" title="Repetir">${icon("rotate-ccw")}</button><button data-edit-entry="${e.id}" aria-label="Editar" title="Editar">${icon("pencil")}</button><button data-delete-entry="${e.id}" aria-label="Excluir" title="Excluir">${icon("x")}</button>`:""}</div></div>`;
}
function renderDiary(){
 const p=profile(),d=$("#diaryDate").value||today();$("#diaryDate").value=d;
 const es=dayEntries(p,d),t=sumEntries(es);
 $("#diaryTotals").innerHTML=`<div><strong>${fmtN(t.kcal)}</strong><span>kcal</span></div><div><strong>${fmtN(t.protein)} g</strong><span>proteínas</span></div><div><strong>${fmtN(t.carbs)} g</strong><span>carboidratos</span></div><div><strong>${fmtN(t.fat)} g</strong><span>gorduras</span></div>`;
 const groups=["Café da manhã","Almoço","Lanche","Jantar","Ceia"];
 const emptyHint=es.length?"":'<div class="empty-state">Nenhum registro neste dia.<br>Toque em Adicionar alimento para registrar.</div>';
 $("#diaryMeals").innerHTML=emptyHint+groups.map(m=>{const mes=es.filter(e=>e.meal===m),mt=sumEntries(mes);return `<div class="meal-group"><div class="meal-group-head"><div><h3>${m}</h3><small>${fmtN(mt.kcal)} kcal</small></div><button type="button" class="meal-add" data-add-meal="${m}" aria-label="Adicionar em ${m}">+</button></div>${mes.map(e=>entryHtml(e,true)).join("")||'<p class="muted tiny">Nenhum registro.</p>'}</div>`;}).join("");
}
function renderFoods(){
 const q=norm($("#foodSearch").value.trim());
 let arr=foods().filter(f=>foodMatchesFilter(f)&&matchesWords(f.name,q));
 if(activeFilter==="favorites")arr=arr.filter(f=>isFavorite(f.id));
 arr.sort((a,b)=>a.name.localeCompare(b.name,"pt-BR"));
 const shown=arr.slice(0,60);
 $("#foodResults").innerHTML=shown.map(f=>{
  const source=f.custom?"Meu alimento":f.source==="TACO"?"TACO":"Base",photo=photoMarkup(f,"food-result-photo");
  return `<div class="food-row${f.custom?" custom-food":""}">${photo}<div class="food-row-copy"><strong>${escapeHtml(f.name)}</strong><small>${escapeHtml(f.category||"Sem categoria")} • ${fmtN(f.kcal)} kcal / 100 g • Fonte: ${source}</small><small>P ${fmtN(f.protein)} g · C ${fmtN(f.carbs)} g · G ${fmtN(f.fat)} g</small></div><div class="food-actions"><button type="button" class="favorite-btn${isFavorite(f.id)?" is-favorite":""}" data-favorite="${f.id}" aria-label="${isFavorite(f.id)?"Remover dos":"Adicionar aos"} favoritos" title="Favorito">${icon("star")}</button><button type="button" data-add-food="${f.id}">Adicionar</button></div></div>`;
 }).join("")||'<div class="empty-state">Nenhum alimento encontrado.<br>Tente outra busca ou altere o filtro.</div>';
 if(arr.length>shown.length)$("#foodResults").innerHTML+=`<p class="footnote">Mostrando ${shown.length} de ${arr.length} resultados. Refine a busca para localizar o alimento.</p>`;
}
function renderProfiles(){const p=profile();$("#profileList").innerHTML=state.profiles.map(x=>`<div class="profile-row"><div class="avatar">${escapeHtml(x.name.slice(0,1).toUpperCase())}</div><div><strong>${escapeHtml(x.name)}</strong><small>${x.id===state.activeProfileId?"Perfil ativo":"Perfil independente"}</small></div>${x.id!==state.activeProfileId?`<button data-switch-profile="${x.id}">Abrir</button>`:"<span class='status-pill'>Ativo</span>"}${state.profiles.length>1?`<button data-remove-profile="${x.id}" title="Excluir perfil">×</button>`:""}</div>`).join("");
$("#goalCalories").value=p.goals.calories??2000;$("#goalWeight").value=p.goals.weight||"";$("#goalProtein").value=p.goals.protein??120;$("#goalCarbs").value=p.goals.carbs??220;$("#goalFat").value=p.goals.fat??65;$("#profileName").value=p.name;$("#profileBirth").value=p.birth||"";$("#profileSex").value=p.sex||"other";$("#profileHeight").value=p.height||"";$("#profileActivity").value=p.activity||1.2;}
function renderProgress(){const p=profile(),ws=[...p.weights].sort((a,b)=>b.date.localeCompare(a.date)),latest=ws[0],g=p.goals||{};const bmi=latest&&p.height?latest.kg/((p.height/100)**2):null;const initial=[...p.weights].sort((a,b)=>a.date.localeCompare(b.date))[0];const span=initial&&g.weight?initial.kg-Number(g.weight):0;const progress=initial&&latest&&g.weight&&span!==0?Math.max(0,Math.min(100,((initial.kg-latest.kg)/span)*100)):null;$("#progressStats").innerHTML=`<div class="stat-card progress-weight-card"><div><strong>${latest?fmt(latest.kg)+" kg":"—"}</strong><span>Peso atual</span></div><div><strong>${g.weight?fmt(g.weight)+" kg":"—"}</strong><span>Meta</span></div><div class="weight-progress-line"><strong>${progress==null?"—":Math.round(progress)+"%"}</strong><span>do caminho até a meta</span></div></div><div class="stat-card"><strong>${bmi?fmt(bmi):"—"}</strong><span>IMC estimado</span></div>`;$("#weightHistory").innerHTML=ws.map(w=>`<div class="history-row"><div><strong>${fmt(w.kg)} kg</strong><small>${dateLabel(w.date)} ${w.note?"• "+escapeHtml(w.note):""}</small></div><button data-delete-weight="${w.id}">Excluir</button></div>`).join("")||'<div class="empty-state">Ainda não há pesagens registradas.<br>Registre sua primeira pesagem no formulário acima.</div>';const ms=[...p.measurements].sort((a,b)=>b.date.localeCompare(a.date));$("#measureHistory").innerHTML=ms.map(m=>`<div class="history-row"><div><strong>${dateLabel(m.date)}</strong><small>${[m.waist&&"Cintura "+fmt(m.waist)+" cm",m.hip&&"Quadril "+fmt(m.hip)+" cm",m.chest&&"Peito "+fmt(m.chest)+" cm"].filter(Boolean).join(" • ")}</small></div><button data-delete-measure="${m.id}">Excluir</button></div>`).join("")||'<div class="empty-state">Nenhuma medida registrada.<br>Preencha o formulário acima para registrar suas medidas.</div>';renderWeightChart();}
function renderWeightChart(){const box=$("#weightChart"),p=profile();const ws=[...p.weights].sort((a,b)=>a.date.localeCompare(b.date));if(!ws.length){box.innerHTML='<p><strong>Gráfico de evolução do peso</strong>O gráfico aparece aqui quando houver pesagens registradas.</p>';return;}
const W=680,H=200,pl=46,pr=16,pt=30,pb=30;const vals=ws.map(w=>Number(w.kg));let min=Math.min(...vals),max=Math.max(...vals);const goal=Number(p.goals&&p.goals.weight)||0;if(goal){min=Math.min(min,goal);max=Math.max(max,goal);}if(min===max){min-=1;max+=1;}const pad=(max-min)*0.15;min-=pad;max+=pad;
const X=i=>ws.length===1?W/2:pl+i*(W-pl-pr)/(ws.length-1);const Y=v=>pt+(1-(v-min)/(max-min))*(H-pt-pb);const fmtD=d=>{const s=d.split("-");return s[2]+"/"+s[1];};
const pts=ws.map((w,i)=>[X(i),Y(w.kg)]);let s=`<svg class="weight-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de evolução do peso">`;
if(goal)s+=`<line x1="${pl}" y1="${Y(goal).toFixed(1)}" x2="${W-pr}" y2="${Y(goal).toFixed(1)}" stroke="var(--carbs)" stroke-width="1.5" stroke-dasharray="6 5"/><text x="${W-pr}" y="${(Y(goal)-6).toFixed(1)}" text-anchor="end" font-size="12" fill="var(--carbs)">Meta ${fmt(goal)} kg</text>`;
if(ws.length>1)s+=`<polyline points="${pts.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" ")}" fill="none" stroke="var(--emerald)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
ws.forEach((w,i)=>{s+=`<circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="4.5" fill="var(--emerald)" stroke="var(--surface)" stroke-width="1.5"/>`;});
const iMin=vals.indexOf(Math.min(...vals)),iMax=vals.indexOf(Math.max(...vals));
const valLabel=(i,v)=>{const y=pts[i][1];const ly=y<pt+16?y+20:y-10;return `<text x="${pts[i][0].toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">${fmt(v)} kg</text>`;};
if(iMin===iMax)s+=valLabel(iMin,vals[iMin]);else{s+=valLabel(iMin,vals[iMin]);s+=valLabel(iMax,vals[iMax]);}
s+=`<text x="${pl}" y="${H-8}" font-size="11" fill="var(--muted)">${fmtD(ws[0].date)}</text>`;
if(ws.length>1)s+=`<text x="${W-pr}" y="${H-8}" text-anchor="end" font-size="11" fill="var(--muted)">${fmtD(ws[ws.length-1].date)}</text>`;
s+='</svg>';box.innerHTML=s;}
function recentFoods(){const seen=new Set(),out=[];for(const e of [...profile().entries].reverse()){if(seen.has(e.foodId))continue;seen.add(e.foodId);const f=foods().find(x=>x.id===e.foodId);out.push({id:e.foodId,name:f?f.name:(e.snapshot&&e.snapshot.name)||"Alimento removido"});if(out.length>=5)break;}return out;}
function renderRecents(){const box=$("#recentFoods"),list=recentFoods();if(!list.length){box.hidden=true;box.innerHTML="";return;}box.hidden=false;box.innerHTML='<span class="recent-label">Recentes:</span>'+list.map(f=>`<button type="button" class="recent-chip" data-recent-food="${f.id}">${escapeHtml(f.name)}</button>`).join("");}
function refresh(){renderProfileSelect();renderDashboard();if(currentView==="diary")renderDiary();if(currentView==="profiles")renderProfiles();if(currentView==="progress")renderProgress();}
function dialogFoodOptions(extraIds){const ids=new Set((extraIds||[]).filter(Boolean));return [...seedFoods,...state.customFoods,...tacoFoods.filter(f=>ids.has(f.id))];}
function sourceLabel(f){return f.custom?"Meu alimento":f.source==="TACO"?"TACO":(f.source||"Base");}
function fillFoodSelect(selectedId){
 const all=foods();
 if(selectedId && all.some(f=>f.id===selectedId))selectedFoodId=selectedId;
 else if(!selectedFoodId || !all.some(f=>f.id===selectedFoodId))selectedFoodId=null;
 renderDialogFoodResults();
}
function renderDialogFoodResults(){
 const q=$("#foodDialogSearch").value.trim(),all=foods();
 let arr=all.filter(f=>matchesWords(f.name,q));
 arr.sort((a,b)=>a.name.localeCompare(b.name,"pt-BR"));
 const results=$("#foodDialogResults");
 const chosen=all.find(f=>f.id===selectedFoodId);
 if(!q && !chosen) arr=arr.slice(0,14);
 else arr=arr.slice(0,35);
 results.innerHTML=arr.map(f=>`<button type="button" class="dialog-food-result${f.id===selectedFoodId?" selected":""}" data-select-food="${f.id}">
   <span class="dialog-food-main"><strong>${escapeHtml(f.name)}</strong><small>${escapeHtml(sourceLabel(f))}</small></span>
   <span class="dialog-food-kcal">${fmtN(f.kcal)}<small>kcal/100 g</small></span>
 </button>`).join("") || `<div class="dialog-no-results"><strong>Nenhum alimento encontrado.</strong><span>Confira a escrita ou cadastre este alimento na sua base.</span><button type="button" class="outline" id="registerMissingFood">Cadastrar como personalizado</button></div>`;
 const shortcut=$("#registerMissingFood");
 if(shortcut) shortcut.onclick=()=>{const qv=$("#foodDialogSearch").value.trim();$("#customFoodName").value=qv;$("#foodDialog").close();$("#customFoodDialog").showModal();};
 results.querySelectorAll("[data-select-food]").forEach(b=>b.addEventListener("click",()=>selectDialogFood(b.dataset.selectFood)));
 if(chosen){
   $("#selectedFoodSummary").hidden=false;
   $("#selectedFoodSummary").innerHTML=`${photoMarkup(chosen,"selected-food-photo")}<div><strong>${escapeHtml(chosen.name)}</strong><span>${fmtN(chosen.kcal)} kcal / 100 g · ${escapeHtml(sourceLabel(chosen))}</span></div>`;
 } else {$("#selectedFoodSummary").hidden=true;$("#selectedFoodSummary").innerHTML="";}
 // Correção 0.3.2: com um alimento selecionado, o modal entra no modo "ajustar porção" —
 // a lista de resultados e os recentes são recolhidos para o botão de confirmar caber na
 // tela do celular sem rolar. Digitar na busca (selectedFoodId=null) reexibe a lista.
 results.hidden=!!chosen;
 const rb=$("#recentFoods");
 if(rb) rb.hidden=!!chosen||!recentFoods().length;
 updatePreview();
}
function selectDialogFood(id){selectedFoodId=id;renderDialogFoodResults();}
function openFoodDialog(foodId,prefill){
 $("#foodDialogSearch").value="";
 selectedFoodId=foodId||null;
 $("#foodDate").value=currentView==="diary"?$("#diaryDate").value:today();
 $("#foodGrams").value=100;$("#foodMeal").value=dialogMealDefault;
 editingEntryId=null;$("#foodDialogTitle").textContent="Adicionar alimento";
 $("#saveFoodEntry").textContent="Adicionar ao diário";$("#saveFoodEntryAgain").hidden=false;
 if(prefill){if(prefill.grams!=null)$("#foodGrams").value=prefill.grams;if(prefill.meal)$("#foodMeal").value=prefill.meal;if(prefill.date)$("#foodDate").value=prefill.date;if(prefill.editId){editingEntryId=prefill.editId;$("#foodDialogTitle").textContent="Editar registro";$("#saveFoodEntry").textContent="Salvar alterações";$("#saveFoodEntryAgain").hidden=true;}}
 document.querySelectorAll("[data-portion]").forEach(b=>b.classList.toggle("active",b.dataset.portion==="100"));
 renderRecents();renderDialogFoodResults();$("#foodDialog").showModal();
}
function updatePreview(){
 const f=foods().find(x=>x.id===selectedFoodId),m=(Number($("#foodGrams").value)||0)/100;
 if(!f){$("#nutritionPreview").textContent="Selecione um alimento para visualizar os nutrientes.";$("#saveFoodEntry").disabled=true;$("#saveFoodEntryAgain").disabled=true;return;}
 $("#saveFoodEntry").disabled=false;$("#saveFoodEntryAgain").disabled=false;
 const v=(x,u)=>x==null?"—":fmt(x*m)+" "+u;
 $("#nutritionPreview").textContent=`${fmt(Number($("#foodGrams").value)||0)} g • ${v(f.kcal,"kcal")} • P ${v(f.protein,"g")} • C ${v(f.carbs,"g")} • G ${v(f.fat,"g")}`;
}
function exportData(){const blob=new Blob([JSON.stringify({...state,exportedAt:new Date().toISOString(),app:"NutriTrack"},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`nutritrack-backup-${today()}.json`;a.click();URL.revokeObjectURL(a.href);toast("Backup exportado.");}
function estimate(){const p=profile(),age=ageOf(p.birth),w=p.weights.slice().sort((a,b)=>b.date.localeCompare(a.date))[0]?.kg,h=Number(p.height),sex=p.sex;if(!age||!w||!h){$("#estimateResult").textContent="Preencha nascimento, altura e registre uma pesagem para estimar o gasto energético.";return;}let bmr=10*w+6.25*h-5*age+(sex==="male"?5:sex==="female"?-161:-78);const tdee=bmr*(Number(p.activity)||1.2);$("#estimateResult").textContent=`Estimativa aproximada: metabolismo basal ${Math.round(bmr)} kcal/dia; gasto diário total ${Math.round(tdee)} kcal/dia. É uma estimativa, não uma prescrição.`;}
document.addEventListener("click",e=>{const v=e.target.closest("[data-view]");if(v)setView(v.dataset.view);const go=e.target.closest("[data-go]");if(go)setView(go.dataset.go);const fav=e.target.closest("[data-favorite]");if(fav){toggleFavorite(fav.dataset.favorite);return;}const add=e.target.closest("[data-add-food]");if(add)openFoodDialog(add.dataset.addFood);const rep=e.target.closest("[data-repeat-entry]");if(rep){const en=profile().entries.find(x=>x.id===rep.dataset.repeatEntry);if(en)openFoodDialog(en.foodId,{grams:en.grams,meal:en.meal,date:en.date});}
const ed=e.target.closest("[data-edit-entry]");if(ed){const en=profile().entries.find(x=>x.id===ed.dataset.editEntry);if(en)openFoodDialog(en.foodId,{grams:en.grams,meal:en.meal,date:en.date,editId:en.id});}
const rc=e.target.closest("[data-recent-food]");if(rc){selectDialogFood(rc.dataset.recentFood);}
const mealAdd=e.target.closest("[data-add-meal]");if(mealAdd){dialogMealDefault=mealAdd.dataset.addMeal;openFoodDialog(null,{meal:dialogMealDefault,date:currentView==="diary"?$("#diaryDate").value:today()});}
const del=e.target.closest("[data-delete-entry]");if(del&&confirm("Excluir este registro do diário?")){profile().entries=profile().entries.filter(x=>x.id!==del.dataset.deleteEntry);save();refresh();toast("Registro removido.");}const sw=e.target.closest("[data-switch-profile]");if(sw){state.activeProfileId=sw.dataset.switchProfile;save();refresh();toast("Perfil alterado.");}const rp=e.target.closest("[data-remove-profile]");if(rp&&confirm("Excluir este perfil e todo o histórico dele?")){state.profiles=state.profiles.filter(x=>x.id!==rp.dataset.removeProfile);if(state.activeProfileId===rp.dataset.removeProfile)state.activeProfileId=state.profiles[0].id;save();refresh();}const dw=e.target.closest("[data-delete-weight]");if(dw&&confirm("Excluir esta pesagem?")){profile().weights=profile().weights.filter(x=>x.id!==dw.dataset.deleteWeight);save();renderProgress();}const dm=e.target.closest("[data-delete-measure]");if(dm&&confirm("Excluir esta medida?")){profile().measurements=profile().measurements.filter(x=>x.id!==dm.dataset.deleteMeasure);save();renderProgress();}});
$("#activeProfile").addEventListener("change",e=>{state.activeProfileId=e.target.value;save();refresh();});
$("#quickAdd").onclick=()=>{dialogMealDefault="Café da manhã";openFoodDialog();};
$("#addFoodBtn").onclick=()=>{dialogMealDefault="Café da manhã";openFoodDialog();};
$("#foodGrams").oninput=updatePreview;
$("#foodDialogSearch").oninput=()=>{selectedFoodId=null;renderDialogFoodResults();};
$("#diaryDate").onchange=renderDiary;
document.querySelectorAll("[data-portion]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-portion]").forEach(x=>x.classList.toggle("active",x===b));
 $("#foodGrams").value=b.dataset.portion==="custom"?"":b.dataset.portion;
 if(b.dataset.portion==="custom")$("#foodGrams").focus();
 updatePreview();
}));
$("#foodGrams").addEventListener("input",()=>{
 document.querySelectorAll("[data-portion]").forEach(x=>x.classList.toggle("active",x.dataset.portion===$("#foodGrams").value));
});
function shiftDiary(days){const cur=$("#diaryDate").value||today();const d=new Date(cur+"T12:00:00");d.setDate(d.getDate()+days);$("#diaryDate").value=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");renderDiary();}
$("#diaryPrev").onclick=()=>shiftDiary(-1);
$("#diaryNext").onclick=()=>shiftDiary(1);
function submitFoodEntry(keepOpen){
 const f=foods().find(x=>x.id===selectedFoodId),grams=Number($("#foodGrams").value),date=$("#foodDate").value;
 if(!f||!grams)return false;
 if(date>today()){toast("A data não pode estar no futuro.");return false;}
 if(editingEntryId){const en=profile().entries.find(x=>x.id===editingEntryId);if(en){en.foodId=f.id;en.snapshot={...f};en.grams=grams;en.meal=$("#foodMeal").value;en.date=date;}editingEntryId=null;$("#foodDialogTitle").textContent="Adicionar alimento";$("#saveFoodEntry").textContent="Adicionar ao diário";save();$("#foodDialog").close();refresh();toast("Registro atualizado.");return true;}
 profile().entries.push({id:uid(),foodId:f.id,snapshot:{...f},grams,meal:$("#foodMeal").value,date});
 save();refresh();toast("Alimento adicionado.");
 if(keepOpen){$("#foodDialogSearch").value="";selectedFoodId=null;$("#foodGrams").value=100;document.querySelectorAll("[data-portion]").forEach(x=>x.classList.toggle("active",x.dataset.portion==="100"));renderRecents();renderDialogFoodResults();}
 else{$("#foodDialog").close();}
 return true;
}
$("#foodDialogForm").addEventListener("submit",e=>{e.preventDefault();submitFoodEntry(false);});
$("#saveFoodEntryAgain").onclick=()=>submitFoodEntry(true);
$("#addProfileBtn").onclick=()=>$("#profileDialog").showModal();
$("#profileDialogForm").addEventListener("submit",e=>{e.preventDefault();const birth=$("#newProfileBirth").value;if(birth&&birth>today()){toast("A data de nascimento não pode estar no futuro.");return;}const p=defaultProfile();p.name=$("#newProfileName").value.trim();p.birth=birth;p.height=Number($("#newProfileHeight").value)||0;state.profiles.push(p);state.activeProfileId=p.id;save();$("#profileDialog").close();refresh();toast("Perfil criado.");e.target.reset();});
$("#newFoodBtn").onclick=()=>$("#customFoodDialog").showModal();
$("#customFoodForm").addEventListener("submit",e=>{e.preventDefault();const f={id:uid(),name:$("#customFoodName").value.trim(),category:"Personalizado",kcal:Number($("#customKcal").value),protein:Number($("#customProtein").value),carbs:Number($("#customCarbs").value),fat:Number($("#customFat").value),custom:true};state.customFoods.push(f);save();$("#customFoodDialog").close();e.target.reset();renderFoods();toast("Alimento cadastrado.");});
$("#foodSearch").oninput=renderFoods;document.querySelectorAll("[data-food-filter]").forEach(b=>b.onclick=()=>{activeFilter=b.dataset.foodFilter;document.querySelectorAll("[data-food-filter]").forEach(x=>x.classList.toggle("active",x===b));renderFoods();});
$("#weightDate").value=today();$("#measureDate").value=today();
$("#weightForm").onsubmit=e=>{e.preventDefault();if($("#weightDate").value>today()){toast("A data não pode estar no futuro.");return;}profile().weights.push({id:uid(),kg:Number($("#weightInput").value),date:$("#weightDate").value,note:$("#weightNote").value.trim()});save();e.target.reset();$("#weightDate").value=today();renderProgress();renderDashboard();toast("Pesagem salva.");};
$("#measureForm").onsubmit=e=>{e.preventDefault();if($("#measureDate").value>today()){toast("A data não pode estar no futuro.");return;}const waist=$("#waistInput").value,hip=$("#hipInput").value,chest=$("#chestInput").value;if(!waist&&!hip&&!chest){toast("Informe ao menos uma medida.");return;}profile().measurements.push({id:uid(),date:$("#measureDate").value,waist:waist?Number(waist):null,hip:hip?Number(hip):null,chest:chest?Number(chest):null});save();e.target.reset();$("#measureDate").value=today();renderProgress();toast("Medidas salvas.");};
$("#goalsForm").onsubmit=e=>{e.preventDefault();profile().goals={calories:Number($("#goalCalories").value),weight:Number($("#goalWeight").value)||0,protein:Number($("#goalProtein").value)||0,carbs:Number($("#goalCarbs").value)||0,fat:Number($("#goalFat").value)||0};save();refresh();toast("Metas atualizadas.");};
$("#profileForm").onsubmit=e=>{e.preventDefault();const birth=$("#profileBirth").value;if(birth&&birth>today()){toast("A data de nascimento não pode estar no futuro.");return;}Object.assign(profile(),{name:$("#profileName").value.trim(),birth,sex:$("#profileSex").value,height:Number($("#profileHeight").value)||0,activity:Number($("#profileActivity").value)||1.2});save();refresh();toast("Perfil atualizado.");};
$("#estimateBtn").onclick=estimate;
$("#backupBtn").onclick=exportData;$("#exportBtn").onclick=exportData;$("#importBtn").onclick=()=>$("#importFile").click();
$("#importFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!Array.isArray(d.profiles)||!d.profiles.length)throw Error();if(!confirm("Substituir os dados atuais pelos dados deste backup?"))return;state={version:1,activeProfileId:d.activeProfileId||d.profiles[0].id,profiles:d.profiles,customFoods:Array.isArray(d.customFoods)?d.customFoods:[]};if(!state.profiles.some(p=>p.id===state.activeProfileId))state.activeProfileId=state.profiles[0].id;save(true);refresh();toast("Backup restaurado.");}catch(err){alert("Não foi possível ler esse backup do NutriTrack.");}e.target.value="";};
$("#resetBtn").onclick=()=>{if(confirm("Tem certeza? Todos os dados locais serão apagados. Esta ação não pode ser desfeita.")){state=freshState();save(true);refresh();toast("Dados apagados.");}};
document.querySelectorAll(".close-dialog").forEach(b=>b.onclick=()=>b.closest("dialog").close());
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
$("#installStatus").textContent=("serviceWorker" in navigator)?"PWA disponível":"Abra via HTTPS para instalar";
$("#diaryDate").value=today();
applyTheme();
$("#themePreference").addEventListener("change",e=>{uiPrefs.theme=e.target.value;saveUiPrefs();applyTheme();toast("Aparência atualizada.");});
if(window.matchMedia){const mq=window.matchMedia("(prefers-color-scheme: dark)");mq.addEventListener?.("change",()=>{if(uiPrefs.theme==="system")applyTheme();});}
if(storageLoadError)toast("Não foi possível validar os dados locais. Eles foram preservados; restaure um backup antes de registrar novos dados.");
renderFoods();refresh();loadTaco();