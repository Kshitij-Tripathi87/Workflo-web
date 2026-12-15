// Offline assertions on the synthesized staging template. No live traffic.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";
function resources(stack) {
  return Object.values(
    JSON.parse(readFileSync("infra/cdk.out/WorkfloWeb" + stack + "Staging.template.json")).Resources,
  );
}
const items = resources("");
const ofType = (type) => items.filter((i) => i.Type === type).map((i) => i.Properties);
for (const stack of ["", "EdgeWaf"]) {
  const acl = resources(stack).find((x) => x.Type === "AWS::WAFv2::WebACL");
  const rate = acl.Properties.Rules.find((r) => r.Statement.RateBasedStatement);
  assert.deepEqual(rate.Statement.RateBasedStatement, { Limit: 600, AggregateKeyType: "IP" });
  assert.ok(rate.Action.Block);
}
const headers = ofType("AWS::CloudFront::ResponseHeadersPolicy")[0].ResponseHeadersPolicyConfig;
assert.equal(headers.SecurityHeadersConfig.FrameOptions.FrameOption, "DENY");
assert.ok(headers.SecurityHeadersConfig.ContentTypeOptions.Override);
assert.ok(headers.SecurityHeadersConfig.StrictTransportSecurity.AccessControlMaxAgeSec >= 31536000);
const csp = headers.CustomHeadersConfig.Items.find((h) => h.Header === "Content-Security-Policy").Value;
for (const rule of [
  "frame-ancestors 'none'",
  "script-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
])
  assert.ok(csp.split("; ").includes(rule));
const route = runInNewContext(ofType("AWS::CloudFront::Function")[0].FunctionCode + ";handler");
for (const uri of ["/product", "/how-it-works", "/pricing", "/security", "/early-access", "/about", "/docs/api"])
  assert.equal(route({ request: { uri } }).uri, "/index.html");
for (const uri of ["/api/v1/contact", "/assets/app.js", "/media/dive.webm"])
  assert.equal(route({ request: { uri } }).uri, uri);
assert.deepEqual(
  ofType("AWS::ApiGateway::Method")
    .map((m) => m.HttpMethod)
    .sort(),
  ["GET", "POST", "POST"],
);
console.log("Template checks passed for two IP rate rules, headers, routes and API methods");
