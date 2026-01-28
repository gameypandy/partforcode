// tryit.js
const tabs = Array.from(document.querySelectorAll(".tab"));
const panes = {
  html: document.getElementById("htmlCode"),
  css: document.getElementById("cssCode"),
  js: document.getElementById("jsCode"),
};
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const openBtn = document.getElementById("openBtn");
const frame = document.getElementById("resultFrame");
const tryTitle = document.getElementById("tryTitle");
const assetInput = document.getElementById("assetInput");
const assetList = document.getElementById("assetList");
const themeSelect = document.getElementById("themeSelect");
const themeCustom = document.getElementById("themeCustom");

const split = document.getElementById("split");
const divider = document.getElementById("divider");
const assets = [];

const themePresets = {
  blue: "#2563eb",
  emerald: "#10b981",
  purple: "#7c3aed",
  sunset: "#f97316"
};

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

function insertAtCursor(textarea, text){
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
  textarea.selectionStart = textarea.selectionEnd = start + text.length;
  textarea.focus();
}

function renderAssets(){
  if (!assetList) return;
  assetList.innerHTML = "";
  assets.forEach((asset, index) => {
    const chip = document.createElement("div");
    chip.className = "asset-chip";
    const label = document.createElement("span");
    label.textContent = asset.name;
    chip.appendChild(label);

    const insertBtn = document.createElement("button");
    if (asset.type.startsWith("image/")) {
      insertBtn.textContent = "Insert <img>";
      insertBtn.onclick = () => insertAtCursor(panes.html, `<img src="${asset.url}" alt="${asset.name}" />`);
      chip.appendChild(insertBtn);
    } else {
      insertBtn.textContent = "Copy URL";
      insertBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(asset.url);
          insertBtn.textContent = "Copied!";
          setTimeout(() => (insertBtn.textContent = "Copy URL"), 1200);
        } catch (e) {
          insertAtCursor(panes.html, asset.url);
        }
      };
      chip.appendChild(insertBtn);
    }

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "✕";
    removeBtn.onclick = () => {
      URL.revokeObjectURL(asset.url);
      assets.splice(index, 1);
      renderAssets();
      run();
    };
    chip.appendChild(removeBtn);
    assetList.appendChild(chip);
  });
}

function getLessonIdFromHash(){
  const m = location.hash.match(/^#\/try\/([^/]+)$/);
  return m?.[1] || window.LESSONS?.[0]?.id || "html-intro";
}

function getLessonById(id){
  return window.LESSONS.find(l => l.id === id) || window.LESSONS[0];
}

function setActiveTab(name){
  tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === name));
  Object.entries(panes).forEach(([k, el]) => el.classList.toggle("active", k === name));
}

function buildDoc(html, css, js){
  const cssLinks = assets
    .filter(asset => asset.type === "text/css" || asset.name.endsWith(".css"))
    .map(asset => `<link rel="stylesheet" href="${asset.url}">`)
    .join("");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>${css}</style>
${cssLinks}
</head>
<body>
${html}
<script>
try{
${js}
}catch(e){
  document.body.insertAdjacentHTML('beforeend','<pre style="color:red;white-space:pre-wrap;">'+String(e)+'</pre>');
}
<\/script>
</body>
</html>`;
}

function run(){
  frame.srcdoc = buildDoc(panes.html.value, panes.css.value, panes.js.value);
}

function openOutput(){
  const doc = buildDoc(panes.html.value, panes.css.value, panes.js.value);
  const blob = new Blob([doc], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const w = window.open(url, "_blank", "noopener,noreferrer");
  if (w) {
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return;
  }
  if (confirm("Popup blocked. Open output in this tab instead?")) {
    window.location.href = url;
    return;
  } else {
    alert("Popup blocked. Allow popups to open output.");
  }
  URL.revokeObjectURL(url);
}

function loadLesson(){
  if (!window.LESSONS || !Array.isArray(window.LESSONS)) {
    document.body.innerHTML = "<pre style='padding:16px'>LESSONS not found. Check lessons.js path/name.</pre>";
    return;
  }
  const id = getLessonIdFromHash();
  const lesson = getLessonById(id);

  tryTitle.textContent = "Output — " + lesson.title;

  panes.html.value = lesson.starter?.html ?? "";
  panes.css.value = lesson.starter?.css ?? "";
  panes.js.value = lesson.starter?.js ?? "";

  setActiveTab("html");
  run();
}

/* Tabs */
tabs.forEach(t => t.addEventListener("click", () => setActiveTab(t.dataset.tab)));

/* Buttons */
runBtn.addEventListener("click", run);
resetBtn.addEventListener("click", loadLesson);
openBtn.addEventListener("click", openOutput);

/* Hash route */
window.addEventListener("hashchange", loadLesson);

/* --- Resizable split --- */
(function enableSplitResize(){
  if (!split || !divider) return;

  // restore last split
  const saved = localStorage.getItem("split_ratio");
  if (saved) split.style.setProperty("--left", saved);

  let dragging = false;

  function onDown(e){
    // only for desktop layout (divider hidden on mobile via CSS)
    dragging = true;
    document.body.style.userSelect = "none";
    divider.setPointerCapture?.(e.pointerId);
  }

  function onMove(e){
    if (!dragging) return;
    const rect = split.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // clamp
    const minLeft = 260;
    const maxLeft = rect.width - 260 - 10;
    const leftPx = Math.max(minLeft, Math.min(maxLeft, x));
    split.style.setProperty("--left", `${leftPx}px`);
    localStorage.setItem("split_ratio", `${leftPx}px`);
  }

  function onUp(){
    dragging = false;
    document.body.style.userSelect = "";
  }

  // Pointer events work for mouse + touch (touch mostly on tablets)
  divider.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
})();

loadLesson();
loadTheme();

if (themeSelect) themeSelect.addEventListener("change", handleThemeChange);
if (themeCustom) themeCustom.addEventListener("input", () => {
  if (themeSelect) themeSelect.value = "custom";
  handleThemeChange();
});

if (assetInput) {
  assetInput.addEventListener("change", () => {
    if (!assetInput.files) return;
    Array.from(assetInput.files).forEach(file => {
      assets.push({
        name: file.name,
        type: file.type || "application/octet-stream",
        url: URL.createObjectURL(file)
      });
    });
    assetInput.value = "";
    renderAssets();
    run();
  });
}
