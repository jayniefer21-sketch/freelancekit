const KEY="fk_invoice";
function addRow(d){d=d||{};const r=document.createElement("div");r.className="row";
 r.innerHTML=`<input placeholder="Description" value="${(d.t||"").replace(/"/g,"&quot;")}"><input type="number" placeholder="Qty" value="${d.q||1}"><input type="number" placeholder="Rate" value="${d.r||0}"><input class="amt" disabled><button class="ghost noprint" onclick="this.parentNode.remove();calc()">×</button>`;
 r.querySelectorAll("input").forEach(i=>i.addEventListener("input",calc));$("items").appendChild(r);calc();}
function rows(){return [...document.querySelectorAll("#items .row")].map(r=>{const i=r.querySelectorAll("input");return{t:i[0].value,q:+i[1].value||0,r:+i[2].value||0,el:i[3]}})}
function calc(){const c=$("cur").value;let s=0;rows().forEach(x=>{const a=x.q*x.r;s+=a;x.el.value=money(a,c)});
 const dis=num("disc"),tx=(s-dis)*num("tax")/100;
 $("sub").textContent=money(s,c);$("dis").textContent="-"+money(dis,c);$("tx").textContent=money(tx,c);$("tot").textContent=money(s-dis+tx,c);save();}
function save(){try{localStorage.setItem(KEY,JSON.stringify({f:$("from").value,t:$("to").value,n:$("no").value,c:$("cur").value,d1:$("d1").value,d2:$("d2").value,tax:$("tax").value,disc:$("disc").value,notes:$("notes").value,items:rows().map(x=>({t:x.t,q:x.q,r:x.r}))}))}catch(e){}}
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 const today=new Date().toISOString().slice(0,10),due=new Date(Date.now()+14*864e5).toISOString().slice(0,10);
 if(o){$("from").value=o.f;$("to").value=o.t;$("no").value=o.n;$("cur").value=o.c;$("d1").value=o.d1||today;$("d2").value=o.d2||due;$("tax").value=o.tax;$("disc").value=o.disc;$("notes").value=o.notes;(o.items.length?o.items:[{}]).forEach(addRow)}
 else{$("d1").value=today;$("d2").value=due;addRow({t:"Design work",q:10,r:50})}calc();}
function clearAll(){if(confirm("Clear this invoice?")){localStorage.removeItem(KEY);location.reload()}}
document.querySelectorAll("input,select,textarea").forEach(e=>e.addEventListener("input",calc));load();
