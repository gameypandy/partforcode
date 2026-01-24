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

const split = document.getElementById("split");
const divider = document.getElementById("divider");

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
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>${css}</style>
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
  const w = window.open("", "_blank", "noopener,noreferrer");
  if (!w) {
    alert("Popup blocked. Allow popups to open output.");
    return;
  }
  w.document.open();
  w.document.write(doc);
  w.document.close();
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
