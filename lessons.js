// lessons.js
window.LESSONS = [
  // HTML
  {
    id: "html-intro",
    group: "HTML",
    title: "HTML Introduction",
    bodyHtml: `
      <p>HTML is the structure of the web. It defines content using elements.</p>
      <h2>Example</h2>
      <pre><code>&lt;h1&gt;Hello&lt;/h1&gt;
&lt;p&gt;This is a paragraph.&lt;/p&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Hello!</h1>\n<p>Edit the code and click Run.</p>\n<button id="btn">Click me</button>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: `document.getElementById("btn").onclick = () => alert("Nice!");`
    }
  },
  {
    id: "html-headings",
    group: "HTML",
    title: "HTML Headings",
    bodyHtml: `
      <p>Headings go from <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>.</p>
      <pre><code>&lt;h1&gt;Big&lt;/h1&gt;
&lt;h2&gt;Smaller&lt;/h2&gt;</code></pre>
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
      <p>Paragraphs use the <code>&lt;p&gt;</code> tag.</p>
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
      <p>Links use <code>&lt;a href=""&gt;</code>.</p>
      <pre><code>&lt;a href="https://example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Links</h1>\n<p><a href="https://example.com" target="_blank" rel="noopener">Open Example.com</a></p>\n<p><a href="#section">Jump to section below</a></p>\n\n<h2 id="section">Section</h2>\n<p>You jumped here!</p>`,
      css: `body { font-family: system-ui; padding: 16px; }\na { font-weight: 800; }`,
      js: ``
    }
  },
  {
    id: "html-images",
    group: "HTML",
    title: "HTML Images",
    bodyHtml: `
      <p>Images use <code>&lt;img&gt;</code> with <code>src</code> and <code>alt</code>.</p>
    `,
    starter: {
      html: `<h1>Images</h1>\n<img alt="Demo image" width="320"\nsrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='360'%3E%3Crect width='100%25' height='100%25' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='42'%3EDemo%20Image%3C/text%3E%3C/svg%3E">\n<p>Alt text helps accessibility.</p>`,
      css: `body { font-family: system-ui; padding: 16px; }\nimg { border-radius: 12px; border: 1px solid #ddd; }`,
      js: ``
    }
  },
  {
    id: "html-lists",
    group: "HTML",
    title: "HTML Lists",
    bodyHtml: `
      <p>Lists can be unordered (<code>&lt;ul&gt;</code>) or ordered (<code>&lt;ol&gt;</code>).</p>
    `,
    starter: {
      html: `<h1>Lists</h1>\n<ul>\n  <li>Milk</li>\n  <li>Eggs</li>\n  <li>Bread</li>\n</ul>\n<ol>\n  <li>Wake up</li>\n  <li>Code</li>\n  <li>Snack</li>\n</ol>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: ``
    }
  },
  {
    id: "html-tables",
    group: "HTML",
    title: "HTML Tables",
    bodyHtml: `
      <p>Tables have rows, headers, and cells.</p>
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
    bodyHtml: `<p>Forms collect user input. This demo prints submitted values.</p>`,
    starter: {
      html: `<h1>Forms</h1>\n<form id="f">\n  <label>Name <input name="name" placeholder="Ada Lovelace"></label><br><br>\n  <label>Favorite language\n    <select name="lang">\n      <option>HTML</option>\n      <option>CSS</option>\n      <option selected>JavaScript</option>\n    </select>\n  </label><br><br>\n  <button>Submit</button>\n</form>\n<pre id="out"></pre>`,
      css: `body { font-family: system-ui; padding: 16px; }\ninput, select { padding: 8px; }`,
      js: `document.getElementById("f").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const fd = new FormData(e.target);\n  const obj = Object.fromEntries(fd.entries());\n  document.getElementById("out").textContent = JSON.stringify(obj, null, 2);\n});`
    }
  },

  // CSS
  {
    id: "css-intro",
    group: "CSS",
    title: "CSS Introduction",
    bodyHtml: `<p>CSS styles HTML: colors, spacing, layout.</p>`,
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
    bodyHtml: `<p>Selectors target elements by tag, class, id, attributes.</p>`,
    starter: {
      html: `<h1 id="main">Selectors</h1>\n<p>Normal paragraph.</p>\n<p class="note">Important note.</p>\n<p><a href="https://example.com">Secure link</a></p>`,
      css: `body{font-family:system-ui;padding:16px;}\n#main{margin-bottom:6px;}\n.note{padding:10px;border-left:6px solid #60a5fa;background:#eff6ff;}\na[href^="https"]{font-weight:800;}`,
      js: ``
    }
  },
  {
    id: "css-box-model",
    group: "CSS",
    title: "CSS Box Model",
    bodyHtml: `<p>Every element is a box: content, padding, border, margin.</p>`,
    starter: {
      html: `<div class="box">Box Model</div>\n<div class="box">Another Box</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.box{background:#f3f4f6;margin:16px;padding:16px;border:2px solid #111827;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "css-flexbox",
    group: "CSS",
    title: "CSS Flexbox",
    bodyHtml: `<p>Flexbox aligns items in a row/column.</p>`,
    starter: {
      html: `<h1>Flexbox</h1>\n<div class="row">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.row{display:flex;gap:12px;}\n.card{flex:1;border:1px solid #ddd;border-radius:12px;padding:14px;background:#f9fafb;text-align:center;font-weight:900;}`,
      js: ``
    }
  },
  {
    id: "css-grid",
    group: "CSS",
    title: "CSS Grid",
    bodyHtml: `<p>Grid is great for 2D layouts.</p>`,
    starter: {
      html: `<h1>Grid</h1>\n<div class="grid">\n  <div class="tile">A</div>\n  <div class="tile">B</div>\n  <div class="tile">C</div>\n  <div class="tile">D</div>\n  <div class="tile">E</div>\n  <div class="tile">F</div>\n</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:560px;}\n.tile{border:1px solid #ddd;border-radius:12px;padding:18px;background:#f3f4f6;text-align:center;font-weight:900;}`,
      js: ``
    }
  },

  // JavaScript
  {
    id: "js-intro",
    group: "JavaScript",
    title: "JavaScript Introduction",
    bodyHtml: `<p>JavaScript adds interactivity: events and DOM updates.</p>`,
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
    bodyHtml: `<p>Use <code>const</code> for values that don’t change and <code>let</code> for ones that do.</p>`,
    starter: {
      html: `<h1>Variables</h1>\n<p id="out"></p>\n<button id="inc">Increment</button>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;}`,
      js: `const name = "Ada";\nlet count = 0;\nconst out = document.getElementById("out");\nfunction render(){ out.textContent = name + " count = " + count; }\nrender();\ndocument.getElementById("inc").onclick = () => { count++; render(); };`
    }
  },
  {
    id: "js-dom",
    group: "JavaScript",
    title: "DOM Manipulation",
    bodyHtml: `<p>Select elements and update them.</p>`,
    starter: {
      html: `<h1>DOM</h1>\n<input id="name" placeholder="Type your name" />\n<button id="go">Update</button>\n<p id="msg"></p>`,
      css: `body{font-family:system-ui;padding:16px;}\ninput{padding:10px;border:1px solid #ddd;border-radius:10px;}\nbutton{padding:10px 12px;margin-left:8px;}`,
      js: `document.getElementById("go").onclick = () => {\n  const name = document.getElementById("name").value || "friend";\n  document.getElementById("msg").textContent = "Hello, " + name + "!";\n};`
    }
  },
  {
    id: "js-arrays",
    group: "JavaScript",
    title: "Arrays",
    bodyHtml: `<p>Arrays store lists. Use <code>push</code>, <code>map</code>, etc.</p>`,
    starter: {
      html: `<h1>Arrays</h1>\n<button id="add">Add item</button>\n<ul id="list"></ul>`,
      css: `body{font-family:system-ui;padding:16px;}\nli{margin:4px 0;}`,
      js: `let items = ["Apple", "Banana"];\nconst ul = document.getElementById("list");\nfunction render(){ ul.innerHTML = items.map(x => "<li>" + x + "</li>").join(""); }\nrender();\ndocument.getElementById("add").onclick = () => { items.push("Item " + (items.length + 1)); render(); };`
    }
  }
];
