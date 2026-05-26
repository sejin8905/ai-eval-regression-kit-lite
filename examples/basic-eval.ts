import {
  createMockProvider,
  renderLiteReport,
  runJsonSchemaEval,
  runTextEval
} from "../src/index.js";
import { z } from "zod";

const textProvider = createMockProvider({
  friendly: { text: "Thanks for reaching out. I can help with your invoice." },
  summary: { text: "The customer is asking about a billing issue." }
});

const textResults = await runTextEval({
  provider: textProvider,
  cases: [
    { id: "friendly", input: "reply to customer", expectedText: "invoice" },
    { id: "summary", input: "summarize ticket", expectedText: "billing issue" }
  ]
});

const jsonProvider = createMockProvider({
  billing: {
    json: {
      category: "billing",
      urgency: "high"
    }
  }
});

const jsonResults = await runJsonSchemaEval({
  provider: jsonProvider,
  schema: z.object({
    category: z.enum(["billing", "technical"]),
    urgency: z.enum(["low", "medium", "high"])
  }),
  cases: [{ id: "billing", input: "classify ticket" }]
});

console.log(renderLiteReport([...textResults, ...jsonResults]));
