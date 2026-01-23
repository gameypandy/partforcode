const tabs = Array.from(document.querySelectorAll(".tab"));
const panes = {
  html: document.getElementById("htmlCode"),
  css: document.getElementById("cssCode"),
  js: document.getElementById("jsCode"),
};
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const frame = document.getElementById("resultFrame");

function getLessonIdFromHash() {
  const match = location.hash.match(/^#\/try\/([^/]+)$/);
  return match?.[1] || window.LESSONS[0].id;
}

function getLessonById(id) {
  return window.LESSONS.find((l) => l.id === id) || window.LESSONS[0];
}

function buildDoc(html, css, js) {
  // Note: running arbitrary JS is unsafe if you accept user submissions.
  // For local/offline learning, iframe + srcdoc is fine.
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
try {
${js}
} catch (e) {
  document.body.insertAdjacentHTML('beforeend',
    '<pre style="color:red;white-space:pre-wrap;">' + e + '</pre>');
}
</script>
</body>
</html>`;
}

function run() {
  const doc = buildDoc(panes.html.value, panes.css.value, panes.js.value);
  frame.srcdoc = doc;
}

function setActiveTab(tabName) {
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
  Object.entries(panes).forEach(([name, el]) => {
    el.classList.toggle("active", name === tabName);
  });
}

function loadLessonIntoEditor() {
  const id = getLessonIdFromHash();
  const lesson = getLessonById(id);

  panes.html.value = lesson.starter?.html ?? "";
  panes.css.value = lesson.starter?.css ?? "";
  panes.js.value = lesson.starter?.js ?? "";

  setActiveTab("html");
  run();
}

tabs.forEach((t) =>
  t.addEventListener("click", () => setActiveTab(t.dataset.tab))
);

runBtn.addEventListener("click", run);
resetBtn.addEventListener("click", loadLessonIntoEditor);

window.addEventListener("hashchange", loadLessonIntoEditor);
loadLessonIntoEditor();
