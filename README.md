Open in WikiManitas
=============

Opens a page of Wikipedia or a sister project, or an item of Wikidata, in [WikiManitas](https://github.com/Smile4ever/WikiManitas), an app for editors on Windows, macOS and Linux.

* Click the button in the toolbar to open the page you are looking at.
* Right-click a page or a link to a page, and choose "Open in WikiManitas".

The first time, your browser asks whether it may open WikiManitas. If the app is open already, the page appears there in a new tab. Nothing is saved until you do that yourself in the app.

You need WikiManitas 0.15.0 or newer, installed with the installer. The browser cannot find a copy that you only unpacked, such as the AppImage.

## Privacy

The add-on collects nothing and sends nothing over the internet. It only sees the address of a tab when you click the button, and gives the address of the page to the app on your own computer. Search words and sections in the address are left out.

## Development

* `npm test` runs the tests
* `npm run lint:firefox` checks the add-on for Firefox
* `npm run build` builds `web-ext-artifacts/open_in_wikimanitas-<version>.firefox.zip` and `.chrome.zip`

GitHub does all three for every push; the zips are under "Artifacts" of a run.

To try it in Firefox: `about:debugging`, "This Firefox", "Load Temporary Add-on" and choose `manifest.json`. In Chrome: `npm run build`, then `chrome://extensions`, "Developer mode", "Load unpacked" and choose `dist/chrome`.
