import { test } from "node:test";
import assert from "node:assert/strict";
import type { APIGatewayProxyEventV2, Context } from "aws-lambda";
import { handler as access } from "./early-access.js";
import { handler as contact } from "./contact.js";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const person = { name: "QA Example", email: "qa@example.com", company: "Test", consentToReply: true };
const valid = { ...person, teamSize: "6-20", useCase: "Check a repeated payment on a synthetic order" };
function request(body: string, method = "POST", type = "application/json", v2 = false) {
  return {
    headers: { "Content-Type": type },
    requestContext: { requestId: "test", http: v2 ? { method } : undefined },
    httpMethod: v2 ? undefined : method,
    body,
  } as unknown as APIGatewayProxyEventV2;
}
async function send(event: APIGatewayProxyEventV2, handler = access) {
  return (await handler(event, {} as Context, () => {})) as { statusCode: number; body: string };
}
test("rejects reads, non-JSON, invalid, oversized, spam, no consent", async () => {
  for (const [req, status] of [
    [request("", "GET"), 405],
    [request("{}", "POST", "text/plain"), 415],
    [request("{"), 400],
    [request(" ".repeat(16385)), 413],
    [request(JSON.stringify({ ...valid, website: "spam" })), 400],
    [request(JSON.stringify({ ...valid, consentToReply: false })), 400],
  ] as const) {
    assert.equal((await send(req)).statusCode, status);
  }
});
test("v1 and v2 issue a reference only after a successful write", async () => {
  process.env.SUBMISSIONS_TABLE = "test";
  const original = DynamoDBDocumentClient.prototype.send;
  let written = "";
  try {
    DynamoDBDocumentClient.prototype.send = (async (command: { input: { Item: { id: string } } }) => {
      written = command.input.Item.id;
      return {};
    }) as unknown as typeof original;
    for (const v2 of [true, false]) {
      for (const handler of [access, contact]) {
        const data =
          handler === access
            ? valid
            : { ...person, inquiryType: "privacy", message: "Clarify retention please" };
        const res = await send(
          request(JSON.stringify(data), "POST", "application/json; charset=utf-8", v2),
          handler,
        );
        assert.equal(res.statusCode, 202);
        assert.equal(JSON.parse(res.body).reference, written);
      }
    }
    DynamoDBDocumentClient.prototype.send = async () => {
      throw new Error("private backend detail");
    };
    const failure = await send(request(JSON.stringify(valid)));
    assert.equal(failure.statusCode, 503);
    assert.doesNotMatch(failure.body, /private backend detail|accepted/);
  } finally {
    DynamoDBDocumentClient.prototype.send = original;
    delete process.env.SUBMISSIONS_TABLE;
  }
});
