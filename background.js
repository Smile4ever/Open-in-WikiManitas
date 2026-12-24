"use strict";
// Hands the address of a wiki page to the WikiManitas app, through its own kind of address: wikimanitas://open?url=…
// The app decides what it can open. This add-on reads nothing from the page.
const api = typeof browser === "undefined" ? globalThis.chrome : browser;

const SITES = [
	"wikipedia.org", "wiktionary.org", "wikibooks.org", "wikinews.org", "wikiquote.org", "wikisource.org",
	"wikiversity.org", "wikivoyage.org",
	// Of Wikimedia itself, the app only knows these.
	"commons.wikimedia.org", "commons.m.wikimedia.org", "meta.wikimedia.org", "meta.m.wikimedia.org",
	"species.wikimedia.org", "species.m.wikimedia.org", "incubator.wikimedia.org", "incubator.m.wikimedia.org",
	"wikidata.org"
];
const PATTERNS = SITES.map((site) => "*://*." + site + "/*");

/** The address that opens this page in the app, or null if it is not a page of a wiki. */
function appAddress(address) {
	let url;
	try {
		url = new URL(address);
	} catch {
		return null;
	}
	if (!/^https?:$/.test(url.protocol) || !SITES.some((site) => url.hostname === site || url.hostname.endsWith("." + site))) return null;
	const title = url.pathname.startsWith("/wiki/") ? url.pathname.slice(6) : url.pathname === "/w/index.php" ? url.searchParams.get("title") : "";
	if (!title) return null;
	// Of Wikidata, the app only opens items.
	if (/(^|\.)wikidata\.org$/.test(url.hostname) && !/^(Special:EntityPage\/)?Q\d+$/i.test(title)) return null;
	// Only what the app needs: no search words, no section, no login.
	const page = new URL(url.origin);
	page.protocol = "https:";
	if (url.pathname === "/w/index.php") {
		page.pathname = "/w/index.php";
		page.searchParams.set("title", title);
	} else page.pathname = url.pathname;
	return "wikimanitas://open?url=" + encodeURIComponent(page.href);
}

/** An address of an app leaves the page in the tab as it is. */
async function open(tab, address) {
	const target = appAddress(address);
	if (target) {
		await api.tabs.update(tab.id, { url: target });
		return;
	}
	await api.action.setTitle({ tabId: tab.id, title: api.i18n.getMessage("notAWiki") });
	await api.action.setBadgeText({ tabId: tab.id, text: "×" });
	setTimeout(() => {
		// The tab may be closed by now.
		Promise.all([
			api.action.setBadgeText({ tabId: tab.id, text: "" }),
			api.action.setTitle({ tabId: tab.id, title: api.i18n.getMessage("openPage") })
		]).catch(() => {});
	}, 3000);
}

if (api) {
	api.runtime.onInstalled.addListener(async () => {
		// Firefox for Android has no menus.
		if (!api.contextMenus) return;
		await api.contextMenus.removeAll();
		api.contextMenus.create({ id: "link", title: api.i18n.getMessage("openLink"), contexts: ["link"], targetUrlPatterns: PATTERNS });
		api.contextMenus.create({ id: "page", title: api.i18n.getMessage("openPage"), contexts: ["page"], documentUrlPatterns: PATTERNS });
	});
	api.contextMenus?.onClicked.addListener((info, tab) => open(tab, info.menuItemId === "link" ? info.linkUrl : info.pageUrl));
	api.action.onClicked.addListener((tab) => open(tab, tab.url));
}

if (typeof module !== "undefined") module.exports = { appAddress };
