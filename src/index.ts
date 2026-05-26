import type { ZodSchema } from "zod";

export type LiteCase = {
  id: string;
  input: string;
  expectedText?: string;
  expectedJson?: unknown;
};

export type LiteResponse = {
  text?: string;
  json?: unknown;
};

export type LiteProvider = {
  name: string;
  generate: (testCase: LiteCase) => LiteResponse | Promise<LiteResponse>;
};

export type LiteResult = {
  id: string;
  passed: boolean;
  reason: string;
};

export function createMockProvider(responses: Record<string, LiteResponse>): LiteProvider {
  return {
    name: "mock-provider",
    generate(testCase) {
      return responses[testCase.id] ?? { text: "" };
    }
  };
}

export async function runTextEval(params: {
  cases: LiteCase[];
  provider: LiteProvider;
}): Promise<LiteResult[]> {
  const results: LiteResult[] = [];
  for (const testCase of params.cases) {
    const response = await params.provider.generate(testCase);
    const text = response.text ?? "";
    if (!testCase.expectedText) {
      results.push({ id: testCase.id, passed: false, reason: "Missing expectedText." });
      continue;
    }
    results.push({
      id: testCase.id,
      passed: text.includes(testCase.expectedText),
      reason: text.includes(testCase.expectedText)
        ? `Output contained ${JSON.stringify(testCase.expectedText)}.`
        : `Output did not contain ${JSON.stringify(testCase.expectedText)}.`
    });
  }
  return results;
}

export async function runJsonSchemaEval(params: {
  cases: LiteCase[];
  provider: LiteProvider;
  schema: ZodSchema;
}): Promise<LiteResult[]> {
  const results: LiteResult[] = [];
  for (const testCase of params.cases) {
    const response = await params.provider.generate(testCase);
    const parsed = params.schema.safeParse(response.json);
    results.push({
      id: testCase.id,
      passed: parsed.success,
      reason: parsed.success ? "JSON matched schema." : "JSON did not match schema."
    });
  }
  return results;
}

export function renderLiteReport(results: LiteResult[]): string {
  const passed = results.filter((item) => item.passed).length;
  const lines = [
    "# AI Eval Regression Kit Lite Report",
    "",
    `Result: ${passed}/${results.length} passed`,
    ""
  ];
  for (const result of results) {
    lines.push(`- ${result.passed ? "PASS" : "FAIL"} ${result.id}: ${result.reason}`);
  }
  return `${lines.join("\n")}\n`;
}
