// Inlines src/styles.css, src/logic.js and src/app.js into one self-contained index.html
const fs = require("fs");
const r = (f) => fs.readFileSync("src/" + f, "utf8");
const html = r("index.html")
  .replace("<!--STYLES-->", () => "<style>\n" + r("styles.css") + "</style>")
  .replace("<!--LOGIC-->", () => "<script>\n" + r("logic.js") + "</script>")
  .replace("<!--APP-->", () => "<script>\n" + r("app.js") + "</script>");
fs.writeFileSync("index.html", html);
console.log("Built index.html (" + Math.round(html.length / 1024) + " KB)");
