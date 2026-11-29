/* A tiny static server for the tests. It supports Range requests, because audio seeking needs them (GitHub Pages does too). */
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".pdf": "application/pdf", ".woff2": "font/woff2", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".txt": "text/plain", ".xml": "application/xml" };

function start(port = 0) {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    let file = path.join(ROOT, url.endsWith("/") ? url + "index.html" : url);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end("not found"); return; }
    const size = fs.statSync(file).size, type = TYPES[path.extname(file)] || "application/octet-stream", range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
    if (range) {
      const a = +range[1] || 0, z = Math.min(range[2] ? +range[2] : size - 1, size - 1);
      res.writeHead(206, { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Range": `bytes ${a}-${z}/${size}`, "Content-Length": z - a + 1 });
      fs.createReadStream(file, { start: a, end: z }).pipe(res);
    } else {
      res.writeHead(200, { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Length": size });
      fs.createReadStream(file).pipe(res);
    }
  });
  return new Promise(ok => server.listen(port, "127.0.0.1", () => ok({ server, url: `http://127.0.0.1:${server.address().port}/` })));
}
module.exports = { start };
if (require.main === module) start(+process.env.PORT || 8124).then(s => console.log("serving " + s.url));
