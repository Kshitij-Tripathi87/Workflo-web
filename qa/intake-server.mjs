// Local validation harness only. Run after building the backend.
// Route synthetic requests through the packaged Lambdas and exercise their actual SDK write.
// A loopback HTTP stub records only IDs. No account access or external notifications.
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join, resolve, extname } from "node:path";
const port = 5189;
const endpoint = "http://127.0.0.1:" + port;
Object.assign(process.env, {
  AWS_ACCESS_KEY_ID: "test",
  AWS_SECRET_ACCESS_KEY: randomUUID(),
  AWS_REGION: "ap-south-1",
  AWS_ENDPOINT_URL_DYNAMODB: endpoint,
  SUBMISSIONS_TABLE: "localqa",
  AWS_EC2_METADATA_DISABLED: "true",
  AWS_MAX_ATTEMPTS: "1",
});
const handlers = {
  "/api/v1/early-access": (await import("../backend/dist/handlers/early-access.js")).handler,
  "/api/v1/contact": (await import("../backend/dist/handlers/contact.js")).handler,
};
const ids = new Set();
const site = resolve("dist");
const mime = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};
createServer(async (req, res) => {
  if (req.headers.host !== "127.0.0.1:" + port) {
    res.writeHead(400).end();
    return;
  }
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 65536) {
      res.writeHead(413).end();
      return;
    }
  }
  if (req.headers["x-amz-target"] === "DynamoDB_20120810.PutItem") {
    const { Item } = JSON.parse(body);
    if (Item.payload.M.company.S === "Rejected") {
      res.writeHead(400).end("{}");
      return;
    }
    ids.add(Item.id.S);
    res.writeHead(200, { "content-type": "application/x-amz-json-1.0" }).end("{}");
    return;
  }
  if (Object.hasOwn(handlers, req.url)) {
    const reply = await handlers[req.url]({
      headers: req.headers,
      body,
      httpMethod: req.method,
      requestContext: { requestId: randomUUID() },
    });
    if (reply.statusCode === 202 && !ids.has(JSON.parse(reply.body).reference))
      throw Error("Unconfirmed write");
    res.writeHead(reply.statusCode, reply.headers).end(reply.body);
    return;
  }
  if (req.method !== "GET" || req.url.includes("..")) {
    res.writeHead(404).end();
    return;
  }
  const file = join(site, extname(req.url) ? req.url : "index.html");
  try {
    const bytes = readFileSync(file);
    res.writeHead(200, { "content-type": mime[extname(file)] ?? "application/octet-stream" }).end(bytes);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, "127.0.0.1");
