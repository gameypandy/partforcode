// lessons.js
// A bigger W3Schools-style starter curriculum (HTML + CSS + JS).
// Each lesson has: id, group, title, bodyHtml, starter {html, css, js}

window.LESSONS = [
  // --------------------
  // HTML LESSONS
  // --------------------
  {
    id: "html-intro",
    group: "HTML",
    title: "HTML Introduction",
    bodyHtml: `
      <p>HTML is the structure of the web. It defines content using elements.</p>
      <h2>What is an element?</h2>
      <p>An element usually has an opening tag, content, and a closing tag.</p>
      <pre><code>&lt;h1&gt;Hello&lt;/h1&gt;
&lt;p&gt;This is a paragraph.&lt;/p&gt;</code></pre>
      <p>Use the <b>Try It Yourself</b> button to run and edit examples.</p>
    `,
    starter: {
      html: `<h1>Hello!</h1>\n<p>Edit the code and click Run.</p>\n<button id="btn">Click me</button>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: `document.getElementById("btn").onclick = () => alert("Nice!");`
    }
  },
  {
    id: "html-basic",
    group: "HTML",
    title: "HTML Basic Page",
    bodyHtml: `
      <p>Most HTML pages have a basic structure: doctype, html, head, body.</p>
      <pre><code>&lt;!doctype html&gt;
&lt;html&gt;
  &lt;head&gt;...&lt;/head&gt;
  &lt;body&gt;...&lt;/body&gt;
&lt;/html&gt;</code></pre>
      <p>In Try It, we generate the full page for you — you edit the inside.</p>
    `,
    starter: {
      html: `<h1>My First Page</h1>\n<p>This is inside the body.</p>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: ``
    }
  },
  {
    id: "html-headings",
    group: "HTML",
    title: "HTML Headings",
    bodyHtml: `
      <p>Headings range from <code>&lt;h1&gt;</code> (largest) to <code>&lt;h6&gt;</code> (smallest).</p>
      <pre><code>&lt;h1&gt;Big&lt;/h1&gt;
&lt;h2&gt;Smaller&lt;/h2&gt;
&lt;h3&gt;Even smaller&lt;/h3&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<p>Use headings to structure content.</p>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: ``
    }
  },
  {
    id: "html-paragraphs",
    group: "HTML",
    title: "HTML Paragraphs",
    bodyHtml: `
      <p>Paragraphs use the <code>&lt;p&gt;</code> tag. Use multiple paragraphs instead of extra line breaks.</p>
      <pre><code>&lt;p&gt;First paragraph.&lt;/p&gt;
&lt;p&gt;Second paragraph.&lt;/p&gt;</code></pre>
    `,
    starter: {
      html: `<p>This is paragraph one.</p>\n<p>This is paragraph two.</p>`,
      css: `body { font-family: system-ui; padding: 16px; line-height: 1.6; }`,
      js: ``
    }
  },
  {
    id: "html-links",
    group: "HTML",
    title: "HTML Links",
    bodyHtml: `
      <p>Links use the anchor tag: <code>&lt;a href=""&gt;</code>.</p>
      <pre><code>&lt;a href="https://example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
      <p>You can open in a new tab with <code>target="_blank"</code>.</p>
    `,
    starter: {
      html: `<h1>Links</h1>\n<p><a href="https://example.com" target="_blank" rel="noopener">Open Example.com</a></p>\n<p><a href="#section">Jump to section below</a></p>\n\n<h2 id="section">Section</h2>\n<p>You jumped here!</p>`,
      css: `body { font-family: system-ui; padding: 16px; }\na { font-weight: 700; }`,
      js: ``
    }
  },
  {
    id: "html-images",
    group: "HTML",
    title: "HTML Images",
    bodyHtml: `
      <p>Images use <code>&lt;img&gt;</code> with <code>src</code> and <code>alt</code>.</p>
      <pre><code>&lt;img src="..." alt="Description" width="300"&gt;</code></pre>
      <p>In this starter we use an SVG data URL so it works offline.</p>
    `,
    starter: {
      html: `<h1>Images</h1>\n<img id="pic" alt="Demo image" width="320"\nsrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='100%25' height='100%25' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='42'%3EDemo Image%3C/text%3E%3C/svg%3E">\n<p>Alt text helps accessibility and shows if the image fails to load.</p>`,
      css: `body { font-family: system-ui; padding: 16px; }\nimg { border-radius: 12px; border: 1px solid #ddd; }`,
      js: ``
    }
  },
  {
    id: "html-lists",
    group: "HTML",
    title: "HTML Lists",
    bodyHtml: `
      <p>Use unordered lists (<code>&lt;ul&gt;</code>) or ordered lists (<code>&lt;ol&gt;</code>).</p>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;Milk&lt;/li&gt;
  &lt;li&gt;Eggs&lt;/li&gt;
&lt;/ul&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Lists</h1>\n<h2>Unordered</h2>\n<ul>\n  <li>Milk</li>\n  <li>Eggs</li>\n  <li>Bread</li>\n</ul>\n<h2>Ordered</h2>\n<ol>\n  <li>Wake up</li>\n  <li>Code</li>\n  <li>Snack</li>\n</ol>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: ``
    }
  },
  {
    id: "html-tables",
    group: "HTML",
    title: "HTML Tables",
    bodyHtml: `
      <p>Tables have rows (<code>&lt;tr&gt;</code>), headers (<code>&lt;th&gt;</code>) and cells (<code>&lt;td&gt;</code>).</p>
      <pre><code>&lt;table&gt;
  &lt;tr&gt;&lt;th&gt;Name&lt;/th&gt;&lt;th&gt;Score&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Ava&lt;/td&gt;&lt;td&gt;95&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Tables</h1>\n<table>\n  <tr><th>Name</th><th>Score</th></tr>\n  <tr><td>Ava</td><td>95</td></tr>\n  <tr><td>Noah</td><td>88</td></tr>\n  <tr><td>Mia</td><td>91</td></tr>\n</table>`,
      css: `body { font-family: system-ui; padding: 16px; }\ntable { border-collapse: collapse; width: 360px; }\nth, td { border: 1px solid #ddd; padding: 8px 10px; }\nth { background: #f3f4f6; text-align: left; }`,
      js: ``
    }
  },
  {
    id: "html-forms",
    group: "HTML",
    title: "HTML Forms",
    bodyHtml: `
      <p>Forms collect user input. Use <code>&lt;input&gt;</code>, <code>&lt;label&gt;</code>, <code>&lt;select&gt;</code>, etc.</p>
      <p>This example prevents real submission and shows the values.</p>
    `,
    starter: {
      html: `<h1>Forms</h1>\n<form id="f">\n  <label>Name <input name="name" placeholder="Ada Lovelace"></label><br><br>\n  <label>Favorite language\n    <select name="lang">\n      <option>HTML</option>\n      <option>CSS</option>\n      <option selected>JavaScript</option>\n    </select>\n  </label><br><br>\n  <button>Submit</button>\n</form>\n<pre id="out"></pre>`,
      css: `body { font-family: system-ui; padding: 16px; }\ninput, select { padding: 8px; }`,
      js: `document.getElementById("f").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const fd = new FormData(e.target);\n  const obj = Object.fromEntries(fd.entries());\n  document.getElementById("out").textContent = JSON.stringify(obj, null, 2);\n});`
    }
  },
  {
    id: "html-semantics",
    group: "HTML",
    title: "HTML Semantic Elements",
    bodyHtml: `
      <p>Semantic tags describe meaning: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>.</p>
      <p>They help accessibility and readability.</p>
    `,
    starter: {
      html: `<header class="box"><h1>Site Header</h1></header>\n<nav class="box">Nav: <a href="#">Home</a> • <a href="#">Docs</a></nav>\n<main class="box">\n  <article>\n    <h2>Article</h2>\n    <p>This is an article inside main.</p>\n  </article>\n</main>\n<footer class="box">Footer</footer>`,
      css: `body { font-family: system-ui; padding: 16px; }\n.box { border: 1px solid #ddd; border-radius: 12px; padding: 12px; margin-bottom: 10px; }`,
      js: ``
    }
  },

  // --------------------
  // CSS LESSONS
  // --------------------
  {
    id: "css-intro",
    group: "CSS",
    title: "CSS Introduction",
    bodyHtml: `
      <p>CSS styles your HTML: colors, spacing, layout, and more.</p>
      <pre><code>h1 { color: tomato; }
.card { border: 1px solid #ccc; padding: 12px; }</code></pre>
    `,
    starter: {
      html: `<h1>CSS Demo</h1>\n<div class="card">This is a card.</div>`,
      css: `body { font-family: system-ui; padding: 16px; }\nh1 { color: tomato; }\n.card { border: 1px solid #ddd; padding: 12px; border-radius: 10px; }`,
      js: ``
    }
  },
  {
    id: "css-selectors",
    group: "CSS",
    title: "CSS Selectors",
    bodyHtml: `
      <p>Selectors target elements: by tag, class, id, attributes, etc.</p>
      <pre><code>p { ... }
.note { ... }
#main { ... }
a[href^="https"] { ... }</code></pre>
    `,
    starter: {
      html: `<h1 id="main">Selectors</h1>\n<p>Normal paragraph.</p>\n<p class="note">Important note.</p>\n<p><a href="https://example.com">Secure link</a></p>`,
      css: `body{font-family:system-ui;padding:16px;}\n#main{margin-bottom:6px;}\n.note{padding:10px;border-left:6px solid #60a5fa;background:#eff6ff;}\na[href^="https"]{font-weight:700;}`,
      js: ``
    }
  },
  {
    id: "css-box-model",
    group: "CSS",
    title: "CSS Box Model",
    bodyHtml: `
      <p>Every element is a box: content, padding, border, margin.</p>
      <pre><code>.box { margin: 16px; padding: 16px; border: 2px solid #000; }</code></pre>
    `,
    starter: {
      html: `<div class="box">Box Model</div>\n<div class="box">Another Box</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.box{background:#f3f4f6;margin:16px;padding:16px;border:2px solid #111827;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "css-colors",
    group: "CSS",
    title: "CSS Colors",
    bodyHtml: `
      <p>Colors can be named, hex, rgb/rgba, hsl/hsla.</p>
      <pre><code>.a { color: #ef4444; }
.b { background: rgb(59,130,246); }
.c { color: hsl(160 84% 39%); }</code></pre>
    `,
    starter: {
      html: `<h1>Colors</h1>\n<div class="row">\n  <div class="swatch a">#ef4444</div>\n  <div class="swatch b">rgb(59,130,246)</div>\n  <div class="swatch c">hsl(160 84% 39%)</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.row{display:flex;gap:10px;flex-wrap:wrap;}\n.swatch{padding:14px 16px;border-radius:12px;color:white;font-weight:800;}\n.a{background:#ef4444;}\n.b{background:rgb(59,130,246);}\n.c{background:hsl(160 84% 39%);}`,
      js: ``
    }
  },
  {
    id: "css-typography",
    group: "CSS",
    title: "CSS Typography",
    bodyHtml: `
      <p>Common text properties: <code>font-family</code>, <code>font-size</code>, <code>line-height</code>, <code>letter-spacing</code>.</p>
    `,
    starter: {
      html: `<h1>Typography</h1>\n<p class="lead">This is a lead paragraph with larger type.</p>\n<p>Regular paragraph text goes here. Try adjusting line-height.</p>`,
      css: `body{font-family:system-ui;padding:16px;}\n.lead{font-size:18px;line-height:1.7;letter-spacing:0.2px;}\np{line-height:1.6;}`,
      js: ``
    }
  },
  {
    id: "css-flexbox",
    group: "CSS",
    title: "CSS Flexbox",
    bodyHtml: `
      <p>Flexbox is great for aligning items in a row/column.</p>
      <pre><code>.row { display:flex; gap:12px; justify-content:space-between; }</code></pre>
    `,
    starter: {
      html: `<h1>Flexbox</h1>\n<div class="row">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.row{display:flex;gap:12px;}\n.card{flex:1;border:1px solid #ddd;border-radius:12px;padding:14px;background:#f9fafb;text-align:center;font-weight:800;}`,
      js: ``
    }
  },
  {
    id: "css-grid",
    group: "CSS",
    title: "CSS Grid",
    bodyHtml: `
      <p>Grid is great for 2D layouts (rows + columns).</p>
      <pre><code>.grid { display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; }</code></pre>
    `,
    starter: {
      html: `<h1>Grid</h1>\n<div class="grid">\n  <div class="tile">A</div>\n  <div class="tile">B</div>\n  <div class="tile">C</div>\n  <div class="tile">D</div>\n  <div class="tile">E</div>\n  <div class="tile">F</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:560px;}\n.tile{border:1px solid #ddd;border-radius:12px;padding:18px;background:#f3f4f6;text-align:center;font-weight:900;}`,
      js: ``
    }
  },
  {
    id: "css-responsive",
    group: "CSS",
    title: "Responsive Design",
    bodyHtml: `
      <p>Use media queries to adapt layout to screen size.</p>
      <pre><code>@media (max-width: 600px) { .row { flex-direction: column; } }</code></pre>
    `,
    starter: {
      html: `<h1>Responsive</h1>\n<p>Resize your browser window to see the layout change.</p>\n<div class="row">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card">Card 3</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.row{display:flex;gap:12px;}\n.card{flex:1;border:1px solid #ddd;border-radius:12px;padding:14px;background:#f9fafb;}\n@media (max-width: 600px){.row{flex-direction:column;}}`,
      js: ``
    }
  },

  // --------------------
  // JAVASCRIPT LESSONS
  // --------------------
  {
    id: "js-intro",
    group: "JavaScript",
    title: "JavaScript Introduction",
    bodyHtml: `
      <p>JavaScript adds interactivity: events, DOM updates, fetching data, and more.</p>
      <pre><code>document.querySelector("button")
  .addEventListener("click", () =&gt; console.log("clicked"));</code></pre>
    `,
    starter: {
      html: `<h1>JS Demo</h1>\n<p id="out">Not clicked yet.</p>\n<button>Click</button>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: `document.querySelector("button").addEventListener("click", () => {\n  document.getElementById("out").textContent = "Clicked!";\n});`
    }
  },
  {
    id: "js-variables",
    group: "JavaScript",
    title: "Variables (let, const)",
    bodyHtml: `
      <p>Use <code>const</code> for values that don’t change and <code>let</code> for ones that do.</p>
      <pre><code>const name = "Ada";
let count = 0;
count++;</code></pre>
    `,
    starter: {
      html: `<h1>Variables</h1>\n<p id="out"></p>\n<button id="inc">Increment</button>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;}`,
      js: `const name = "Ada";\nlet count = 0;\nconst out = document.getElementById("out");\nfunction render(){ out.textContent = name + " count = " + count; }\nrender();\ndocument.getElementById("inc").onclick = () => { count++; render(); };`
    }
  },
  {
    id: "js-functions",
    group: "JavaScript",
    title: "Functions",
    bodyHtml: `
      <p>Functions bundle code you can reuse.</p>
      <pre><code>function add(a,b){ return a+b; }
const add2 = (a,b) =&gt; a + b;</code></pre>
    `,
    starter: {
      html: `<h1>Functions</h1>\n<p id="out"></p>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js: `function add(a,b){ return a+b; }\nconst add2 = (a,b) => a + b;\ndocument.getElementById("out").textContent = "add(2,3)=" + add(2,3) + " | add2(5,7)=" + add2(5,7);`
    }
  },
  {
    id: "js-dom",
    group: "JavaScript",
    title: "DOM Manipulation",
    bodyHtml: `
      <p>The DOM is the page structure. You can select and update elements.</p>
      <pre><code>document.getElementById("x").textContent = "Hello";</code></pre>
    `,
    starter: {
      html: `<h1>DOM</h1>\n<input id="name" placeholder="Type your name" />\n<button id="go">Update</button>\n<p id="msg"></p>`,
      css: `body{font-family:system-ui;padding:16px;}\ninput{padding:10px;border:1px solid #ddd;border-radius:10px;}\nbutton{padding:10px 12px;margin-left:8px;}`,
      js: `document.getElementById("go").onclick = () => {\n  const name = document.getElementById("name").value || "friend";\n  document.getElementById("msg").textContent = "Hello, " + name + "!";\n};`
    }
  },
  {
    id: "js-events",
    group: "JavaScript",
    title: "Events",
    bodyHtml: `
      <p>Events run code when something happens (click, input, submit...).</p>
      <pre><code>el.addEventListener("input", handler)</code></pre>
    `,
    starter: {
      html: `<h1>Events</h1>\n<label>Live count: <input id="t" placeholder="Type here"></label>\n<p id="out"></p>`,
      css: `body{font-family:system-ui;padding:16px;}\ninput{padding:10px;border:1px solid #ddd;border-radius:10px;}`,
      js: `const t = document.getElementById("t");\nconst out = document.getElementById("out");\nfunction render(){ out.textContent = "Length: " + t.value.length; }\nt.addEventListener("input", render);\nrender();`
    }
  },
  {
    id: "js-arrays",
    group: "JavaScript",
    title: "Arrays",
    bodyHtml: `
      <p>Arrays store lists. Useful methods: <code>push</code>, <code>map</code>, <code>filter</code>.</p>
    `,
    starter: {
      html: `<h1>Arrays</h1>\n<button id="add">Add item</button>\n<ul id="list"></ul>`,
      css: `body{font-family:system-ui;padding:16px;}\nli{margin:4px 0;}`,
      js: `let items = ["Apple", "Banana"];\nconst ul = document.getElementById("list");\nfunction render(){\n  ul.innerHTML = items.map(x => "<li>" + x + "</li>").join("");\n}\nrender();\ndocument.getElementById("add").onclick = () => {\n  items.push("Item " + (items.length + 1));\n  render();\n};`
    }
  },
  {
    id: "js-objects",
    group: "JavaScript",
    title: "Objects",
    bodyHtml: `
      <p>Objects group data with keys.</p>
      <pre><code>const user = { name: "Ada", score: 10 };</code></pre>
    `,
    starter: {
      html: `<h1>Objects</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js: `const user = { name: "Ada", score: 10, tags: ["math", "code"] };\nuser.score += 5;\ndocument.getElementById("out").textContent = JSON.stringify(user, null, 2);`
    }
  },
  {
    id: "js-fetch",
    group: "JavaScript",
    title: "Fetch (HTTP Requests)",
    bodyHtml: `
      <p><code>fetch()</code> loads data from a URL. In real apps you’d call APIs.</p>
      <p>For an offline-safe demo, we fetch a local data URL.</p>
    `,
    starter: {
      html: `<h1>Fetch</h1>\n<button id="load">Load data</button>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;}`,
      js: `const url = "data:application/json,%7B%22message%22%3A%22Hello%20from%20fetch()%22%2C%22items%22%3A%5B1%2C2%2C3%5D%7D";\ndocument.getElementById("load").onclick = async () => {\n  const res = await fetch(url);\n  const data = await res.json();\n  document.getElementById("out").textContent = JSON.stringify(data, null, 2);\n};`
    }
  }
];
