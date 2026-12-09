import { skillIndex } from "@/lib/agent-skill";

export function GET() {
  return Response.json(skillIndex);
}
