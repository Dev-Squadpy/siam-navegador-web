const el = (id) => document.getElementById(id);
const pocket = document.querySelector(".pod");
function fold(value) {
  pocket.classList.toggle("fold", value);
  el("slides").inert = value;
  el("shrink").setAttribute("aria-expanded", String(!value));
}
el("shrink").onclick = () => fold(!pocket.classList.contains("fold"));
const choices31 = document.querySelectorAll(".picks button");
choices31.forEach(
  (item, i) =>
    (item.onclick = () => {
      fold(false);
      pocket.dataset.page = i;
      choices31.forEach((b) =>
        b.setAttribute("aria-pressed", String(item === b)),
      );
      document
        .querySelectorAll(".scene")
        .forEach((s, n) => (s.hidden = n !== i));
    }),
);
const checks = document.querySelector(".checks");
checks.onchange = () =>
  (el("done").textContent = checks.querySelectorAll(":checked").length + "/3");
let left31 = 1500,
  until31 = 0,
  alarm31;
function clock31() {
  clearTimeout(alarm31);
  const now = new Date();
  el("hour").textContent = now.toLocaleTimeString("es", {
    hour: "2-digit",
    minute: "2-digit",
  });
  el("month").textContent = now.toLocaleDateString("es", { month: "long" });
  el("day").textContent = now.getDate();
  if (until31) left31 = Math.max(0, Math.ceil((until31 - Date.now()) / 1000));
  if (!left31) until31 = 0;
  el("count").textContent = [Math.floor(left31 / 60), left31 % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  el("arc").style.strokeDashoffset = 100 - left31 / 15;
  el("startTimer").textContent = until31
    ? "Pausar"
    : left31 === 1500 || !left31
      ? "Iniciar"
      : "Seguir";
  if (!document.hidden)
    alarm31 = setTimeout(clock31, until31 ? 500 : 60000 - (Date.now() % 60000));
}
el("startTimer").onclick = () => {
  until31 = until31 ? 0 : Date.now() + (left31 || 1500) * 1000;
  clock31();
};
el("resetTimer").onclick = () => {
  until31 = 0;
  left31 = 1500;
  clock31();
};
document.addEventListener("visibilitychange", clock31);
clock31();
const motion31 = matchMedia("(prefers-reduced-motion: no-preference)");

const controls = document.querySelectorAll(".switcher button");
const shots = document.querySelectorAll(".shots button");
function appear(node) {
  if (motion31.matches)
    node.animate(
      [
        { opacity: 0.2, transform: "translateY(9px) scale(.985)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" },
    );
}
controls.forEach(
  (b, i) =>
    (b.onclick = () => {
      controls.forEach((k) => k.setAttribute("aria-pressed", String(k === b)));
      shots.forEach((shot, n) => (shot.hidden = n !== i));
      appear(shots[i]);
    }),
);
document
  .querySelectorAll(".ws-options button")
  .forEach((b) =>
    b.addEventListener("click", () =>
      appear(document.querySelector(".ws-preview")),
    ),
  );
const zoom = el("zoom31");
document.querySelectorAll(".real").forEach(
  (b) =>
    (b.onclick = () => {
      const img = b.querySelector("img"),
        target = zoom.querySelector("img");
      target.src = img.src;
      target.alt = img.alt;
      zoom.showModal();
      appear(target);
    }),
);
zoom.onclick = () => zoom.close();

const tourButtons = [...document.querySelectorAll(".phone-options button")],
  tourImage = document.querySelector(".phone-view img");
let swipeStart;
tourButtons.forEach((button, index) => {
  button.onclick = () => {
    tourButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b === button)),
    );
    tourImage.src = "./assets/" + button.dataset.shot + ".png";
    tourImage.alt = button.querySelector("b").textContent + " en Android";
    appear(tourImage);
  };
  button.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      const next =
        tourButtons[
          (index + (e.key === "ArrowRight" ? 1 : -1) + tourButtons.length) %
            tourButtons.length
        ];
      next.focus();
      next.click();
    }
  };
});
const stage = document.querySelector(".phone-stage");
stage.ontouchstart = (e) => {
  swipeStart = e.touches.length === 1 ? e.touches[0] : null;
};
stage.ontouchend = (e) => {
  if (!swipeStart) return;
  const dx = e.changedTouches[0].clientX - swipeStart.clientX,
    dy = e.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy)) return;
  const i = tourButtons.findIndex(
    (b) => b.getAttribute("aria-pressed") === "true",
  );
  tourButtons[
    (i + (dx < 0 ? 1 : -1) + tourButtons.length) % tourButtons.length
  ].click();
};
if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      appear(entry.target);
      reveal.unobserve(entry.target);
    }),
  );
  document
    .querySelectorAll(
      ".phone-stage,.gallery h2,.phone-options,.live31,.feature .real",
    )
    .forEach((n) => reveal.observe(n));
}
