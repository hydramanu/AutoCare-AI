const services = [
 ['Periodic service',2499,'Oil change, filter replacement and routine checks.','M14 6a5 5 0 0 0-6 6l-6 6 4 4 6-6a5 5 0 0 0 6-6l-3 3-4-4z'],
 ['AC service',1499,'Cooling performance, vent cleaning and leak checks.','M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 11l4-2-1-4M18 19l-1-4 4-2M3 13l4 2-1 4M18 5l-1 4 4 2'],
 ['Brake inspection',699,'Check brake pads, discs and fluid levels.','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 5h.1M5 12h.1M19 12h.1M12 19h.1'],
 ['Battery check',399,'Test battery health, voltage and charging.','M2 7h20v13H2zM5 7V4h3v3m8 0V4h3v3M5 13h4m6 0h4m-2-2v4']
];
const byId = id => document.getElementById(id);
const modal = document.querySelector('dialog');
const money = n => '₹'+n.toLocaleString('en-IN');
services.forEach(([name,price,details,path],i)=>{
 byId('cards').insertAdjacentHTML('beforeend',`<button class="card" onclick="plan(${i})"><svg width="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg><b>${name}</b><span>${details}</span><strong>${money(price)} <em>↗</em></strong></button>`);
 byId('options').insertAdjacentHTML('beforeend',`<label><input type="checkbox" value="${i}">${name}<strong>${money(price)}</strong></label>`);
});
const checks = [...document.querySelectorAll('[type=checkbox]')];
function selected(){return services.filter((s,i)=>checks[i].checked)}
function update(){
 byId('sum').textContent=money(selected().reduce((total,s)=>total+s[1],0));
 byId('save').disabled=!selected().length;
}
function plan(index){
 if(index!==undefined) checks[index].checked=true;
 const now=new Date();
 byId('day').min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
 update();modal.showModal();
}
byId('options').onchange=update;
byId('save').onclick=()=>{
 if(!byId('day').reportValidity())return;
 const message=['Hello, could you confirm availability and pricing for these services?',byId('model').value.trim(),byId('day').value,...selected().map(s=>s[0]+' — '+money(s[1])),'Sample total: '+byId('sum').textContent+' (estimate only)'].filter(Boolean).join('\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([message],{type:'text/plain;charset=utf-8'}));
 a.download='AutoCare-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
