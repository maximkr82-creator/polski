/* установка, работа без интернета, обновления */
{
const q=i=>document.getElementById(i),alone=matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
q("inst").hidden=alone||!ios;
navigator.storage?.persist?.().catch(()=>{});
if("serviceWorker"in navigator){const had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)q("fresh").hidden=false});
q("fresh").onclick=()=>location.reload()}
}
