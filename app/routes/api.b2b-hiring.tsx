import { checkB2bHiring } from "~/lib/b2b-hiring";
import { saveB2bHiring } from "~/lib/b2b-hiring.server";
import { guardPublicForm } from "~/lib/ratelimit.server";
import type { Route } from "./+types/api.b2b-hiring";

// B2B HIRING LIST (15 Dec 2026): the /b2b/hiring form posts here. Anonymous, so the per-IP cap and the honeypot
// (guardPublicForm) run first, as on every public form.
export async function action({ request }: Route.ActionArgs) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const blocked = await guardPublicForm(request, body);
  if (blocked) return blocked;

  const check = checkB2bHiring(body);
  if (!check.ok) {
    return Response.json({ error: check.error, field: check.field }, { status: 400 });
  }

  // studojo.com and studojo.pro write the same table (b2b-hiring.server.ts), so the source names the site too.
  const site = (request.headers.get("host") || new URL(request.url).host).split(":")[0].replace(/^www\./, "");
  const source = `${String(body?.source || "b2b-hiring").slice(0, 60)}@${site.slice(0, 60)}`;

  try {
    await saveB2bHiring(check.value, source);
  } catch (e) {
    // Never show a stack trace on a public page.
    console.error("[b2b-hiring] save failed", e);
    return Response.json(
      { error: "Something went wrong saving that. Please email admin@studojo.com and we will add you." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
