import type { APIRoute } from "astro";
import { trackingBody, trackingHead } from "../tracking";
import refreshCss from "./refresh.css?raw";
import type { Variant } from "./variants";

const between = (html: string, open: string, close: string) => {
	const a = html.indexOf(open);
	const b = a < 0 ? -1 : html.indexOf(close, a + open.length);
	return b < 0 ? null : html.slice(a + open.length, b);
};

/** Swap title, meta description, H1 and intro for one variant. Returns the page unchanged if a marker is missing. */
function applyVariant(html: string, v: Variant): string {
	const title = between(html, "<title>", "</title>");
	const desc = between(html, '<meta name="description" content="', '"');
	const h1 = between(html, '<h1 data-i18n="hero_h1">', "</h1>");
	const intro = between(html, '<p data-i18n="hero_p">', "</p>");
	if (title === null || desc === null || h1 === null || intro === null) return html;
	let out = html
		.replace(`<title>${title}</title>`, `<title>${v.title}</title>`)
		.replace(`<meta name="description" content="${desc}"`, `<meta name="description" content="${v.description}"`)
		.replace(`<h1 data-i18n="hero_h1">${h1}</h1>`, `<h1 data-i18n="hero_h1">${v.h1}</h1>`)
		.replace(`<p data-i18n="hero_p">${intro}</p>`, `<p data-i18n="hero_p">${v.intro}</p>`);
	if (v.lang) {
		// Non-English: the inline script already holds this language; just mark the document.
		return out.replace('<html lang="en">', `<html lang="${v.lang}">`);
	}
	// English: the inline script re-applies its own strings on load, so swap them there too.
	const enH1 = between(html, "hero_h1:'", "'");
	const enIntro = between(html, "hero_p:'", "'");
	if (enH1 === null || enIntro === null) return html;
	out = out.replace(`hero_h1:'${enH1}'`, `hero_h1:'${v.h1}'`).replace(`hero_p:'${enIntro}'`, `hero_p:'${v.intro}'`);
	return out;
}

/**
 * Serves a standalone landing page (src/landing/*.html) with the shared
 * site tracking injected at its two markers. With `variants`, the hero is
 * matched to the ad group named in utm_content (or to ?lang= for a
 * non-English variant).
 */
export function landingRoute(page: string, variants: Record<string, Variant> = {}): APIRoute {
	const html = page
		.replace("<!--ZP_TRACKING_HEAD-->", trackingHead)
		.replace("<!--ZP_TRACKING_BODY-->", trackingBody)
		// Nov 2026 design refresh, shared by both landing pages.
		.replace("<!--ZP_REFRESH_CSS-->", `<style>${refreshCss}</style>`);
	const built = new Map<string, string>();
	const byLang = Object.values(variants).filter((v) => v.lang);

	return ({ url }) => {
		const headers: Record<string, string> = {
			"Content-Type": "text/html; charset=utf-8",
			"Cache-Control": "public, max-age=300",
		};
		// Keep the staging address out of Google until the real domain is live.
		if (url.hostname.endsWith(".workers.dev")) headers["X-Robots-Tag"] = "noindex, nofollow";
		const lang = url.searchParams.get("lang");
		const key = url.searchParams.get("utm_content") ?? "";
		// An explicit ?lang= wins: a language variant if one exists, else the page as it is.
		const variant = lang && lang !== "en" ? byLang.find((v) => v.lang === lang) : Object.hasOwn(variants, key) ? variants[key] : undefined;
		if (!variant || (variant.lang && variant.lang !== lang)) return new Response(html, { headers });
		const id = variant.title;
		if (!built.has(id)) built.set(id, applyVariant(html, variant));
		return new Response(built.get(id), { headers });
	};
}
