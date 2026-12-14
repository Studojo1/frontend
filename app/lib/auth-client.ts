import { passkeyClient } from "@better-auth/passkey/client";
import {
  adminClient,
  jwtClient,
  lastLoginMethodClient,
  phoneNumberClient,
  twoFactorClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { LAST_LOGIN_METHOD_COOKIE } from "./auth-cookies";
import { fetchWithRetry } from "./fetch-with-retry";

// Wrap fetchWithRetry to match native fetch signature for Better Auth
const fetchWithRetryWrapper = async (
  input: string | URL | Request,
  init?: RequestInit
): Promise<Response> => {
  // Convert input to URL string
  let urlString: string;
  let requestInit: RequestInit = init || {};
  
  if (typeof input === "string") {
    urlString = input;
  } else if (input instanceof URL) {
    urlString = input.toString();
  } else if (input instanceof Request) {
    urlString = input.url;
    // Merge Request's init with provided init
    requestInit = {
      method: input.method,
      headers: input.headers,
      body: input.body,
      mode: input.mode,
      credentials: input.credentials,
      cache: input.cache,
      redirect: input.redirect,
      referrer: input.referrer,
      referrerPolicy: input.referrerPolicy,
      integrity: input.integrity,
      ...init, // Provided init overrides Request's init
    };
  } else {
    throw new Error("Invalid input type for fetch");
  }
  
  return fetchWithRetry(urlString, {
    ...requestInit,
    // One try for sign-in, sign-up and a reset email ask (RESET-ON, 14 Dec 2026): a retry after a slow answer would
    // send a second reset email.
    maxRetries: /\/(sign-up|sign-in)\/email|\/request-password-reset/.test(urlString) ? 1 : 3,
    timeout: 30 * 1000, // 30 seconds for auth requests
  });
};

export const authClient = createAuthClient({
  baseURL:
    typeof window !== "undefined" ? window.location.origin : "",
  fetch: fetchWithRetryWrapper, // Use our retry-enabled fetch
  plugins: [
    lastLoginMethodClient({ cookieName: LAST_LOGIN_METHOD_COOKIE }),
    jwtClient(),
    adminClient(),
    passkeyClient(),
    phoneNumberClient(),
    twoFactorClient({
      onTwoFactorRedirect: () => {
        if (typeof window !== "undefined") {
          window.location.href = "/auth/2fa";
        }
      },
    }),
  ],
});
