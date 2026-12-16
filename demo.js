const activities = {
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
    for (const choice of buttons) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
  });
}
