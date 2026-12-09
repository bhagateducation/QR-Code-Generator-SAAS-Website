import { skillPath } from "@/lib/agent-skill";
import { getSiteOrigin } from "@/lib/site-origin";

export function GET(request: Request) {
  const href = (path: string) => new URL(path, getSiteOrigin() ?? request.url).href;
  return new Response(JSON.stringify({
    linkset: [{
      anchor: href("/api/v1/qr"),
      "service-doc": [{ href: href(skillPath), type: "text/markdown" }],
      status: [{ href: href("/api/health"), type: "application/json" }],
    }],
  }), { headers: { "Content-Type": 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"' } });
}
