// lessons.js
window.LESSONS = [
  {
    id: "html-intro",
    group: "HTML",
    title: "HTML Introduction",
    bodyHtml: `
      <p>HTML is the structure of the web.</p>
      <pre><code>&lt;h1&gt;Hello&lt;/h1&gt;
&lt;p&gt;Paragraph&lt;/p&gt;</code></pre>
    `,
    starter: {
      html: `<h1>Hello!</h1>\n<p>Edit and click Run.</p>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js: ``
    }
  },
  {
    id: "css-intro",
    group: "CSS",
    title: "CSS Introduction",
    bodyHtml: `<p>CSS styles your HTML.</p>`,
    starter: {
      html: `<h1>CSS Demo</h1>\n<div class="card">Card</div>`,
      css: `body{font-family:system-ui;padding:16px;}\n.card{padding:12px;border:1px solid #ddd;border-radius:12px;}`,
      js: ``
    }
  },
  {
    id: "js-intro",
    group: "JavaScript",
    title: "JavaScript Introduction",
    bodyHtml: `<p>JavaScript makes pages interactive.</p>`,
    starter: {
      html: `<h1>JS Demo</h1>\n<p id="out">Not clicked</p>\n<button id="b">Click</button>`,
      css: `body{font-family:system-ui;padding:16px;}`,
      js: `document.getElementById("b").onclick=()=>{document.getElementById("out").textContent="Clicked!";};`
    }
  }
];
