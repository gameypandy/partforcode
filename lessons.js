// Add more lessons here.
// Each lesson can include starter code for the TryIt editor.
window.LESSONS = [
  {
    id: "html-intro",
    group: "HTML",
    title: "HTML Introduction",
    bodyHtml: `
      <p>HTML is the structure of the web. It uses elements like headings, paragraphs, and links.</p>
      <h2>Example</h2>
      <pre><code>&lt;h1&gt;Hello&lt;/h1&gt;
&lt;p&gt;This is a paragraph.&lt;/p&gt;</code></pre>
      <h2>Try it</h2>
      <p>Click <b>Try It Yourself</b> to run this example.</p>
    `,
    starter: {
      html: `<h1>Hello!</h1>\n<p>Edit the code and click Run.</p>\n<button id="btn">Click me</button>`,
      css: `body { font-family: system-ui; padding: 16px; }\nbutton { padding: 10px 12px; }`,
      js: `document.getElementById("btn").onclick = () => alert("Nice!");`
    }
  },
  {
    id: "css-intro",
    group: "CSS",
    title: "CSS Introduction",
    bodyHtml: `
      <p>CSS styles your HTML—colors, spacing, layout, and more.</p>
      <h2>Example</h2>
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
    id: "js-intro",
    group: "JavaScript",
    title: "JavaScript Introduction",
    bodyHtml: `
      <p>JavaScript adds interactivity: events, DOM updates, fetching data, etc.</p>
      <h2>Example</h2>
      <pre><code>document.querySelector("button")
  .addEventListener("click", () =&gt; console.log("clicked"));</code></pre>
    `,
    starter: {
      html: `<h1>JS Demo</h1>\n<p id="out">Not clicked yet.</p>\n<button>Click</button>`,
      css: `body { font-family: system-ui; padding: 16px; }`,
      js: `document.querySelector("button").addEventListener("click", () => {\n  document.getElementById("out").textContent = "Clicked!";\n});`
    }
  }
];
