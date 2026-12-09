import { skillMarkdown } from "@/lib/agent-skill";

export function GET() {
  return new Response(skillMarkdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
