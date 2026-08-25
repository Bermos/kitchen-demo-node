const http = require("node:http");

const port = Number(process.env.PORT || 3000);
const greeting = process.env.GREETING || "Hello from a Kitchen preview";
const release = process.env.KITCHEN_RELEASE || "unknown";
const url = process.env.KITCHEN_URL || "unset";

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("ok\n");
    return;
  }
  console.log(`${req.method} ${req.url}`);
  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify(
      { greeting, release, url, host: req.headers.host, path: req.url, now: new Date().toISOString() },
      null,
      2,
    ) + "\n",
  );
});

server.listen(port, () => console.log(`kitchen-demo listening on ${port}`));
