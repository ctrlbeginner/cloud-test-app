const http = require("node:http");

const port = Number.parseInt(process.env.PORT || "3000", 10);
const startedAt = new Date();

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

  if (url.pathname === "/health") {
    return sendJson(response, 200, { status: "healthy" });
  }

  if (url.pathname === "/api/status") {
    return sendJson(response, 200, {
      status: "running",
      app: "CloudScale Test App",
      startedAt: startedAt.toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    });
  }

  if (url.pathname !== "/") {
    return sendJson(response, 404, { error: "Not found" });
  }

  response.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CloudScale Test App</title>
    <style>
      :root { color-scheme: dark; font-family: system-ui, sans-serif; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #09090b; color: #f4f4f5; }
      main { width: min(560px, calc(100% - 48px)); padding: 40px; border: 1px solid #27272a; border-radius: 20px; background: #18181b; }
      .dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #22c55e; margin-right: 8px; box-shadow: 0 0 18px #22c55e; }
      h1 { margin: 12px 0; font-size: clamp(2rem, 8vw, 3.25rem); }
      p { color: #a1a1aa; line-height: 1.6; }
      code { padding: 3px 7px; border-radius: 6px; background: #27272a; color: #67e8f9; }
    </style>
  </head>
  <body>
    <main>
      <p><span class="dot"></span>Deployment successful</p>
      <h1>CloudScale Test App</h1>
      <p>This tiny Node.js app is running inside a CloudScale-managed Docker container.</p>
      <p>Health endpoint: <code>/health</code> &middot; Runtime details: <code>/api/status</code></p>
    </main>
  </body>
</html>`);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`CloudScale Test App listening on port ${port}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 10_000).unref();
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
