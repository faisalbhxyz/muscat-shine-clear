import { buildLlmsTxt, llmsCacheHeaders } from "@/lib/llms";

export function GET() {
  return new Response(buildLlmsTxt() + "\n", {
    headers: llmsCacheHeaders,
  });
}
