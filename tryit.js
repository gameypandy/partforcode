// tryit.js
const tabs = Array.from(document.querySelectorAll(".tab"));
const panes = {
  html: document.getElementById("htmlCode"),
  css: document.getElementById("cssCode"),
  js: document.getElementById("jsCode"),
};
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const frame = document.getElementById("resultFrame");
const tryTitle = document.getElementById("tryTitle");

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

function loadLesson(){
  if (!window.LESSONS || !Array.isArray(window.LESSONS)) {
    document.body.innerHTML = "<pre style='padding:16px'>LESSONS not found on TryIt page. Check lessons.js path/name.</pre>";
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

tabs.forEach(t => t.addEventListener("click", () => setActiveTab(t.dataset.tab)));
runBtn.addEventListener("click", run);
resetBtn.addEventListener("click", loadLesson);
window.addEventListener("hashchange", loadLesson);

loadLesson();
