function nav(active){
 const L=[["index.html","Home"],["rate-calculator.html","Rate"],["invoice.html","Invoice"],["quote.html","Quote"],["late-fee.html","Late fee"]];
 document.getElementById("nav").innerHTML="<b>"+CFG.siteName+"</b>"+L.map(l=>`<a href="${l[0]}" ${l[0]==active?'style="text-decoration:underline"':''}>${l[1]}</a>`).join("");
}
function cta(){
 const e=document.getElementById("cta");if(!e)return;
 e.innerHTML=`<div class="card cta noprint"><b>Track your time and send invoices faster</b><p class="mut">Freelancer Timer &amp; Invoice Pro — one-time purchase, your data stays on your device.</p><a class="btn" href="${CFG.timerPro}">Get Timer Pro</a> <a class="btn ghost" href="${CFG.notion}" style="margin-left:6px">Notion Tracker</a></div>`;
}
const $=id=>document.getElementById(id);
const num=id=>parseFloat($(id).value)||0;
function money(n,c){try{return new Intl.NumberFormat(undefined,{style:"currency",currency:c||"USD"}).format(n)}catch(e){return n.toFixed(2)}}
