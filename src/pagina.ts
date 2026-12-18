// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Citrus Season Planner · ara1977</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#facc1533,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#facc15}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#facc15;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#facc15;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#facc15;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#facc15;border:1.5px solid #facc15;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#facc1514;border:1px solid #facc1555;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}
.danger{margin-top:16px;background:#3a1414;border:2px solid #f87171;border-radius:14px;padding:14px 16px;color:#fecaca;font-size:15px;font-weight:700;text-align:left}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:24px;color:#facc15;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(300px,7fr) minmax(260px,5fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.hero{order:2;border-bottom:6px solid #facc15}.hero svg{width:100%;height:auto}body{background:radial-gradient(800px 500px at 100% 0%,#facc1526,transparent),#100f08}
</style></head><body>
<header><div><h1><span class="num">ara1977</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 340 220" width="340" height="220" role="img" aria-label="citrus slice fan"><path d="M170 185 L30 185 A140 140 0 0 1 41 130 Z" fill="#facc15" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L44 124 A140 140 0 0 1 78 79 Z" fill="#fde047" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L84 75 A140 140 0 0 1 134 50 Z" fill="#fb923c" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L141 48 A140 140 0 0 1 197 48 Z" fill="#a3e635" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L204 49 A140 140 0 0 1 254 73 Z" fill="#facc15" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L260 78 A140 140 0 0 1 295 121 Z" fill="#fdba74" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><path d="M170 185 L298 128 A140 140 0 0 1 310 183 Z" fill="#fef08a" opacity="0.88" stroke="#0b0f17" stroke-width="3"/><circle cx="170" cy="185" r="12" fill="#fef9c3"/><circle cx="34" cy="205" r="7" fill="#facc15"/><circle cx="59" cy="205" r="7" fill="#facc15"/><circle cx="84" cy="205" r="7" fill="#26344c"/><circle cx="109" cy="205" r="7" fill="#26344c"/><circle cx="134" cy="205" r="7" fill="#26344c"/><circle cx="159" cy="205" r="7" fill="#26344c"/><circle cx="184" cy="205" r="7" fill="#26344c"/><circle cx="209" cy="205" r="7" fill="#26344c"/><circle cx="234" cy="205" r="7" fill="#26344c"/><circle cx="259" cy="205" r="7" fill="#26344c"/><circle cx="284" cy="205" r="7" fill="#facc15"/><circle cx="309" cy="205" r="7" fill="#facc15"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Citrus Season Planner", "subtitle": "Varieties, zest and preservation by season", "hero": "The citrus fan: seven wedges, twelve month dots", "note": "Season months are a northern-hemisphere guide. For zest, wash well and prefer unwaxed fruit. Preserves need tested recipes and sterilised jars.", "run": "Plan batch", "demo": "Load demo", "result": "Batch plan", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_variety": "Variety", "f_kg": "Weight (kg)", "f_month": "Month (1-12)", "f_method": "Preservation method", "opt_lemon": "Lemon", "opt_lime": "Lime", "opt_orange": "Orange", "opt_grapefruit": "Grapefruit", "opt_tangerine": "Tangerine", "opt_yuzu": "Yuzu", "opt_bergamot": "Bergamot", "opt_pomelo": "Pomelo", "opt_juice": "Juice (freeze in cubes)", "opt_zest_freeze": "Zest and freeze", "opt_marmalade": "Marmalade", "opt_preserved_salt": "Salt-preserved", "opt_freeze_slices": "Freeze slices", "r_variety": "Variety", "r_season_status": "Season", "r_fruits_estimate": "Fruits (estimate)", "r_juice_ml": "Juice (ml)", "r_zest_g": "Zest (g)", "r_jars_250ml": "Jars 250 ml", "r_shelf_life_days": "Shelf life (days)", "r_acidity": "Acidity (1-5)", "r_warnings": "Warnings", "v_in_season": "In season", "v_out_of_season": "Out of season", "w_out_of_season": "Out of the usual season - fruit may be imported, pricier and less aromatic.", "w_waxed_zest": "Zesting - scrub fruit in warm water; prefer unwaxed or organic to avoid wax and sprays.", "w_salt_only": "Salt-preserving works best with lemons and limes; other citrus can turn bitter and soft.", "w_salt_cure": "Salt-preserved citrus needs 3-4 weeks curing at room temperature, then refrigerate.", "w_marmalade_seal": "Marmalade - follow a tested recipe, sterilise jars, seal properly, refrigerate after opening.", "w_juice_cubes": "Freeze juice in ice-cube trays, then bag; use within the shelf life shown.", "w_zest_first": "Zest before juicing - a zested fruit still juices well, the reverse does not work."}, "pt": {"title": "Citrus Season Planner", "subtitle": "Variedades, raspas e conservação por estação", "hero": "O leque cítrico: sete fatias, doze pontos de meses", "note": "Meses de estação são guia do hemisfério norte. Para raspas, lave bem e prefira fruta sem cera. Conservas exigem receita testada e potes esterilizados.", "run": "Planejar lote", "demo": "Carregar demo", "result": "Plano do lote", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_variety": "Variedade", "f_kg": "Peso (kg)", "f_month": "Mês (1–12)", "f_method": "Método de conservação", "opt_lemon": "Limão siciliano", "opt_lime": "Limão tahiti", "opt_orange": "Laranja", "opt_grapefruit": "Toranja", "opt_tangerine": "Tangerina", "opt_yuzu": "Yuzu", "opt_bergamot": "Bergamota", "opt_pomelo": "Pomelo", "opt_juice": "Suco (congelar em cubos)", "opt_zest_freeze": "Raspas e congelar", "opt_marmalade": "Geleia", "opt_preserved_salt": "Conserva no sal", "opt_freeze_slices": "Congelar fatias", "r_variety": "Variedade", "r_season_status": "Estação", "r_fruits_estimate": "Frutas (estimativa)", "r_juice_ml": "Suco (ml)", "r_zest_g": "Raspas (g)", "r_jars_250ml": "Potes de 250 ml", "r_shelf_life_days": "Validade (dias)", "r_acidity": "Acidez (1–5)", "r_warnings": "Alertas", "v_in_season": "Na estação", "v_out_of_season": "Fora da estação", "w_out_of_season": "Fora da estação usual - a fruta pode ser importada, mais cara e menos aromática.", "w_waxed_zest": "Raspas - esfregue a fruta em água morna; prefira sem cera ou orgânica para evitar cera e sprays.", "w_salt_only": "Conserva no sal funciona melhor com limões; outros cítricos podem amargar e amolecer.", "w_salt_cure": "Cítricos no sal precisam de 3–4 semanas de cura em temperatura ambiente; depois refrigere.", "w_marmalade_seal": "Geleia - siga receita testada, esterilize os potes, vede corretamente e refrigere após abrir.", "w_juice_cubes": "Congele o suco em forminhas de gelo e depois ensaque; use dentro da validade indicada.", "w_zest_first": "Raspe antes de espremer - fruta raspada ainda rende suco; o contrário não funciona."}, "es": {"title": "Citrus Season Planner", "subtitle": "Variedades, ralladura y conservación por temporada", "hero": "El abanico cítrico: siete gajos, doce puntos de meses", "note": "Los meses de temporada son guía del hemisferio norte. Para la ralladura, lava bien y prefiere fruta sin cera. Las conservas requieren receta probada y frascos esterilizados.", "run": "Planificar lote", "demo": "Cargar demo", "result": "Plan del lote", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_variety": "Variedad", "f_kg": "Peso (kg)", "f_month": "Mes (1–12)", "f_method": "Método de conservación", "opt_lemon": "Limón", "opt_lime": "Lima", "opt_orange": "Naranja", "opt_grapefruit": "Pomelo rosa", "opt_tangerine": "Mandarina", "opt_yuzu": "Yuzu", "opt_bergamot": "Bergamota", "opt_pomelo": "Pomelo", "opt_juice": "Zumo (congelar en cubos)", "opt_zest_freeze": "Ralladura y congelar", "opt_marmalade": "Mermelada", "opt_preserved_salt": "Conserva en sal", "opt_freeze_slices": "Congelar rodajas", "r_variety": "Variedad", "r_season_status": "Temporada", "r_fruits_estimate": "Frutas (estimación)", "r_juice_ml": "Zumo (ml)", "r_zest_g": "Ralladura (g)", "r_jars_250ml": "Frascos de 250 ml", "r_shelf_life_days": "Vida útil (días)", "r_acidity": "Acidez (1–5)", "r_warnings": "Avisos", "v_in_season": "En temporada", "v_out_of_season": "Fuera de temporada", "w_out_of_season": "Fuera de la temporada habitual - la fruta puede ser importada, más cara y menos aromática.", "w_waxed_zest": "Ralladura - frota la fruta en agua tibia; prefiere sin cera u orgánica para evitar cera y sprays.", "w_salt_only": "La conserva en sal funciona mejor con limones y limas; otros cítricos pueden amargar y ablandarse.", "w_salt_cure": "Los cítricos en sal necesitan 3–4 semanas de curado a temperatura ambiente; luego refrigera.", "w_marmalade_seal": "Mermelada - sigue una receta probada, esteriliza los frascos, sella bien y refrigera tras abrir.", "w_juice_cubes": "Congela el zumo en cubiteras y luego embolsa; úsalo dentro de la vida útil indicada.", "w_zest_first": "Ralla antes de exprimir - la fruta rallada aún da zumo; al revés no funciona."}};
var FIELDS=[{"id": "variety", "type": "select", "options": ["lemon", "lime", "orange", "grapefruit", "tangerine", "yuzu", "bergamot", "pomelo"], "default": "lemon"}, {"id": "kg", "type": "number", "options": null, "default": 2}, {"id": "month", "type": "number", "options": null, "default": 1}, {"id": "method", "type": "select", "options": ["juice", "zest_freeze", "marmalade", "preserved_salt", "freeze_slices"], "default": "marmalade"}];
var lang=localStorage.getItem("ara1977-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  if(typeof v==="string"&&t("v_"+v)!==("v_"+v))return t("v_"+v);
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  if(data.error){var e=document.createElement("div");e.className="warn";e.textContent=data.error;out.appendChild(e);return;}
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1977-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
