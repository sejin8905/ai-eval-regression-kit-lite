import { describe, expect, it } from "vitest";
import {
  createMockProvider,
  renderLiteReport,
  runJsonSchemaEval,
  runTextEval
} from "../src/index.js";
import { z } from "zod";

describe("lite eval runner", () => {
  it("passes text contains eval", async () => {
    const results = await runTextEval({
      provider: createMockProvider({ one: { text: "hello invoice" } }),
      cases: [{ id: "one", input: "x", expectedText: "invoice" }]
    });
    expect(results[0]?.passed).toBe(true);
  });

  it("fails text contains eval", async () => {
    const results = await runTextEval({
      provider: createMockProvider({ one: { text: "hello" } }),
      cases: [{ id: "one", input: "x", expectedText: "invoice" }]
    });
    expect(results[0]?.passed).toBe(false);
  });

  it("fails when expectedText is missing", async () => {
    const results = await runTextEval({
      provider: createMockProvider({ one: { text: "hello" } }),
      cases: [{ id: "one", input: "x" }]
    });
    expect(results[0]?.reason).toContain("Missing");
  });

  it("passes JSON schema eval", async () => {
    const results = await runJsonSchemaEval({
      provider: createMockProvider({ one: { json: { category: "billing" } } }),
      schema: z.object({ category: z.literal("billing") }),
      cases: [{ id: "one", input: "x" }]
    });
    expect(results[0]?.passed).toBe(true);
  });

  it("fails JSON schema eval", async () => {
    const results = await runJsonSchemaEval({
      provider: createMockProvider({ one: { json: { category: "refund" } } }),
      schema: z.object({ category: z.literal("billing") }),
      cases: [{ id: "one", input: "x" }]
    });
    expect(results[0]?.passed).toBe(false);
  });

  it("renders report", () => {
    const report = renderLiteReport([{ id: "one", passed: true, reason: "ok" }]);
    expect(report).toContain("1/1 passed");
  });
});
