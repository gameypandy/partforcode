// app.js
const debug = document.getElementById("debug");
const themeSelect = document.getElementById("themeSelect");
const themeCustom = document.getElementById("themeCustom");

const themePresets = {
  blue: "#2563eb",
  emerald: "#10b981",
  purple: "#7c3aed",
  sunset: "#f97316"
};

function log(msg){
  if (debug) debug.textContent += "\n" + msg;
  console.log(msg);
}

function hexToRgb(hex){
  const clean = hex.replace("#", "");
  const value = clean.length === 3
    ? clean.split("").map(c => c + c).join("")
    : clean;
  const int = parseInt(value, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255
  };
}

function rgbToHsl({r, g, b}){
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return {h, s, l};
}

function hslToHex({h, s, l}){
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (h >= 0 && h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = n => Math.round((n + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function shiftLightness(hex, delta){
  const hsl = rgbToHsl(hexToRgb(hex));
  const next = {...hsl, l: Math.min(0.9, Math.max(0.1, hsl.l + delta))};
  return hslToHex(next);
}

function applyTheme(color){
  if (!color) return;
  const root = document.documentElement;
  root.style.setProperty("--accent", color);
  root.style.setProperty("--accent-strong", shiftLightness(color, -0.12));
  root.style.setProperty("--accent-soft", shiftLightness(color, 0.32));
  const {r, g, b} = hexToRgb(color);
  root.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.35)`);
}

function loadTheme(){
  const savedPreset = localStorage.getItem("theme_preset") || "blue";
  const savedCustom = localStorage.getItem("theme_custom") || themePresets.blue;
  if (themeSelect) themeSelect.value = themePresets[savedPreset] ? savedPreset : "custom";
  if (themeCustom) themeCustom.value = savedCustom;
  applyTheme(savedPreset === "custom" ? savedCustom : themePresets[savedPreset]);
}

function handleThemeChange(){
  if (!themeSelect || !themeCustom) return;
  const preset = themeSelect.value;
  localStorage.setItem("theme_preset", preset);
  if (preset === "custom") {
    localStorage.setItem("theme_custom", themeCustom.value);
    applyTheme(themeCustom.value);
  } else {
    const color = themePresets[preset];
    localStorage.setItem("theme_custom", color);
    themeCustom.value = color;
    applyTheme(color);
  }
}

try {
  if (!window.LESSONS || !Array.isArray(window.LESSONS)) {
    throw new Error("window.LESSONS is missing or not an array");
  }
  log("LESSONS loaded: " + window.LESSONS.length);

  const nav = document.getElementById("lessonNav");
  const titleEl = document.getElementById("lessonTitle");
  const bodyEl = document.getElementById("lessonBody");
  const tryLink = document.getElementById("tryLink");
  const topTryLink = document.getElementById("topTryLink");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  const lessons = window.LESSONS;

  function lessonUrl(id){ return `#/lesson/${id}`; }

  function renderNav(activeId){
    nav.innerHTML = "";
    const groups = {};
    lessons.forEach(l => (groups[l.group] ??= []).push(l));

    Object.entries(groups).forEach(([group, items]) => {
      const label = document.createElement("div");
      label.className = "groupLabel";
      label.textContent = group;
      nav.appendChild(label);

      items.forEach(l => {
        const a = document.createElement("a");
        a.href = lessonUrl(l.id);
        a.textContent = l.title;
        if (l.id === activeId) a.classList.add("active");
        nav.appendChild(a);
      });
    });
  }

  function getLesson(id){
    return lessons.find(l => l.id === id) || lessons[0];
  }

  function setPrevNext(activeId){
    const idx = lessons.findIndex(l => l.id === activeId);
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= lessons.length - 1;

    prevBtn.onclick = () => (location.hash = lessonUrl(lessons[idx - 1].id));
    nextBtn.onclick = () => (location.hash = lessonUrl(lessons[idx + 1].id));
  }

  function route(){
    const match = location.hash.match(/^#\/lesson\/([^/]+)$/);
    const id = match?.[1] || lessons[0].id;
    const lesson = getLesson(id);

    renderNav(lesson.id);
    titleEl.textContent = lesson.title;
    bodyEl.innerHTML = lesson.bodyHtml;
    tryLink.href = `./tryit.html#/try/${lesson.id}`;
    if (topTryLink) topTryLink.href = `./tryit.html#/try/${lesson.id}`;

    setPrevNext(lesson.id);
    log("Showing lesson: " + lesson.id);
  }

  window.addEventListener("hashchange", route);
  if (!location.hash) location.hash = lessonUrl(lessons[0].id);

  loadTheme();
  if (themeSelect) themeSelect.addEventListener("change", handleThemeChange);
  if (themeCustom) themeCustom.addEventListener("input", () => {
    if (themeSelect) themeSelect.value = "custom";
    handleThemeChange();
  });

  if (debug) debug.textContent = "Debug: starting…";
  route();

} catch (e) {
  console.error(e);
  if (debug) debug.textContent = "ERROR:\n" + e + "\n\nOpen DevTools Console for details.";
}
