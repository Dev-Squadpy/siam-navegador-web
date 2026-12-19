const activities = {
  clock: { icon: "◷", title: "Relojes del mundo", summary: "" },
  focus: { icon: "◷", title: "Concentración", summary: "12:45 restantes" },
  media: { icon: "♫", title: "Reproduciendo", summary: "Audio de una pestaña" },
  download: { icon: "↓", title: "Guardando archivo", summary: "75 % de la descarga de ejemplo" },
  assistant: { icon: "✦", title: "Pedir ayuda a la IA", summary: "Abre tu asistente elegido" },
};

const stage = document.querySelector(".stage");
const buttons = [...document.querySelectorAll("[data-activity]")];
const icon = stage.querySelector(".activity-icon");
const title = stage.querySelector(".details strong");
const summary = stage.querySelector(".details span");

for (const button of buttons) {
  button.addEventListener("click", () => {
    const activity = button.dataset.activity;
    const current = activities[activity];
    stage.dataset.kind = activity;
    icon.textContent = current.icon;
    title.textContent = current.title;
    summary.textContent = current.summary;
    updateClocks();
    for (const choice of buttons) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
  });
}

const finishes = [...stage.querySelectorAll("[data-skin]")];
for (const finish of finishes) {
  finish.onclick = () => {
    stage.dataset.finish = finish.dataset.skin;
    finishes.forEach(item => item.setAttribute("aria-pressed", String(item === finish)));
  };
}

const one=s=>document.querySelector(s);
const mini=one(".mini"),body=one(".mini-body"),start=one("#start"),move=one("#move");
mini.onclick=()=>{body.hidden=!body.hidden;mini.setAttribute("aria-expanded",String(!body.hidden))};
move.onclick=()=>{if(!body.hidden)mini.click();move.textContent=one(".live").classList.toggle("rail")?"Mover arriba ↑":"Mover al lateral ↗"};
let left=1500,end=0;
const tick=()=>{
 if(end)left=Math.max(0,Math.ceil((end-Date.now())/1000));
 if(!left){end=0;start.textContent="Repetir"}
 const label=Math.floor(left/60)+":"+String(left%60).padStart(2,"0");
 one(".mini-body output").textContent=label;
 one(".mini time").textContent=left===1500&&!end?new Date().toLocaleTimeString("es",{hour:"2-digit",minute:"2-digit"}):label
};
start.onclick=()=>{tick();if(!left)left=1500;end=end?0:Date.now()+left*1000;start.textContent=end?"Pausar":"Continuar";tick()};
one("#zero").onclick=()=>{left=1500;end=0;start.textContent="Iniciar";tick()};tick();setInterval(tick,1000);
if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}));
 document.querySelectorAll(".island-section,.photo,.features article,.downloads").forEach(el=>{el.classList.add("reveal");io.observe(el)});
 addEventListener("scroll",()=>one(".live").style.setProperty("--tilt",Math.min(8,scrollY/65)+"deg"),{passive:true})
}

function updateClocks(){
 if(stage.dataset.kind!=="clock")return;
 const now=new Date();
 summary.textContent=[["Madrid","Europe/Madrid"],["Tokio","Asia/Tokyo"]].map(([name,timeZone])=>name+" "+now.toLocaleTimeString("es",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone})).join(" · ");
}
setInterval(updateClocks,1000);

const shape = one("#shape");
shape.onclick = () => {
  const edge = one(".live").classList.toggle("edge");
  shape.setAttribute("aria-pressed",String(edge));
  shape.textContent = edge ? "Probar isla" : "Probar notch";
};

document.querySelectorAll("[data-screen]").forEach(button=>button.onclick=()=>{
const weather=button.dataset.screen==="clima",image=document.getElementById("product");
document.querySelectorAll("[data-screen]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
image.src="./assets/"+button.dataset.screen+".png";
image.alt=weather?"Pronóstico por horas sobre un paisaje de tormenta":"Agenda semanal con bloques de colores y tareas";
document.getElementById("productText").textContent=weather?"Temperatura, lluvia y cinco días de pronóstico. Datos de ejemplo de la interfaz de Open-Meteo.":"Día, semana o mes. Planifica por horas y marca tus tareas. Datos de ejemplo.";
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)image.animate([{opacity:.4,transform:"scale(.98)"},{opacity:1,transform:"none"}],{duration:310});
});
