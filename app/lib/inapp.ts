// INAPP (4 Nov 2026, the owner: "for the users tapping inside Instagram or Facebook, inside of the built-in browser,
// instead redirect them to use it directly on Chrome or Safari ... and figure out fixes for the call failures apart from
// the user side"). Every call that failed on prod so far failed with mic_denied, right after Instagram ad and link in bio
// traffic: an app's own browser (Instagram, Facebook, Messenger, LinkedIn, TikTok, Snapchat) often refuses the
// microphone, sometimes without asking. This module is the pure half of the site's escape (components/inapp/
// InAppEscape.tsx): a tap on "Start the call", the sign-up card or any link to the product's /join, in an app's browser,
// opens the same address in Chrome or Safari instead of going on there.
//
//   inAppOf      which app's browser a user agent is (or "none", a real browser)
//   osOf         android, ios or other (an iPad asking for the desktop site is ios, by its touch screen)
//   escapePlan   how to leave: Android opens Chrome with an intent URL, iOS 17 and later opens Safari with
//                x-safari-https:// (not in Meta's apps, which drop it); a sheet with the app's own steps and Copy link
//                when neither happens in 1.5 s
//
// The product (Studojo1/career-agent app/lib/inapp.ts) has the same detection and the same escape, plus the
// microphone's own steps; a change here is a change there. journey.ts inAppOf (SITE-TRACK, every journey row's inapp)
// keeps its own coarser values. Pure, for tests (app/lib/inapp.test.mjs).

// ALL-APPS (16 Dec 2026): X has its own name ("x") instead of "other-webview", so its visitors are counted apart (X was
// 7.7% of real visitors from 16 Nov to 15 Dec, and 6% of its iPhone joiners signed up inside its browser).
export const INAPP_APPS = ["instagram", "facebook", "messenger", "linkedin", "tiktok", "snapchat", "whatsapp", "x", "other-webview"] as const;
export type InAppApp = (typeof INAPP_APPS)[number];
export type InApp = InAppApp | "none";
export type Os = "android" | "ios" | "other";

/**
 * Which app's own browser the page is open in, from the user agent. Messenger before Facebook (its agent carries FBAV
 * too). "other-webview": any other app's web view (X, Telegram, Line, Pinterest, Threads, the Google app, WeChat, a bare
 * Android web view, or an iPhone web view without Safari's name). "none": a real browser (Chrome, Safari, Samsung
 * Internet, Firefox, Edge, and Chrome's Custom Tabs, which Gmail and WhatsApp on Android open links in). Pure.
 */
