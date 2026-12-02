function addTask(d){d=d||{};const r=document.createElement("div");r.className="grid";r.style.marginBottom="6px";
 r.innerHTML=`<input placeholder="Task" value="${d.t||""}"><input type="number" placeholder="Hours" value="${d.h||0}">`;r.querySelectorAll("input").forEach(i=>i.addEventListener("input",calc));$("tasks").appendChild(r);calc();}
let Q={};
function calc(){const c=$("cur").value;let h=0;const list=[];document.querySelectorAll("#tasks .grid").forEach(r=>{const i=r.querySelectorAll("input");h+=+i[1].value||0;list.push((i[0].value||"Task")+": "+(+i[1].value||0)+"h")});
 const hb=h*(1+num("buf")/100),lab=hb*num("rate"),tot=lab+num("ext"),dp=tot*num("dep")/100;
 $("tot").textContent=money(tot,c);$("hrs").textContent=hb.toFixed(1);$("lab").textContent=money(lab,c);$("xc").textContent=money(num("ext"),c);$("dp").textContent=money(dp,c);$("bal").textContent=money(tot-dp,c);
 Q={list,tot:money(tot,c),dp:money(dp,c),bal:money(tot-dp,c)};}
function copyQ(){const t="Project quote\n"+Q.list.join("\n")+"\n\nTotal: "+Q.tot+"\nDeposit ("+num("dep")+"%): "+Q.dp+"\nBalance on delivery: "+Q.bal;
 navigator.clipboard.writeText(t).then(()=>$("msg").textContent="Copied!")}
document.querySelectorAll("input,select").forEach(e=>e.addEventListener("input",calc));
addTask({t:"Discovery & planning",h:4});addTask({t:"Design",h:12});addTask({t:"Development",h:20});
