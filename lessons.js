// lessons.js
// FULL curriculum: HTML + CSS + JavaScript + Catalog (Color Catalog)
// Each lesson has: id, group, title, bodyHtml, starter{html, css, js}

window.LESSONS = [
  // ============================
  // START HERE
  // ============================
  {
    id: "welcome",
    group: "Start Here",
    title: "Welcome",
    bodyHtml: `
      <p>Welcome to Learn Web, a modern learning hub for HTML, CSS, JavaScript, and popular programming languages.</p>
      <div class="callout">
        <strong>We are a competitor.</strong> This site is independent and not affiliated with other tutorial platforms.
      </div>
      <div class="callout">
        <strong>Tip:</strong> Every lesson includes a starter example. Click <b>Try It Yourself</b> to edit the code and run it instantly.
      </div>

      <h2>What you can learn</h2>
      <ul>
        <li>HTML structure and semantic tags</li>
        <li>CSS styling, colors, layout, and responsive design</li>
        <li>JavaScript for interactivity and data</li>
        <li>Programming languages like Python, Java, C++, C#, PHP, SQL, Ruby, Go, Rust, and more</li>
      </ul>

      <h2>Quick links</h2>
      <div class="link-grid">
        <a class="link-card" href="#/lesson/html-intro">
          <strong>HTML</strong>
          <small>Start building web pages</small>
        </a>
        <a class="link-card" href="#/lesson/css-intro">
          <strong>CSS</strong>
          <small>Style your pages</small>
        </a>
        <a class="link-card" href="#/lesson/js-intro">
          <strong>JavaScript</strong>
          <small>Add interactivity</small>
        </a>
        <a class="link-card" href="#/lesson/catalog-colors">
          <strong>Color Gallery</strong>
          <small>Names, hex, RGB</small>
        </a>
        <a class="link-card" href="#/lesson/python-intro">
          <strong>Programming</strong>
          <small>Popular languages</small>
        </a>
      </div>
    `,
    starter: {
      html: `<h1>Welcome!</h1>\n<p>Open a lesson on the left, then click <strong>Try It Yourself</strong>.</p>\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>`,
      css: `body{font-family:system-ui;padding:16px;line-height:1.6;}\nh1{color:#0b6e4f;}\nul{padding-left:18px;}`,
      js: ``
    }
  },
  {
    id: "tryit-guide",
    group: "Start Here",
    title: "Try It Editor Guide",
    bodyHtml: `
      <p>The Try It editor lets you experiment with HTML, CSS, and JavaScript side-by-side.</p>
      <ol>
        <li>Choose a lesson</li>
        <li>Click <b>Try It Yourself</b></li>
        <li>Edit the code and hit <b>Run</b></li>
      </ol>
      <div class="callout">
        <strong>Note:</strong> The editor runs HTML/CSS/JS in your browser. For other languages, we provide examples you can copy into your own tools.
      </div>
      <p>Use the <b>Assets</b> bar to upload images or extra stylesheets, then insert them into your HTML.</p>
    `,
    starter: {
      html: `<h1>Try It Editor</h1>\n<p>Edit the HTML, CSS, and JavaScript tabs, then click Run.</p>\n<button id="hello">Say Hi</button>\n<p id="msg"></p>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;border-radius:10px;border:1px solid #ddd;font-weight:900;cursor:pointer;}`,
      js: `document.getElementById("hello").onclick=()=>{document.getElementById("msg").textContent="Hello from the editor!";};`
    }
  },

  // ============================
  // CATALOG
  // ============================
  {
    id: "catalog-colors",
    group: "Catalog",
    title: "Color Gallery (Names + Hex + RGB)",
    bodyHtml: `
      <p>This is a quick reference for popular CSS color names and their hex/RGB values.</p>
      <p>Tip: Hex colors can be 6-digit (like <code>#000000</code>) or short 3-digit (like <code>#000</code>) when each pair repeats.</p>

      <h2>Colors</h2>
      <table class="table">
        <tr>
          <th>Swatch</th>
          <th>Name</th>
          <th>Hex (6-digit)</th>
          <th>Short Hex</th>
          <th>RGB</th>
        </tr>

        <tr><td><span class="swatch" style="background:#000000"></span></td><td><code>Black</code></td><td><code>#000000</code></td><td><code>#000</code></td><td><code>rgb(0, 0, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#FFFFFF"></span></td><td><code>White</code></td><td><code>#FFFFFF</code></td><td><code>#FFF</code></td><td><code>rgb(255, 255, 255)</code></td></tr>
        <tr><td><span class="swatch" style="background:#808080"></span></td><td><code>Gray</code></td><td><code>#808080</code></td><td>—</td><td><code>rgb(128, 128, 128)</code></td></tr>
        <tr><td><span class="swatch" style="background:#C0C0C0"></span></td><td><code>Silver</code></td><td><code>#C0C0C0</code></td><td>—</td><td><code>rgb(192, 192, 192)</code></td></tr>

        <tr><td><span class="swatch" style="background:#FF0000"></span></td><td><code>Red</code></td><td><code>#FF0000</code></td><td><code>#F00</code></td><td><code>rgb(255, 0, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#00FF00"></span></td><td><code>Lime</code></td><td><code>#00FF00</code></td><td><code>#0F0</code></td><td><code>rgb(0, 255, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#0000FF"></span></td><td><code>Blue</code></td><td><code>#0000FF</code></td><td><code>#00F</code></td><td><code>rgb(0, 0, 255)</code></td></tr>
        <tr><td><span class="swatch" style="background:#FFFF00"></span></td><td><code>Yellow</code></td><td><code>#FFFF00</code></td><td><code>#FF0</code></td><td><code>rgb(255, 255, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#00FFFF"></span></td><td><code>Cyan</code></td><td><code>#00FFFF</code></td><td><code>#0FF</code></td><td><code>rgb(0, 255, 255)</code></td></tr>
        <tr><td><span class="swatch" style="background:#FF00FF"></span></td><td><code>Magenta</code></td><td><code>#FF00FF</code></td><td><code>#F0F</code></td><td><code>rgb(255, 0, 255)</code></td></tr>

        <tr><td><span class="swatch" style="background:#FFA500"></span></td><td><code>Orange</code></td><td><code>#FFA500</code></td><td>—</td><td><code>rgb(255, 165, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#1E90FF"></span></td><td><code>DodgerBlue</code></td><td><code>#1E90FF</code></td><td>—</td><td><code>rgb(30, 144, 255)</code></td></tr>
        <tr><td><span class="swatch" style="background:#87CEEB"></span></td><td><code>SkyBlue</code></td><td><code>#87CEEB</code></td><td>—</td><td><code>rgb(135, 206, 235)</code></td></tr>
        <tr><td><span class="swatch" style="background:#008000"></span></td><td><code>Green</code></td><td><code>#008000</code></td><td>—</td><td><code>rgb(0, 128, 0)</code></td></tr>
        <tr><td><span class="swatch" style="background:#800080"></span></td><td><code>Purple</code></td><td><code>#800080</code></td><td>—</td><td><code>rgb(128, 0, 128)</code></td></tr>
        <tr><td><span class="swatch" style="background:#FFC0CB"></span></td><td><code>Pink</code></td><td><code>#FFC0CB</code></td><td>—</td><td><code>rgb(255, 192, 203)</code></td></tr>
        <tr><td><span class="swatch" style="background:#A52A2A"></span></td><td><code>Brown</code></td><td><code>#A52A2A</code></td><td>—</td><td><code>rgb(165, 42, 42)</code></td></tr>
      </table>

      <h2>Try it</h2>
      <p>Click <b>Try It Yourself</b> to experiment with colors in the editor.</p>
    `,
    starter: {
      html: `<h1>Color Playground</h1>\n<p class="demo">Change my color!</p>\n<div class="box"></div>\n<p>Try changing <code>DodgerBlue</code> to <code>#FF00FF</code> or <code>rgb(255, 0, 0)</code>.</p>`,
      css: `body{font-family:system-ui;padding:16px;}\n.demo{color:DodgerBlue;font-weight:900;}\n.box{width:260px;height:140px;border-radius:14px;background:Gold;border:1px solid #e5e7eb;}`,
      js: ``
    }
  },

  // ============================
  // HTML
  // ============================
  {
    id: "html-intro",
    group: "HTML",
    title: "HTML Introduction",
    bodyHtml: `
      <p>HTML is the structure of the web. It uses elements (tags) to describe content.</p>
      <p>A full HTML page has a <code>&lt;head&gt;</code> for metadata and a <code>&lt;body&gt;</code> for visible content.</p>
      <h2>Example</h2>
      <pre><code>&lt;!doctype html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8"&gt;
    &lt;title&gt;My Page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Hello&lt;/h1&gt;
    &lt;p&gt;This is a paragraph.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Hello!</h1>\n<p>Edit the code and click Run.</p>\n<button id="btn">Click me</button>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;border-radius:10px;border:1px solid #ddd;}`,
      js: `document.getElementById("btn").onclick=()=>alert("Nice!");`
    }
  },
  {
    id: "html-basic",
    group: "HTML",
    title: "HTML Basic Page",
    bodyHtml: `
      <p>A basic page has content inside the <code>&lt;body&gt;</code>.</p>
      <pre><code>&lt;h1&gt;Title&lt;/h1&gt;
&lt;p&gt;Text...&lt;/p&gt;</code></pre>
    `,
    starter: {
      html: `<h1>My First Page</h1>\n<p>This is a basic page.</p>`,
      css: `body{font-family:system-ui;padding:16px;line-height:1.6;}`,
      js: ``
    }
  },
  {
    id: "html-headings",
    group: "HTML",
    title: "HTML Headings",
    bodyHtml: `<p>Headings go from <code>&lt;h1&gt;</code> (largest) to <code>&lt;h6&gt;</code> (smallest).</p>`,
    starter: {
      html: `<h1>Heading 1</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n<h4>Heading 4</h4>\n<h5>Heading 5</h5>\n<h6>Heading 6</h6>\n<p>Use headings to structure your page.</p>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js: ``
    }
  },
  {
    id: "html-paragraphs",
    group: "HTML",
    title: "HTML Paragraphs",
    bodyHtml: `<p>Use <code>&lt;p&gt;</code> for paragraphs. Control spacing with CSS.</p>`,
    starter: {
      html: `<p>This is paragraph one.</p>\n<p>This is paragraph two.</p>\n<p><b>Tip:</b> Use CSS margins for spacing.</p>`,
      css: `body{font-family:system-ui;padding:16px;line-height:1.7;}\np{margin:0 0 12px;}`,
      js: ``
    }
  },
  {
    id: "html-formatting",
    group: "HTML",
    title: "HTML Text Formatting",
    bodyHtml: `<p>Common tags: <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;code&gt;</code>.</p>`,
    starter: {
      html: `<p><strong>Strong</strong> and <em>emphasis</em> help meaning.</p>\n<p><mark>Marked text</mark> highlights.</p>\n<p>Inline code: <code>console.log("hi")</code></p>`,
      css: `body{font-family:system-ui;padding:16px;}\ncode{background:#f3f4f6;padding:2px 6px;border-radius:8px;}`,
      js: ``
    }
  },
  {
    id: "html-links",
    group: "HTML",
    title: "HTML Links",
    bodyHtml: `<p>Links use <code>&lt;a href=""&gt;</code>. Use <code>target="_blank"</code> + <code>rel="noopener"</code> for safety.</p>`,
    starter: {
      html: `<h1>Links</h1>\n<p><a href="https://example.com" target="_blank" rel="noopener">Open example.com</a></p>\n<p><a href="#section">Jump down</a></p>\n\n<h2 id="section">Section</h2>\n<p>You jumped here.</p>`,
      css: `body{font-family:system-ui;padding:16px;}\na{font-weight:900;}`,
      js: ``
    }
  },
  {
    id: "html-images",
    group: "HTML",
    title: "HTML Images",
    bodyHtml: `<p>Images use <code>&lt;img&gt;</code> with <code>src</code> and <code>alt</code>.</p>`,
    starter: {
      html:
`<h1>Images</h1>
<img alt="Demo image" width="360"
src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='450'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23a5b4fc'/%3E%3Cstop offset='1' stop-color='%2399f6e4'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='48' fill='%230f172a'%3EDemo%20Image%3C/text%3E%3C/svg%3E">
<p>Alt text is important for accessibility.</p>`,
      css: `body{font-family:system-ui;padding:16px;}\nimg{border-radius:14px;border:1px solid #ddd;max-width:100%;height:auto;}`,
      js: ``
    }
  },
  {
    id: "html-lists",
    group: "HTML",
    title: "HTML Lists",
    bodyHtml: `<p>Use <code>&lt;ul&gt;</code> (bullets) and <code>&lt;ol&gt;</code> (numbers).</p>`,
    starter: {
      html: `<h1>Lists</h1>\n<h2>Unordered</h2>\n<ul>\n  <li>Milk</li>\n  <li>Eggs</li>\n  <li>Bread</li>\n</ul>\n<h2>Ordered</h2>\n<ol>\n  <li>Wake up</li>\n  <li>Code</li>\n  <li>Snack</li>\n</ol>`,
      css: `body{font-family:system-ui;padding:16px;}\nh2{margin-top:18px;}`,
      js: ``
    }
  },
  {
    id: "html-tables",
    group: "HTML",
    title: "HTML Tables",
    bodyHtml: `<p>Tables use <code>&lt;table&gt;</code>, rows <code>&lt;tr&gt;</code>, headers <code>&lt;th&gt;</code>, and cells <code>&lt;td&gt;</code>.</p>`,
    starter: {
      html: `<h1>Tables</h1>\n<table>\n  <tr><th>Name</th><th>Score</th></tr>\n  <tr><td>Ava</td><td>95</td></tr>\n  <tr><td>Noah</td><td>88</td></tr>\n  <tr><td>Mia</td><td>91</td></tr>\n</table>`,
      css:
`body{font-family:system-ui;padding:16px;}
table{border-collapse:collapse;min-width:360px;max-width:100%;}
th,td{border:1px solid #e5e7eb;padding:10px;}
th{background:#f3f4f6;text-align:left;}`,
      js: ``
    }
  },
  {
    id: "html-forms",
    group: "HTML",
    title: "HTML Forms",
    bodyHtml: `<p>Forms collect user input. Handle submit in JavaScript.</p>`,
    starter: {
      html:
`<h1>Forms</h1>
<form id="f">
  <label>Name<br><input name="name" placeholder="Ada Lovelace"></label><br><br>
  <label>Favorite language<br>
    <select name="lang">
      <option>HTML</option>
      <option>CSS</option>
      <option selected>JavaScript</option>
    </select>
  </label><br><br>
  <button>Submit</button>
</form>
<pre id="out"></pre>`,
      css:
`body{font-family:system-ui;padding:16px;}
input,select{padding:10px;border:1px solid #ddd;border-radius:10px;min-width:260px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;background:#fff;font-weight:900;cursor:pointer;}`,
      js:
`document.getElementById("f").addEventListener("submit",(e)=>{
  e.preventDefault();
  const obj = Object.fromEntries(new FormData(e.target).entries());
  document.getElementById("out").textContent = JSON.stringify(obj,null,2);
});`
    }
  },
  {
    id: "html-semantics",
    group: "HTML",
    title: "Semantic Elements",
    bodyHtml: `<p>Semantic tags describe meaning: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>.</p>`,
    starter: {
      html:
`<header class="box"><h1>Header</h1></header>
<nav class="box">Nav: <a href="#">Home</a> • <a href="#">Docs</a></nav>
<main class="box">
  <article>
    <h2>Article title</h2>
    <p>Semantic HTML improves accessibility and structure.</p>
  </article>
</main>
<footer class="box">Footer</footer>`,
      css:
`body{font-family:system-ui;padding:16px;}
.box{border:1px solid #e5e7eb;border-radius:14px;padding:12px;margin:10px 0;}
a{font-weight:900;}`,
      js: ``
    }
  },

  // ============================
  // CSS
  // ============================
  {
    id: "css-intro",
    group: "CSS",
    title: "CSS Introduction",
    bodyHtml: `
      <p>CSS styles HTML: colors, spacing, typography, and layout.</p>
      <p>Rules are written as <code>selector { property: value; }</code>.</p>
      <pre><code>h1 {
  color: #2563eb;
  margin-bottom: 8px;
}
.card {
  padding: 12px;
  border-radius: 12px;
}</code></pre>
    `,
    starter: {
      html: `<h1>CSS Demo</h1>\n<div class="card">This is a card.</div>`,
      css:
`body{font-family:system-ui;padding:16px;}
h1{color:#2563eb;}
.card{border:1px solid #e5e7eb;padding:14px;border-radius:14px;background:#f8fafc;}`,
      js: ``
    }
  },
  {
    id: "css-selectors",
    group: "CSS",
    title: "Selectors",
    bodyHtml: `<p>Selectors target elements by tag, class, id, and attributes.</p>`,
    starter: {
      html:
`<h1 id="main">Selectors</h1>
<p>Normal paragraph.</p>
<p class="note">Important note.</p>
<p><a href="https://example.com">Secure link</a></p>`,
      css:
`body{font-family:system-ui;padding:16px;}
#main{margin-bottom:8px;}
.note{padding:12px;border-left:6px solid #60a5fa;background:#eff6ff;border-radius:10px;}
a[href^="https"]{font-weight:900;}`,
      js: ``
    }
  },
  {
    id: "css-box-model",
    group: "CSS",
    title: "Box Model",
    bodyHtml: `<p>Every element is a box: content, padding, border, margin.</p>`,
    starter: {
      html: `<div class="box">Box 1</div>\n<div class="box">Box 2</div>`,
      css:
`body{font-family:system-ui;padding:16px;}
.box{margin:16px;padding:16px;border:2px solid #111827;border-radius:14px;background:#f3f4f6;}`,
      js: ``
    }
  },
  {
    id: "css-colors",
    group: "CSS",
    title: "Colors",
    bodyHtml: `<p>Use hex, rgb/rgba, hsl/hsla, or named colors.</p>`,
    starter: {
      html:
`<h1>Colors</h1>
<div class="row">
  <div class="sw a">Hex</div>
  <div class="sw b">RGB</div>
  <div class="sw c">HSL</div>
</div>`,
      css:
`body{font-family:system-ui;padding:16px;}
.row{display:flex;gap:10px;flex-wrap:wrap;}
.sw{color:white;font-weight:900;padding:16px;border-radius:14px;min-width:120px;text-align:center;}
.a{background:#ef4444;}
.b{background:rgb(59,130,246);}
.c{background:hsl(160 84% 39%);}`,
      js: ``
    }
  },
  {
    id: "css-typography",
    group: "CSS",
    title: "Typography",
    bodyHtml: `<p>Control font-family, size, weight, line-height, and spacing.</p>`,
    starter: {
      html:
`<h1>Typography</h1>
<p class="lead">This is a lead paragraph.</p>
<p>Try changing <code>line-height</code> and <code>letter-spacing</code>.</p>`,
      css:
`body{font-family:system-ui;padding:16px;}
.lead{font-size:18px;line-height:1.8;letter-spacing:.2px;}
code{background:#f3f4f6;padding:2px 6px;border-radius:8px;}`,
      js: ``
    }
  },
  {
    id: "css-flexbox",
    group: "CSS",
    title: "Flexbox",
    bodyHtml: `<p>Flexbox aligns items in one direction (row/column).</p>`,
    starter: {
      html:
`<h1>Flexbox</h1>
<div class="row">
  <div class="card">One</div>
  <div class="card">Two</div>
  <div class="card">Three</div>
</div>`,
      css:
`body{font-family:system-ui;padding:16px;}
.row{display:flex;gap:12px;}
.card{flex:1;padding:16px;border:1px solid #e5e7eb;border-radius:14px;background:#f8fafc;text-align:center;font-weight:900;}
@media (max-width:600px){.row{flex-direction:column;}}`,
      js: ``
    }
  },
  {
    id: "css-grid",
    group: "CSS",
    title: "Grid",
    bodyHtml: `<p>Grid is best for 2D layouts (rows and columns).</p>`,
    starter: {
      html:
`<h1>Grid</h1>
<div class="grid">
  <div class="tile">A</div><div class="tile">B</div><div class="tile">C</div>
  <div class="tile">D</div><div class="tile">E</div><div class="tile">F</div>
</div>`,
      css:
`body{font-family:system-ui;padding:16px;}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:560px;}
.tile{padding:18px;border:1px solid #e5e7eb;border-radius:14px;background:#f3f4f6;text-align:center;font-weight:900;}
@media (max-width:600px){.grid{grid-template-columns:repeat(2,1fr);}}`,
      js: ``
    }
  },
  {
    id: "css-position",
    group: "CSS",
    title: "Position",
    bodyHtml: `<p>Position lets you place elements: relative, absolute, fixed, sticky.</p>`,
    starter: {
      html:
`<h1>Position</h1>
<div class="wrap">
  <div class="badge">NEW</div>
  <div class="card">A card with an absolute badge.</div>
</div>
<p class="tip">Scroll to see the fixed button.</p>
<button class="fixed">Fixed</button>`,
      css:
`body{font-family:system-ui;padding:16px;min-height:140vh;}
.wrap{position:relative;max-width:420px;}
.card{border:1px solid #e5e7eb;border-radius:14px;padding:18px;background:#f8fafc;}
.badge{position:absolute;top:-10px;left:-10px;background:#2563eb;color:white;padding:6px 10px;border-radius:999px;font-weight:900;}
.fixed{position:fixed;right:16px;bottom:16px;padding:10px 12px;border-radius:12px;border:0;background:#111827;color:white;font-weight:900;cursor:pointer;}
.tip{color:#6b7280;}`,
      js: `document.querySelector(".fixed").onclick=()=>alert("Fixed button!");`
    }
  },

  // ============================
  // JavaScript
  // ============================
  {
    id: "js-intro",
    group: "JavaScript",
    title: "JavaScript Introduction",
    bodyHtml: `
      <p>JavaScript adds interactivity: events, DOM updates, data, and logic.</p>
      <p>Use it to listen for clicks, update text, or fetch data.</p>
      <pre><code>const button = document.querySelector("button");
button.addEventListener("click", () =&gt; {
  document.body.style.background = "#dbeafe";
});</code></pre>
    `,
    starter: {
      html: `<h1>JS Demo</h1>\n<p id="out">Not clicked yet.</p>\n<button id="b">Click</button>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;border-radius:10px;border:1px solid #ddd;}`,
      js: `document.getElementById("b").onclick=()=>{document.getElementById("out").textContent="Clicked!";};`
    }
  },
  {
    id: "js-variables",
    group: "JavaScript",
    title: "Variables (let, const)",
    bodyHtml: `<p>Use <code>const</code> for values that don’t change; <code>let</code> for values that do.</p>`,
    starter: {
      html: `<h1>Variables</h1>\n<p id="out"></p>\n<button id="inc">Increment</button>`,
      css: `body{font-family:system-ui;padding:16px;}\nbutton{padding:10px 12px;border-radius:10px;border:1px solid #ddd;}`,
      js:
`const name="Ada";
let count=0;
const out=document.getElementById("out");
function render(){ out.textContent = name + " count = " + count; }
render();
document.getElementById("inc").onclick=()=>{ count++; render(); };`
    }
  },
  {
    id: "js-types",
    group: "JavaScript",
    title: "Data Types",
    bodyHtml: `<p>Common types: string, number, boolean, null, undefined, object.</p>`,
    starter: {
      html: `<h1>Types</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js:
`const vals = ["hi", 42, true, null, undefined, {a:1}];
document.getElementById("out").textContent =
  vals.map(v => String(v) + " => " + typeof v).join("\\n");`
    }
  },
  {
    id: "js-operators",
    group: "JavaScript",
    title: "Operators",
    bodyHtml: `<p>Use math, comparison, and logical operators. Template strings help build text.</p>`,
    starter: {
      html: `<h1>Operators</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js:
`const a=10, b=3;
const lines = [
  \`a+b = \${a+b}\`,
  \`a*b = \${a*b}\`,
  \`a/b = \${a/b}\`,
  \`a%b = \${a%b}\`,
  \`a>b ? \${a>b}\`
];
document.getElementById("out").textContent = lines.join("\\n");`
    }
  },
  {
    id: "js-functions",
    group: "JavaScript",
    title: "Functions",
    bodyHtml: `<p>Functions bundle code you can reuse. Try arrow functions too.</p>`,
    starter: {
      html: `<h1>Functions</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js:
`function add(a,b){ return a+b; }
const mul = (a,b) => a*b;
document.getElementById("out").textContent =
  "add(2,3) = " + add(2,3) + "\\n" +
  "mul(4,5) = " + mul(4,5);`
    }
  },
  {
    id: "js-conditions",
    group: "JavaScript",
    title: "If / Else",
    bodyHtml: `<p>Conditionals run different code depending on true/false.</p>`,
    starter: {
      html:
`<h1>If / Else</h1>
<input id="age" placeholder="Enter age" />
<button id="check">Check</button>
<p id="out"></p>`,
      css:
`body{font-family:system-ui;padding:16px;}
input{padding:10px;border:1px solid #ddd;border-radius:10px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;margin-left:8px;font-weight:900;cursor:pointer;}`,
      js:
`document.getElementById("check").onclick=()=>{
  const age = Number(document.getElementById("age").value);
  const out = document.getElementById("out");
  if (!Number.isFinite(age)) out.textContent="Enter a number.";
  else if (age >= 18) out.textContent="Adult";
  else out.textContent="Minor";
};`
    }
  },
  {
    id: "js-loops",
    group: "JavaScript",
    title: "Loops",
    bodyHtml: `<p>Loops repeat work: for, while, for..of.</p>`,
    starter: {
      html: `<h1>Loops</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js:
`let s = "";
for (let i=1;i<=10;i++) s += i + (i<10?", ":"");
document.getElementById("out").textContent = s;`
    }
  },
  {
    id: "js-arrays",
    group: "JavaScript",
    title: "Arrays",
    bodyHtml: `<p>Arrays store lists. Useful methods: push, map, filter.</p>`,
    starter: {
      html:
`<h1>Arrays</h1>
<button id="add">Add item</button>
<button id="filter">Filter (len&gt;4)</button>
<ul id="list"></ul>`,
      css:
`body{font-family:system-ui;padding:16px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;margin-right:6px;font-weight:900;cursor:pointer;}
li{margin:4px 0;}`,
      js:
`let items=["Apple","Banana","Kiwi","Strawberry"];
const ul=document.getElementById("list");
function render(list){
  ul.innerHTML = list.map(x=>"<li>"+x+"</li>").join("");
}
render(items);
document.getElementById("add").onclick=()=>{
  items.push("Item " + (items.length+1));
  render(items);
};
document.getElementById("filter").onclick=()=>{
  render(items.filter(x=>x.length>4));
};`
    }
  },
  {
    id: "js-objects",
    group: "JavaScript",
    title: "Objects",
    bodyHtml: `<p>Objects group data with keys.</p>`,
    starter: {
      html: `<h1>Objects</h1>\n<pre id="out"></pre>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js:
`const user={name:"Ada",score:10,tags:["math","code"]};
user.score += 5;
document.getElementById("out").textContent = JSON.stringify(user,null,2);`
    }
  },
  {
    id: "js-dom",
    group: "JavaScript",
    title: "DOM Manipulation",
    bodyHtml: `<p>Select elements and update them with <code>textContent</code>, classes, and attributes.</p>`,
    starter: {
      html:
`<h1>DOM</h1>
<input id="name" placeholder="Type your name" />
<button id="go">Update</button>
<p id="msg"></p>`,
      css:
`body{font-family:system-ui;padding:16px;}
input{padding:10px;border:1px solid #ddd;border-radius:10px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;margin-left:8px;font-weight:900;cursor:pointer;}`,
      js:
`document.getElementById("go").onclick=()=>{
  const name=document.getElementById("name").value || "friend";
  document.getElementById("msg").textContent="Hello, " + name + "!";
};`
    }
  },
  {
    id: "js-events",
    group: "JavaScript",
    title: "Events",
    bodyHtml: `<p>Events run code when things happen: click, input, submit, keydown.</p>`,
    starter: {
      html:
`<h1>Events</h1>
<input id="t" placeholder="Type here" />
<p id="out"></p>`,
      css:
`body{font-family:system-ui;padding:16px;}
input{padding:10px;border:1px solid #ddd;border-radius:10px;}`,
      js:
`const t=document.getElementById("t");
const out=document.getElementById("out");
function render(){ out.textContent="Length: " + t.value.length; }
t.addEventListener("input", render);
render();`
    }
  },
  {
    id: "js-timers",
    group: "JavaScript",
    title: "Timers (setTimeout / setInterval)",
    bodyHtml: `<p>Timers run code later or repeatedly.</p>`,
    starter: {
      html:
`<h1>Timers</h1>
<button id="start">Start</button>
<button id="stop">Stop</button>
<p id="out">0</p>`,
      css:
`body{font-family:system-ui;padding:16px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;margin-right:6px;font-weight:900;cursor:pointer;}`,
      js:
`let i=0, timer=null;
const out=document.getElementById("out");
document.getElementById("start").onclick=()=>{
  if (timer) return;
  timer=setInterval(()=>{ i++; out.textContent=String(i); }, 500);
};
document.getElementById("stop").onclick=()=>{
  clearInterval(timer);
  timer=null;
};`
    }
  },
  {
    id: "js-localstorage",
    group: "JavaScript",
    title: "localStorage",
    bodyHtml: `<p>localStorage saves small key/value data in the browser.</p>`,
    starter: {
      html:
`<h1>localStorage</h1>
<input id="note" placeholder="Type a note" />
<button id="save">Save</button>
<button id="load">Load</button>
<p id="out"></p>`,
      css:
`body{font-family:system-ui;padding:16px;}
input{padding:10px;border:1px solid #ddd;border-radius:10px;min-width:260px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;margin-left:6px;font-weight:900;cursor:pointer;}`,
      js:
`const key="demo_note";
document.getElementById("save").onclick=()=>{
  localStorage.setItem(key, document.getElementById("note").value);
  document.getElementById("out").textContent="Saved!";
};
document.getElementById("load").onclick=()=>{
  const v = localStorage.getItem(key) || "(nothing saved)";
  document.getElementById("out").textContent="Loaded: " + v;
};`
    }
  },
  {
    id: "js-fetch",
    group: "JavaScript",
    title: "Fetch (HTTP)",
    bodyHtml: `<p><code>fetch()</code> loads data from a URL. This demo uses a data URL so it works on GitHub Pages.</p>`,
    starter: {
      html:
`<h1>Fetch</h1>
<button id="load">Load data</button>
<pre id="out"></pre>`,
      css:
`body{font-family:system-ui;padding:16px;}
button{padding:10px 12px;border-radius:10px;border:1px solid #ddd;font-weight:900;cursor:pointer;}`,
      js:
`const url="data:application/json,%7B%22message%22%3A%22Hello%20from%20fetch()%22%2C%22items%22%3A%5B1%2C2%2C3%5D%7D";
document.getElementById("load").onclick=async()=>{
  const res=await fetch(url);
  const data=await res.json();
  document.getElementById("out").textContent=JSON.stringify(data,null,2);
};`
    }
  },

  // ============================
  // PROGRAMMING LANGUAGES
  // ============================
  {
    id: "python-intro",
    group: "Programming",
    title: "Python Basics",
    bodyHtml: `
      <p>Python is a readable, general-purpose language used in data, web, automation, and AI.</p>
      <ul>
        <li>Clean, beginner-friendly syntax</li>
        <li>Strong ecosystem for data and web apps</li>
        <li>Great for scripts, APIs, and automation</li>
      </ul>
      <pre><code>name = "Ada"
for i in range(3):
    print(f"Hello, {name}!")</code></pre>
      <p>Use Python for scripting, data analysis, and APIs.</p>
    `,
    starter: {
      html: `<h1>Python</h1>\n<pre><code>name = "Ada"\nfor i in range(3):\n    print(f"Hello, {name}!")</code></pre>\n<p>This editor runs HTML/CSS/JS. Use it to read or share snippets.</p>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "sql-intro",
    group: "Programming",
    title: "SQL Basics",
    bodyHtml: `
      <p>SQL (Structured Query Language) is used to read and write data in databases.</p>
      <ul>
        <li>Query tables with <code>SELECT</code></li>
        <li>Filter with <code>WHERE</code></li>
        <li>Sort with <code>ORDER BY</code></li>
      </ul>
      <pre><code>SELECT name, score
FROM students
WHERE score &gt; 90
ORDER BY score DESC;</code></pre>
    `,
    starter: {
      html: `<h1>SQL</h1>\n<pre><code>SELECT name, score\nFROM students\nWHERE score &gt; 90\nORDER BY score DESC;</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "java-intro",
    group: "Programming",
    title: "Java Basics",
    bodyHtml: `
      <p>Java is a strongly typed, object-oriented language used for Android and backend services.</p>
      <ul>
        <li>Runs on the JVM (write once, run anywhere)</li>
        <li>Great for enterprise apps and Android</li>
        <li>Strong typing and OOP fundamentals</li>
      </ul>
      <pre><code>public class Main {
  public static void main(String[] args) {
    System.out.println("Hello, Java!");
  }
}</code></pre>
    `,
    starter: {
      html: `<h1>Java</h1>\n<pre><code>public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "cpp-intro",
    group: "Programming",
    title: "C++ Basics",
    bodyHtml: `
      <p>C++ is a powerful language for systems, games, and performance-critical apps.</p>
      <ul>
        <li>Direct memory control</li>
        <li>High performance</li>
        <li>Common in games and engines</li>
      </ul>
      <pre><code>#include &lt;iostream&gt;
int main() {
  std::cout &lt;&lt; "Hello, C++!" &lt;&lt; std::endl;
  return 0;
}</code></pre>
    `,
    starter: {
      html: `<h1>C++</h1>\n<pre><code>#include &lt;iostream&gt;\nint main() {\n  std::cout &lt;&lt; "Hello, C++!" &lt;&lt; std::endl;\n  return 0;\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "csharp-intro",
    group: "Programming",
    title: "C# Basics",
    bodyHtml: `
      <p>C# is used for .NET apps, games with Unity, and backend services.</p>
      <ul>
        <li>Modern language features</li>
        <li>Great tooling in Visual Studio</li>
        <li>Popular for Unity game dev</li>
      </ul>
      <pre><code>using System;

class Program {
  static void Main() {
    Console.WriteLine("Hello, C#!");
  }
}</code></pre>
    `,
    starter: {
      html: `<h1>C#</h1>\n<pre><code>using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello, C#!");\n  }\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "php-intro",
    group: "Programming",
    title: "PHP Basics",
    bodyHtml: `
      <p>PHP is a server-side language for web development.</p>
      <ul>
        <li>Common in CMS platforms</li>
        <li>Easy to embed in HTML</li>
        <li>Powers many web backends</li>
      </ul>
      <pre><code>&lt;?php
$name = "Ada";
echo "Hello, $name!";
?&gt;</code></pre>
    `,
    starter: {
      html: `<h1>PHP</h1>\n<pre><code>&lt;?php\n$name = "Ada";\necho "Hello, $name!";\n?&gt;</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "ruby-intro",
    group: "Programming",
    title: "Ruby Basics",
    bodyHtml: `
      <p>Ruby is a friendly language known for Rails web apps.</p>
      <ul>
        <li>Readable syntax</li>
        <li>Strong for web development with Rails</li>
        <li>Great for quick prototypes</li>
      </ul>
      <pre><code>name = "Ada"
3.times { puts "Hello, #{name}!" }</code></pre>
    `,
    starter: {
      html: `<h1>Ruby</h1>\n<pre><code>name = "Ada"\n3.times { puts "Hello, #{name}!" }</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "go-intro",
    group: "Programming",
    title: "Go Basics",
    bodyHtml: `
      <p>Go (Golang) is fast, simple, and great for backend services.</p>
      <ul>
        <li>Simple syntax with strong tooling</li>
        <li>Great for APIs and microservices</li>
        <li>Built-in concurrency with goroutines</li>
      </ul>
      <pre><code>package main

import "fmt"

func main() {
  fmt.Println("Hello, Go!")
}</code></pre>
    `,
    starter: {
      html: `<h1>Go</h1>\n<pre><code>package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello, Go!")\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "rust-intro",
    group: "Programming",
    title: "Rust Basics",
    bodyHtml: `
      <p>Rust focuses on safety and performance without a garbage collector.</p>
      <ul>
        <li>Memory safety with ownership</li>
        <li>Zero-cost abstractions</li>
        <li>Great for systems and tooling</li>
      </ul>
      <pre><code>fn main() {
  println!("Hello, Rust!");
}</code></pre>
    `,
    starter: {
      html: `<h1>Rust</h1>\n<pre><code>fn main() {\n  println!(\"Hello, Rust!\");\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "swift-intro",
    group: "Programming",
    title: "Swift Basics",
    bodyHtml: `
      <p>Swift is used for iOS, iPadOS, and macOS apps.</p>
      <ul>
        <li>Safe, fast, and modern</li>
        <li>Apple ecosystem apps</li>
        <li>Playground-friendly syntax</li>
      </ul>
      <pre><code>let name = "Ada"
for _ in 1...3 {
  print("Hello, \\(name)!")
}</code></pre>
    `,
    starter: {
      html: `<h1>Swift</h1>\n<pre><code>let name = "Ada"\nfor _ in 1...3 {\n  print(\"Hello, \\(name)!\")\n}</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "typescript-intro",
    group: "Programming",
    title: "TypeScript Basics",
    bodyHtml: `
      <p>TypeScript adds types to JavaScript for safer, scalable apps.</p>
      <ul>
        <li>Typed code catches bugs early</li>
        <li>Great for large-scale front-end apps</li>
        <li>Compiles to plain JavaScript</li>
      </ul>
      <pre><code>type User = { name: string };
const user: User = { name: "Ada" };
console.log(user.name);</code></pre>
    `,
    starter: {
      html: `<h1>TypeScript</h1>\n<pre><code>type User = { name: string };\nconst user: User = { name: "Ada" };\nconsole.log(user.name);</code></pre>`,
      css: `body{font-family:system-ui;padding:16px;}\npre{background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;}`,
      js: ``
    }
  }
];
