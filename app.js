// app.js
const debug = document.getElementById("debug");

function log(msg){
  if (debug) debug.textContent += "\n" + msg;
  console.log(msg);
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

  if (debug) debug.textContent = "Debug: starting…";
  route();

} catch (e) {
  console.error(e);
  if (debug) debug.textContent = "ERROR:\n" + e + "\n\nOpen DevTools Console for details.";
}
