Publishing in the add-on stores
=============

What to fill in at [addons.mozilla.org](https://addons.mozilla.org/developers/) (AMO) and in the Chrome Web Store.

## Files

Run `npm test`, `npm run lint:firefox` and `npm run build`. Upload from `web-ext-artifacts`:

* AMO: `open_in_wikimanitas-<version>.firefox.zip`. The code is not minified or bundled, so AMO needs no separate source code.
* Chrome: `open_in_wikimanitas-<version>.chrome.zip`

## Texts

**Name:** Open in WikiManitas

**Summary:** Opens the Wikipedia page you are looking at in WikiManitas, an app for editors on Windows, macOS and Linux.

**Description:**

> Reading a page on Wikipedia and want to edit it in WikiManitas? Click the button in the toolbar, or right-click a link and choose "Open link in WikiManitas". The page opens in the app.
>
> It works on Wikipedia, its sister projects (such as Wiktionary and Wikivoyage), Wikimedia Commons, Meta-Wiki and items of Wikidata.
>
> You need WikiManitas 0.15.0 or newer, installed with the installer: https://github.com/Smile4ever/WikiManitas/releases
>
> The add-on collects nothing and sends nothing over the internet. It gives the address of the page to the app on your own computer. Nothing on the wiki changes until you save it in the app.
>
> WikiManitas is a project by a volunteer. It is not made or supported by the Wikimedia Foundation.

**Category:** AMO: Other. Chrome: Tools.

**Support:** https://github.com/Smile4ever/WikiManitas/issues

## Questions of the stores

| Question | Answer |
|---|---|
| Why `activeTab`? | To read the address of the tab when the user clicks the button |
| Why `contextMenus`? | For "Open in WikiManitas" when the user right-clicks a page or a link |
| Single purpose (Chrome) | Opens a page of a wiki in the WikiManitas app |
| Remote code (Chrome) | No |
| Data collected | None |

**Notes for the reviewer:**

> The add-on opens an address such as wikimanitas://open?url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FGhent, which the app registers when it is installed. Without the app, the browser says that it does not know this kind of address. To test: install the app from the page above, open a page on en.wikipedia.org and click the button. The app is free and needs no account to open a page.

## Tested

* Firefox 162 on Windows, on 24 December 2026, with a development build of the app: the button, the menu on a link, a page that is not on a wiki (the button shows × for three seconds), and the question of Firefox whether the add-on may open the app.
* Not yet: Chrome, macOS, Linux, and the app installed with its installer.