export function inAppOf(ua: string | null | undefined): InApp {
  const s = ua ?? "";
  if (!s) return "none";
  if (/Instagram/i.test(s)) return "instagram";
  if (/FBAN\/Messenger|FB_IAB\/Orca-Android|MessengerLite|FBAN\/MessengerForiOS/i.test(s)) return "messenger";
  if (/FBAN\/|FBAV\/|FB_IAB|FB4A|FBIOS/.test(s)) return "facebook";
  if (/LinkedInApp/i.test(s)) return "linkedin";
  if (/musical_ly|BytedanceWebview|TikTok|\btrill_\d|ByteLocale\//i.test(s)) return "tiktok";
  if (/Snapchat/i.test(s)) return "snapchat";
  if (/WhatsApp/i.test(s)) return "whatsapp";
  if (/Twitter/i.test(s)) return "x";
  if (/Telegram|\bLine\/|Pinterest|GSA\/|Barcelona|MicroMessenger|; wv\)/i.test(s)) return "other-webview";
  if (/iPhone|iPad|iPod/.test(s) && /AppleWebKit/.test(s) && !/Safari\//.test(s)) return "other-webview";
  return "none";
}

/**
 * Android, iOS or anything else. `touch` is the browser's own hint (navigator.maxTouchPoints > 1): an iPad asking for
 * the desktop site says Mac, and a Mac with a touch screen is an iPad. Pure.
 */
export function osOf(ua: string | null | undefined, touch = false): Os {
  const s = ua ?? "";
  if (/Android/i.test(s)) return "android";
  if (/iPhone|iPad|iPod/.test(s) || (touch && /Macintosh/.test(s))) return "ios";
  return "other";
}

/** The iOS major version ("CPU iPhone OS 17_4", "CPU OS 18_0"), or null when it is not iOS or does not say. Pure. */
export function iosMajor(ua: string | null | undefined): number | null {
  const s = ua ?? "";
  if (!/iPhone|iPad|iPod/.test(s)) return null;
  const m = /\bOS (\d{1,2})[_.]\d/.exec(s);
  return m ? Number(m[1]) : null;
}

// ------------------------------------------------------------------------------------------------------------ escape

/** The query key the escape's fallback address carries: the intent could not open Chrome, so the page it opens (the
 * product's /join, which has the same escape) shows the steps instead of trying again. */
export const ESCAPE_KEY = "esc";

/** Apps whose browser refuses the microphone for sure: no "Try here anyway". The rest are a guess from the user agent. */
const SURE = new Set<InApp>(["instagram", "facebook", "messenger", "linkedin", "tiktok", "snapchat"]);
/** Apps known to hand an intent:// address to Android (Meta's in-app browser). Elsewhere it may show an error page. */
const INTENT_OK = new Set<InApp>(["instagram", "facebook", "messenger"]);
/** INAPP-IOS (4 Nov 2026, the owner: "the open in safari button on my phone doesn't work"): Meta's browser on an iPhone
 * drops x-safari-https:// without a word (prod, Instagram on iOS: 10 tries, none left the app). Facebook and Messenger
 * run the same browser. There the sheet shows at once: the app's own steps and Copy link, no Open in Safari. */
const SAFARI_BLOCKED = new Set<InApp>(["instagram", "facebook", "messenger"]);

/**
 * intent: Chrome on Android; safari: Safari on iOS 17 and later; browser: the phone's default browser on Android
 * (INAPP-BANNER); igext: Instagram's own instagram://extbrowser on an iPhone (INAPP-IGEXT, a test).
 */
export type EscapeHow = "intent" | "safari" | "browser" | "igext";

export interface EscapePlan {
  app: InAppApp;
  os: Os;
  /** Tried at once on the tap: Chrome by intent (Android, Meta's apps), Safari by x-safari-https (iOS 17 and later). */
  auto: EscapeHow | null;
  /** The sheet's own "Open in Chrome" or "Open in Safari" button, where that address is safe to offer. */
  button: EscapeHow | null;
  /** The app's browser refuses the microphone for sure (no "Try here anyway"). */
  sure: boolean;
  /** Where to open it: Chrome on Android, Safari on iOS. */
  browser: "Chrome" | "Safari" | "your browser";
}

/** How a visitor in an app's browser gets to a real one, or null in a real browser. Pure. */
export function escapePlan(ua: string | null | undefined, touch = false): EscapePlan | null {
  const app = inAppOf(ua);
  if (app === "none") return null;
  const os = osOf(ua, touch);
  const sure = SURE.has(app);
  if (os === "android") {
    return { app, os, auto: INTENT_OK.has(app) ? "intent" : null, button: app === "other-webview" ? null : "intent", sure, browser: "Chrome" };
  }
  if (os === "ios") {
    const v = iosMajor(ua);
    const safari = v !== null && v >= 17 && !SAFARI_BLOCKED.has(app) ? "safari" : null;
    // IG-TAP (16 Nov 2026): Instagram's own instagram://extbrowser opens the phone's browser where Safari's address is
    // refused (INAPP-IGEXT: it worked on the owner's iPhone).
    const ig: EscapeHow | null = app === "instagram" ? "igext" : null;
    return { app, os, auto: ig ?? safari, button: ig ?? safari, sure, browser: "Safari" };
  }
  return { app, os, auto: null, button: null, sure, browser: "your browser" };
}

/** An address without the escape's own mark (what is copied, opened and shown). Pure. */
export function withoutEscapeMark(href: string): string {
  try {
    const u = new URL(href);
    if (!u.searchParams.has(ESCAPE_KEY)) return href;
    u.searchParams.delete(ESCAPE_KEY);
    return u.toString();
  } catch {
    return href;
  }
}

/** Whether an address carries the escape's mark (an intent that fell back to the page). Pure. */
export function hasEscapeMark(search: string): boolean {
  return new URLSearchParams(search).has(ESCAPE_KEY);
}

/**
 * An Android intent address that opens `href` in Chrome, query and all (utm_*, via, fbclid). If Chrome is missing, the
 * app's browser opens the fallback: the same address with ?esc=1, where the page shows the steps instead of trying
 * again. Pure.
 */
export function chromeIntentUrl(href: string): string {
  const u = new URL(withoutEscapeMark(href));
  const fallback = new URL(u.toString());
  fallback.hash = "";
  fallback.searchParams.set(ESCAPE_KEY, "1");
  const scheme = u.protocol.replace(":", "");
  return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(fallback.toString())};end`;
}

/**
 * INAPP-BANNER (16 Nov 2026, the owner: "if not Chrome, it can take them to whatever the default browser in their
 * device is"): an Android intent address with no app named, so Android opens `href` in the phone's default browser (or
 * asks which one). Tried after the Chrome intent fell back here (?esc=1: no Chrome). Pure.
 */
export function browserIntentUrl(href: string): string {
  const u = new URL(withoutEscapeMark(href));
  const scheme = u.protocol.replace(":", "");
  return `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=${scheme};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end`;
}

/**
 * INAPP-IGEXT (16 Nov 2026, the owner: "try this"): Instagram's own address for opening a page outside its browser,
 * instagram://extbrowser/?url=..., reported on Apple's developer forums (thread 840249) as working where every Safari
 * address is refused; not documented by Meta, so it is tried on an iPhone in Instagram and the steps follow if the page
 * is still here. Pure.
 */
export function igExtBrowserUrl(href: string): string {
  return `instagram://extbrowser/?url=${encodeURIComponent(withoutEscapeMark(href))}`;
}

