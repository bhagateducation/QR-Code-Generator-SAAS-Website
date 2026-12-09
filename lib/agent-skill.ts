import { createHash } from "node:crypto";

const name = "manage-qr-codes";
const description = "Create and list dynamic QR codes in a QR Code Generator workspace through its REST API. Use when the user wants to make a QR code or check the scan counts of existing codes and has an API key.";
export const skillPath = `/.well-known/agent-skills/${name}/SKILL.md`;

export const skillMarkdown = `---
name: ${name}
description: ${description}
---

# Manage QR codes

All paths are relative to the site that served this file.

## Authentication

Send the workspace API key in an \`x-api-key\` header. A workspace owner or admin creates the key in the dashboard, and it is shown once. Creating codes needs a plan that includes API access. Ask the user for the key; never put it in a URL.

## List codes

\`GET /api/v1/qr?limit=25\` returns the newest codes in \`data\`, with \`title\`, \`type\`, \`shortCode\`, \`targetUrl\`, \`isActive\` and \`scanCount\`. The largest \`limit\` is 100.

## Create a code

\`POST /api/v1/qr\` with \`Content-Type: application/json\`:

\`\`\`json
{ "title": "Spring menu", "targetUrl": "https://example.com/menu" }
\`\`\`

- \`title\` and \`targetUrl\` are required. \`targetUrl\` must be a public http or https address.
- \`type\` is \`dynamic_url\` (default), \`wifi\`, \`vcard\` or \`text\`. For the last three, \`targetUrl\` holds the content itself.
- A successful request returns 201 with the code in \`data\`. For \`dynamic_url\`, the address to encode is \`/s/{shortCode}\` on this site. The API does not return an image.

Each request creates a new code and uses the plan's quota, so confirm with the user first and do not retry a request that succeeded.

## Errors

- 400: the input is invalid.
- 401: the API key is missing, wrong or revoked.
- 403: the plan has no API access, or the workspace is suspended.
- 409: the plan's QR code limit is reached.
- 429: more than 120 create requests in a minute. Wait before trying again.
`;

export const skillIndex = {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [{
    name,
    type: "skill-md",
    description,
    url: skillPath,
    digest: `sha256:${createHash("sha256").update(skillMarkdown).digest("hex")}`,
  }],
};
