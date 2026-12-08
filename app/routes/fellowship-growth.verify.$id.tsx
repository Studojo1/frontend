import type { Route } from "./+types/fellowship-growth.verify.$id";
import { PAGE_DATA_HEADERS } from "~/lib/fellow-page-html.server";
import { certificateResponse } from "~/lib/fellow-page-route.server";

// A Growth Fellowship certificate's Credential URL: /fellowship-growth/verify/<ID>, the address fellows put on
// LinkedIn so anyone can check the certificate. A resource route (no component), outside root.tsx and its
// analytics, with the fellow pages' privacy headers. "verify" can't be a fellow's slug (those are name-8chars).

export const headers: Route.HeadersFunction = () => PAGE_DATA_HEADERS;

export function loader({ params, request }: Route.LoaderArgs) {
  return certificateResponse(request, params.id);
}