/**
 * IG-GATE (16 Nov 2026, the owner: "Anybody on an Instagram browser ... lands on a singular landing page which has only
 * one thing in the middle that says use your own device browser to access Studojo"): the phone a request's user agent
 * says, when it is Instagram's own browser on an iPhone or an Android phone; null anywhere else (Facebook, a real
 * browser, a computer). Read by the root loader, so the page is decided before it is drawn. Pure.
 */
export function instagramGateOs(ua: string | null | undefined): "ios" | "android" | null {
  if (inAppOf(ua) !== "instagram") return null;
  const os = osOf(ua);
  return os === "ios" || os === "android" ? os : null;
}

/**
 * IG-CARD (16 Nov 2026, the owner: "why is there an additional click after opening a new browser ... instead of just
 * being a direct Stu start speaking"): a homepage start tapped in an app's browser opens the homepage in the phone's
 * browser with ?stu=card, where the call takeover opens on the sign-up card at once (home-v3/start.tsx). A browser
 * plays sound only after a tap on the page, so Stu cannot speak on arrival; the one tap left is the sign-up itself,
 * not "Speak to my career agent" on the product's /join.
 */
export const ARRIVE_KEY = "stu";
export const ARRIVE_CARD = "card";

/**
 * ESC-TRACK (16 Nov 2026, the owner: "if there is anything to do on our side pls do it"; production 15:02 to 17:28: 49
 * people came out of Instagram, each counted as two visitors and sending Meta two Leads): the app browser's stu_vid
 * rides along as ?sv=<id>.<the tap's time, ms in base 36>, so the phone's browser takes the same visitor id when it has
 * none of its own (journey.ts planCookies). One person stays one visitor in our funnel, and one external_id for Meta's
 * pixel and server copies. The id stays in the address bar (the call takeover's #stu push puts the router's query back),
 * so it is good for half an hour only: a link copied later carries nobody.
 */
export const CARRY_VISITOR_KEY = "sv";
export const CARRY_MAX_AGE_MS = 30 * 60 * 1000;
/** A phone's clock may run a little ahead of ours. */
export const CARRY_CLOCK_SKEW_MS = 10 * 60 * 1000;

