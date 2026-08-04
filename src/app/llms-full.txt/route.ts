import { buildLlmsFullTxt, llmsCacheHeaders } from "@/lib/llms";

export function GET() {
  return new Response(buildLlmsFullTxt() + "\n", {
    headers: llmsCacheHeaders,
  });
}
