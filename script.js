let gifts=JSON.parse(localStorage.getItem("giftPlanner")||"null")||[
{who:"Ahmed",occ:"Birthday",date:"",budget:3000,spent:0,idea:"Wireless earbuds",bought:false},
{who:"Fatima",occ:"Eid",date:"",budget:5000,spent:4200,idea:"Handbag",bought:true}];
let filter="All";const $=id=>document.getElementById(id);const fmt=n=>"Rs "+Math.round(n).toLocaleString("en-PK");
const save=()=>localStorage.setItem("giftPlanner",JSON.stringify(gifts));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function draw(){const b=gifts.reduce((s,g)=>s+g.budget,0),sp=gifts.reduce((s,g)=>s+g.spent,0);
$("budgetTotal").textContent=fmt(b);$("spentTotal").textContent=fmt(sp);$("leftTotal").textContent=fmt(b-sp);
$("filters").innerHTML=["All","To buy","Bought"].map(f=>'<button class="chip '+(f===filter?"on":"")+'" data-f="'+f+'">'+f+'</button>').join("");
document.querySelectorAll("[data-f]").forEach(x=>x.onclick=()=>{filter=x.dataset.f;draw()});
$("list").innerHTML=gifts.map((g,i)=>({g,i})).filter(o=>filter==="All"||(filter==="Bought")===o.g.bought).map(({g,i})=>{
const pct=g.budget?Math.min(100,g.spent/g.budget*100):0;
return '<div class="item"><b>'+esc(g.who)+' - '+g.occ+'</b>'+(g.date?' <span class="muted">('+g.date+')</span>':"")+'<p class="muted">Idea: '+esc(g.idea||"Not decided")+' &middot; '+(g.bought?"Bought":"To buy")+'</p><div class="bar"><i style="width:'+pct+'%"></i></div><p class="muted">Spent '+fmt(g.spent)+' of '+fmt(g.budget)+(g.spent>g.budget?' - over budget by '+fmt(g.spent-g.budget):"")+'</p><div class="row"><div><label>Spent (Rs)</label><input type="number" min="0" data-spent="'+i+'" value="'+g.spent+'"></div><button class="ghost" data-toggle="'+i+'">'+(g.bought?"Mark to buy":"Mark bought")+'</button><button class="ghost" data-del="'+i+'">Delete</button></div></div>'}).join("")||'<p class="muted">Nothing here yet.</p>';
document.querySelectorAll("[data-spent]").forEach(inp=>inp.onchange=()=>{gifts[+inp.dataset.spent].spent=+inp.value||0;save();draw()});
document.querySelectorAll("[data-toggle]").forEach(x=>x.onclick=()=>{gifts[+x.dataset.toggle].bought=!gifts[+x.dataset.toggle].bought;save();draw()});
document.querySelectorAll("[data-del]").forEach(x=>x.onclick=()=>{gifts.splice(+x.dataset.del,1);save();draw()})}
$("add").onclick=()=>{const who=$("who").value.trim();if(!who)return alert("Write who the gift is for.");gifts.unshift({who,occ:$("occ").value,date:$("date").value,budget:+$("budget").value||0,spent:0,idea:$("idea").value.trim(),bought:false});$("who").value="";$("idea").value="";save();draw()};
draw();