/**
 * The homepage with this visit's query (its ad keys) and ?stu=card: where a homepage start's escape lands. With a
 * visitor id (the caller checks it, journey.ts validVisitorId), ?sv=<id>.<nowMs in base 36> too. Pure.
 */
export function cardArrivalUrl(current: string, visitorId?: string | null, nowMs: number = Date.now()): string {
  const u = new URL(withoutEscapeMark(current));
  u.pathname = "/";
  u.hash = "";
  u.searchParams.set(ARRIVE_KEY, ARRIVE_CARD);
  if (visitorId) u.searchParams.set(CARRY_VISITOR_KEY, `${visitorId}.${nowMs.toString(36)}`);
  else u.searchParams.delete(CARRY_VISITOR_KEY);
  return u.toString();
}

/** Whether a tap's call start is the homepage's own (its start buttons, the takeover's sign-up card). Pure. */
export function homepageStart(cta: string): boolean {
  return cta.startsWith("start_") || cta.startsWith("signup_");
}

/**
 * ALL-APPS (16 Dec 2026, the owner: "I want people to get out of X browser, LinkedIn browser, everything. Any users that
 * come from that should redirect the same way Instagram is"): a tap on a call start leaves every app's browser on a
 * phone, not Instagram's alone. Where the app takes an address that opens the phone's browser (escapePlan's auto: Chrome
 * by intent in Meta's apps on Android, Safari by x-safari-https on iOS 17 and later outside Meta's apps, Instagram's own
 * address on an iPhone) it is tried at once and the sheet follows if the page is still here; where none is safe (Android
 * outside Meta's apps, where an intent may end on an error page; iOS before 17) the sheet shows at once, with that app's
 * steps, Copy link and Open in Chrome where safe. A computer or an unknown OS never. Pure.
 */
export function tapEscapes(plan: EscapePlan | null): boolean {
  return plan !== null && (plan.os === "android" || plan.os === "ios");
}

/**
 * ARRIVE-TEST (16 Dec 2026, the owner: "it is okay for it to land on the sign up page rather than landing once again on
 * the landing page"): what a visit that came out of an app's browser (?stu=card) sees first, half and half by its visitor
 * id. "card": the homepage's sign-up card, as since 16 Nov (one tap there, then /auth's Continue with Google). "auth":
 * straight to /auth, which starts Google by itself (AUTO_KEY): the card's tap is gone. From 6 to 15 Dec, 86% of the 1,483
 * Instagram joiners who reached a real browser and did not sign up never tapped the card. No id: the card. Pure.
 */
