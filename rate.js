function calc(){
 const c=$("cur").value;
 const gross=(num("inc")/(1-Math.min(num("tax"),90)/100)+num("exp"))*(1+num("buf")/100);
 const hours=Math.max(0,(52-num("off")))*num("hpw")*num("bill")/100;
 const rate=hours>0?gross/hours:0;
 $("hr").textContent=money(rate,c);$("dr").textContent=money(rate*8,c);
 $("bh").textContent=Math.round(hours);$("rev").textContent=money(gross,c);$("mo").textContent=money(gross/12,c);
}
document.querySelectorAll("input,select").forEach(e=>e.addEventListener("input",calc));calc();
