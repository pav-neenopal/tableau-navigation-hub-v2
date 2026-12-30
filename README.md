# Navigation Hub (single-file version)

A Tableau dashboard extension: one navigation page for all your dashboards. The whole extension is `index.html` (markup, styles, script). There is no build step.

## Files

| File | What it is |
|---|---|
| `index.html` | The extension. The hub and every pop-up are this one file (pop-ups open as `index.html?v=add`, `?v=appearance`, …). |
| `config.js` | Settings that change between local, test and live. Loaded first. |
| `tableau.extensions.1.latest.js` | **Add this yourself**, next to `index.html` (from Tableau's `extensions-api` repository, `lib/`). Tableau's own address is used only as a fallback if it is missing. |
| `navigation-hub.trex` | Manifest for Tableau Exchange and the hosted page. |
| `navigation-hub.local.trex` | Manifest for testing: points at `http://localhost:8765`. Never upload. |
| `dev_server.py` | Local test server. Never upload. |
| `logo.svg`, `logo_mark.svg`, `icon_280.png` | Logo, mark, and the 280×280 Exchange icon (also embedded in the `.trex`). |

## Test locally in Tableau Desktop

1. Put `tableau.extensions.1.latest.js` in this folder.
2. Run `python dev_server.py` (leave it running).
3. In Tableau Desktop, add an **Extension** object to a dashboard, choose **My Extensions**, pick `navigation-hub.local.trex`.
4. Edit a file and reload the extension. The server sends no-cache headers, so you always see the latest.

Opening `http://localhost:8765/index.html` in a browser also works: the page says it is outside Tableau and shows sample data.

## Account modes (`config.js` → `accounts`)

- `off`: building features. A test **License: Free / Pro** switch is shown. No sign-in.
- `mock`: pretend accounts. **Activate Pro** opens a test panel with cases (works, bad code, no plan, plan ended, sign-in ends, offline, website problem). No network.
- `live`: real sign-in against `api`. Needs the website's `/auth/signin`, `/auth/refresh` and `/licence/activate`.

## Release

1. Set `accounts` to `live` and fill in `api` and `links` in `config.js`.
2. Replace the author e-mail in `navigation-hub.trex`; check the `<url>` points to where you host `index.html`.
3. Upload to GitHub Pages: `index.html`, `config.js`, `tableau.extensions.1.latest.js`, logos. Do not upload `dev_server.py` or `*.local.trex` (see `.gitignore`).
4. Submit `navigation-hub.trex` to Tableau Exchange.

## Notes for the privacy policy and listing

- Only the Tableau library is loaded from outside (and only if the local copy is missing). No CDNs, analytics or tracking.
- Browser storage: a sign-in token in `localStorage`, and the one-time activation code in `sessionStorage` while activating. Nothing else. Signing out deletes both.
- Worksheet data is read only if **Access control** is switched on.