export type ArrivalVariant = "card" | "auth";
export function arrivalVariant(visitorId: string | null | undefined): ArrivalVariant {
  if (!visitorId) return "card";
  let h = 2166136261;
  for (let i = 0; i < visitorId.length; i++) {
    h ^= visitorId.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h % 2 === 0 ? "card" : "auth";
}

/** ARRIVE-TEST: /auth's key that starts Google on arrival (once a tab), and its value. */
export const AUTO_KEY = "go";
export const AUTO_GOOGLE = "google";

/** ARRIVE-TEST: the sign-up card's /auth link (home-v3/agent.ts homeSignIn) with Google started on arrival. Pure. */
export function autoGoogleHref(signIn: string): string {
  try {
    const u = new URL(signIn, "http://local");
    u.searchParams.set(AUTO_KEY, AUTO_GOOGLE);
    return u.origin === "http://local" ? `${u.pathname}${u.search}` : u.toString();
  } catch {
    return signIn;
  }
}

/** ARRIVE-TEST: whether /auth's query asks for Google at once. Pure. */
export function autoGoogleAsked(search: string): boolean {
  return new URLSearchParams(search).get(AUTO_KEY) === AUTO_GOOGLE;
}

/** IG-GATE: how its button leaves: Instagram's own way out on an iPhone; Chrome on Android, the default browser once Chrome failed. Pure. */
export function gateHow(os: "ios" | "android", search: string): EscapeHow {
  if (os === "ios") return "igext";
  return hasEscapeMark(search) ? "browser" : "intent";
}

/** The address that opens `href` in Safari from an app's browser (iOS 17 and later): x-safari-https://... Pure. */
export function safariUrl(href: string): string {
  const u = new URL(withoutEscapeMark(href));
  return `x-safari-${u.protocol.replace(":", "")}://${u.host}${u.pathname}${u.search}${u.hash}`;
}

/** The address an escape opens. Pure. */
export function escapeUrl(how: EscapeHow, href: string): string {
  if (how === "intent") return chromeIntentUrl(href);
  if (how === "browser") return browserIntentUrl(href);
  if (how === "igext") return igExtBrowserUrl(href);
  return safariUrl(href);
}

/**
 * INAPP-BANNER (16 Nov 2026, the owner: "if somebody opens studojo.com on an Instagram browser, it shows a button that
 * says you are on Instagram's browser, click this to go to your device's Chrome"): the banner shows on a phone in an
 * app's browser that surely gets in the way (Instagram, Facebook, Messenger, LinkedIn, TikTok, Snapchat), never in a
 * bare web view or WhatsApp, where the app is only a guess. Pure.
 */
export function bannerFor(plan: EscapePlan | null): plan is EscapePlan {
  return plan !== null && plan.sure && (plan.os === "android" || plan.os === "ios");
}

/** The banner's words: where they are, why their browser is better, and the button. Plain and short, no dashes. Pure. */
export function bannerCopy(plan: Pick<EscapePlan, "app" | "browser">): { title: string; lead: string; button: string } {
  return {
    title: `You're in ${appName(plan.app)}'s browser`,
    lead: `Google sign-in and the call with Stu work best in ${plan.browser}.`,
    button: `Open in ${plan.browser}`,
  };
}

/**
 * The sign-up card's link (home-v3/agent.ts homeSignIn), back to the typed setup (/start?typed&fresh) instead of the
 * call: the escape sheet's "Set up by typing instead". The same link otherwise (the visit's keys kept). Pure.
 */
export function typedSignIn(signIn: string): string {
  try {
    const u = new URL(signIn, "http://local");
    const next = u.searchParams.get("redirect");
    if (!next || !/\/start\?fresh(&|$)/.test(next)) return signIn;
    u.searchParams.set("redirect", next.replace(/\/start\?fresh/, "/start?typed&fresh"));
    return u.origin === "http://local" ? `${u.pathname}${u.search}` : u.toString();
  } catch {
    return signIn;
  }
}

const APP_NAMES: Record<InAppApp, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  messenger: "Messenger",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  snapchat: "Snapchat",
  whatsapp: "WhatsApp",
  x: "X",
  "other-webview": "This app",
};

/** The app's name as the sheet says it ("This app" for an unnamed web view). Pure. */
export function appName(app: InAppApp): string {
  return APP_NAMES[app];
}

/**
 * The sheet's words for an app on a phone, in Stu's voice: the title, why, the app's own steps to its "open in browser"
 * item, and the copy-link line. Plain and short, no dashes. Pure.
 */
export function escapeCopy(plan: Pick<EscapePlan, "app" | "os" | "browser">): { title: string; lead: string; steps: string[]; copy: string } {
  const { app, os, browser } = plan;
  const dots = os === "android" ? "⋮" : "•••";
  const where = `Tap ${dots} at the top right.`;
  const open = (label: string) => `Tap ${label}.`;
  let steps: string[];
  if (app === "instagram" || app === "facebook" || app === "messenger") steps = [where, open(os === "android" ? "Open in Chrome" : "Open in external browser")];
  else if (app === "linkedin") steps = [where, open(os === "ios" ? "Open in Safari" : "Open in browser")];
  else if (app === "tiktok") steps = [where, open("Open in browser")];
  else if (app === "snapchat") steps = [`Tap ${dots} or the share icon.`, open(os === "ios" ? "Open in Safari" : "Open in browser")];
  else steps = [`Tap ${dots} or the share icon.`, open(browser === "your browser" ? "Open in browser" : `Open in ${browser}`)];
  return {
    title: `Open this in ${browser} to talk to Stu`,
    lead: `${appName(app)}'s browser can't use your microphone, so the call can't start here.`,
    steps,
    copy: `Or copy the link and paste it into ${browser}.`,
  };
}
