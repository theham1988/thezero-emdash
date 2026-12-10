/*
 * Attribution capture for every page of the site.
 *
 * Reads the ad click parameters from the URL on landing, keeps them for the
 * browser session, and exposes window.zpAttr(key) so any form can attach them
 * to a lead even when the visitor browsed other pages before submitting.
 *
 * A new ad click (any tracked parameter in the URL) replaces the stored set.
 *
 * When a visitor comes back in a later session without the ad parameters, the
 * Google Ads click id is read from Google's own first-party cookie (_gcl_aw,
 * kept 90 days), so the lead can still be matched to its ad click.
 */
(function () {
	var KEYS = [
		"utm_source",
		"utm_medium",
		"utm_campaign",
		"utm_content",
		"utm_term",
		"gclid",
		"gbraid",
		"wbraid",
		"gad_source",
		"fbclid",
		"msclkid",
	];
	var STORE = "zp_attr";
	var params = new URLSearchParams(window.location.search);
	var fromUrl = {};
	var hasAny = false;
	for (var i = 0; i < KEYS.length; i++) {
		var v = params.get(KEYS[i]);
		if (v) {
			fromUrl[KEYS[i]] = v;
			hasAny = true;
		}
	}

	var stored = {};
	try {
		stored = JSON.parse(sessionStorage.getItem(STORE) || "{}") || {};
	} catch (e) {
		stored = {};
	}

	// The words the visitor searched for, when the search engine passes them on.
	// Google hides them for organic clicks; some other engines still send them.
	function searchTermFrom(referrer) {
		try {
			var q = new URL(referrer).searchParams;
			var names = ["q", "query", "text", "p", "wd", "keyword"];
			for (var n = 0; n < names.length; n++) {
				var t = q.get(names[n]);
				if (t && t.trim()) return t.trim().slice(0, 200);
			}
		} catch (e) {}
		return "";
	}

	if (hasAny) {
		fromUrl.landing_page = window.location.href;
		fromUrl.referrer = document.referrer || "";
		fromUrl.search_term = fromUrl.utm_term || searchTermFrom(document.referrer);
		stored = fromUrl;
	} else if (!stored.landing_page) {
		stored.landing_page = window.location.href;
		stored.referrer = document.referrer || "";
		stored.search_term = searchTermFrom(document.referrer);
	}

	try {
		sessionStorage.setItem(STORE, JSON.stringify(stored));
	} catch (e) {
		/* storage blocked: the current URL still works below */
	}

	// "GCL.<timestamp>.<gclid>" (older) or "2.1.k<..>$i<timestamp>" style values: take the click id part.
	function gclidFromCookie() {
		try {
			var m = document.cookie.match(/(?:^|;\s*)_gcl_aw=([^;]+)/);
			if (!m) return "";
			var v = decodeURIComponent(m[1]);
			var old = v.match(/^GCL\.\d+\.(.+)$/);
			if (old) return old[1];
			var k = v.match(/(?:^\d+\.\d+\.|\$)k([^$]+)/);
			return k ? k[1] : "";
		} catch (e) {
			return "";
		}
	}

	window.zpAttr = function (key) {
		var v = params.get(key) || stored[key] || "";
		if (!v && key === "gclid" && !stored.gbraid && !stored.wbraid) v = gclidFromCookie();
		return v;
	};
	window.zpAttrAll = function () {
		var out = {};
		for (var k in stored) out[k] = stored[k];
		for (var j = 0; j < KEYS.length; j++) {
			var cur = params.get(KEYS[j]);
			if (cur) out[KEYS[j]] = cur;
		}
		if (!out.gclid) {
			var g = window.zpAttr("gclid");
			if (g) out.gclid = g;
		}
		return out;
	};
})();
