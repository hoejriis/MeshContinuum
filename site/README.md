# MeshContinuum presentation site

The public front page for MeshContinuum. It is built into one static, versioned artifact, which a deployment such as mecon.cloud serves as its front page. How a deployment consumes it is in the [integration contract](CONTRACT.md).

## Layout

| Path | What it is |
|---|---|
| `src/index.html` | The page. `{{ASSET}}` and `{{VERSION}}` are filled in at build time |
| `src/style.css`, `src/site.js` | Styles, and the small script that reads the instance's name and sign-in link |
| `src/target/` | Original SVG mock-ups of the target web Reader and native app, labelled as target interface with demo data |
| `src/*.png`, `src/*.svg` | Icons, the header mark and the social preview, copied from `brand/`  |
| `src/map/` | The front-page activity map: `map.js`, `feeds.js`, `map.css`, synthetic `fixtures/` for local work, the `basemap.json` outline and a vendored copy of Leaflet. Built only with `--map` |
| `tools/make_basemap.sh` | Rebuilds `basemap.json` from Natural Earth, in a throwaway container |
| `tools/check_links.py` | Checks the links in a build and in the repository's Markdown; the `gate` check runs it on both builds for every pull request and every push to `main` |
| `VERSION` | The site version. It is independent of Backend and firmware versions |
| `build.py` | Builds `dist/`: the page, the assets, `site.json`, the tarball and `SHA256SUMS` |

## Build and preview

```sh
python3 site/build.py --dev
cd site/dist && perl -e 'alarm shift; exec @ARGV' 1800 python3 -m http.server 8800 --bind 127.0.0.1
```

Open `http://127.0.0.1:8800/`. A release build, without `--dev`, refuses uncommitted changes under `site/`.

### The activity map

`python3 site/build.py --dev --map` adds the front-page activity map. Without `--map`, the build leaves out `src/map/` and every `<!-- MAP:BEGIN -->` block in `index.html`, and keeps the `<!-- NOMAP -->` blocks; with it, the other way round. `site.json` records which (`"map"`). Markers are whole lines.

The live page's map reads the public feed with `pollFeed` (`data-feed="poll"` in `index.html`) and makes no request outside its own origin. Its sources are credited in the map's legend and in its attribution line: MECON's own receivers and [Meshat.se](https://meshat.se/) (CC BY 4.0). It draws the public nodes that have a location as turquoise dots. When one is heard, or a repeater is seen passing a packet on, it draws a violet pulse (a solid core and a ring rippling outward) and a thin line to each radio that heard it or to the next repeater on the path. Each shows for up to 15 seconds, never past the event's own expiry, and fades only at the end. An event reaches the map some seconds after it happened (the feed lets it live until 45 seconds after), so the map runs up to about half a minute behind; that is expected. A line is keyed by its short-lived reference, so a repeat refreshes it rather than drawing a second one. A repeated or already expired event is never drawn, and every pulse and line is cleared when the feed is not live. Reduced motion gets still highlights and lines. On a tablet or desktop (740 px and wider) the map takes the right half of the opening view, beside the introduction; on a phone it follows the introduction at full width. A legend, "How to read the map", explains the dot, the pulse and the line in words beside their glyphs, says that the map shows only what participating sources report, and names the status badge's states. It sits beside the map from 1100 px, and directly below it on narrower screens.

The data comes through `map/feeds.js`. `fixtureFeed` is a synthetic feed for local work and checks: remove `data-feed` from the map element to use it, and never release it. The live adapters read the public feed on the same origin, under `/api/public/v1/` (or the element's `data-feed-base`):

- `pollFeed` (`data-feed="poll"`) reads `<base>nodes`, then `<base>events?since=<cursor>`, which answers `{cursor, events, poll_after_ms}`. It spreads each batch over the poll interval, oldest first. HTTP 410 refetches the catalogue and polls again with no cursor; 429 and 503 honour Retry-After; `poll_after_ms` is clamped to 2–60 seconds. A `node_revoked` entry in the list removes that node at once.
- `streamFeed` (`data-feed="stream"`) reads the same catalogue and a server-sent `<base>events` stream. 50 seconds without a heartbeat is a dead stream, and `resync_required` or a refused stream starts again with no cursor.

Both refetch the catalogue at least every 15 minutes, and remove a node that a fresh catalogue no longer lists.

On touch screens one finger scrolls the page and two fingers zoom; the mouse wheel scrolls the page.

**A radio's page.** A click or tap on a dot opens that radio's page in a panel (over the map's lower left corner from 740 px, under the map on phones), at `/#/nodes/<public_node_id>`. The address can be shared: opening it scrolls to the map, centres the radio and opens the panel once the catalogue has loaded. The panel shows only what the map already shows: the name, the type, the position as the radio publishes it, when it was last heard (relative and in UTC), the key, and how many pulses the page has seen for it since it opened. Nothing extra is fetched. A key that is not on the map, or no longer is, gets "Not on the public map now". Close, Back and a link to another part of the page close the panel. **Find a radio by name**, beside the map, opens the same page from the keyboard: it offers each radio as name, type and the first eight characters of its key, and a plain name opens the radio if only one has it. On a coarse pointer (a touch screen) each dot has an invisible hit circle of radius 12 px, a 24 px target, in a pane below the dots: a tap right on a dot opens that dot, and a tap that lands only in hit circles opens the radio whose dot is nearest to it. Close gives focus back to the name search, or to the map on a touch screen, so it does not open the on-screen keyboard. The page is a fragment, so it claims no route beyond the contract's (section 2) and the key is never sent to a server.

**Social preview tags.** The page's `og:image` and `twitter:image` are relative paths under `/site/<version>/`, and the page has no `og:url` or canonical link. This is deliberate: the artifact is instance-neutral ([contract section 4](CONTRACT.md#4-instance-configuration)) and names no instance's origin, so a scraper that needs absolute URLs may not show the image.

## Releasing

There is no release workflow: a maintainer runs each step by hand.

1. Bump `VERSION`, and merge the change.
2. Once the `gate` check on that commit of `main` is green, run `python3 site/build.py --map` (the live page carries the map; without `--map` the build has the planned-map wording instead). Note the tarball sha256 and the tree digest it prints.
3. Create the release `site-vX.Y.Z` from that commit, with `dist/meshcontinuum-site-X.Y.Z.tar.gz` and `dist/SHA256SUMS` attached. Put the source commit, the tarball sha256 and the tree digest in the notes.
4. Pin it. **mecon.cloud** serves the site from disk at its edge ([contract section 6.2](CONTRACT.md#62-served-from-disk-at-the-edge)), and this repository's maintainers pin it there themselves, with their restricted pin access: `pin site-vX.Y.Z <tarball sha256>`, then `status` to confirm the version and tree digest. A consumer that vendors the site in its application ([section 6.1](CONTRACT.md#61-vendored-by-the-application)) is told the version and pins it by itself.
5. Run the joint check ([section 8](CONTRACT.md#8-before-a-live-front-page-is-replaced)) against the live page: assets, sign-in, links, the application's own routes, phone, iPad and desktop. The page's `generator` meta names the live version.
6. If anything fails, roll back by pinning the previous version, which is still on disk.

A published release is never edited or replaced. A fix is a new version.

## What belongs here

Only public-safe presentation: copy, styles, icons, target mock-ups and demo screenshots of the phone app. Never sign-in or session code, Reader or Backend source, configuration, credentials, or any instance's names and addresses. Copy follows the [maintainer brief](../docs/PRODUCT_MESSAGING.md), and says nothing about availability beyond the one notice that links to [availability](../docs/CAPABILITIES.md).

## Provenance

The map outline in `src/map/basemap.json` is derived from [Natural Earth](https://www.naturalearthdata.com/) 1:10m countries (public domain), release v5.1.2, by `tools/make_basemap.sh`. `src/map/vendor/leaflet/` is [Leaflet](https://leafletjs.com/) 1.9.4 from npm, checked against the registry's sha512 integrity; its BSD-2-Clause licence is alongside it. The map fixtures are synthetic: no name, key or position belongs to a real radio.


The page, its styles and its diagram were taken from the hosted service's front page, written by the same author. The icons, the header mark and the social preview are copies of the files in [`brand/`](../brand), described in the [brand guide](../docs/BRAND.md). That page's sign-in panel and its script stayed with the service. The mock-ups in `src/target/` are original artwork drawn for this repository in the brand palette and system font, using the mark from `brand/`, with synthetic names, places and messages only; they use no MeshCore One or other third-party artwork, are licensed with the repository, and each says inside the image that it is a target interface with demo data and not a release. Licensed with this repository under [Apache-2.0](../LICENSE).

The phone app screenshots in `src/app/` come from the app's screenshot mode in [mecon-app](https://github.com/hoejriis/mecon-app) (`docs/screenshots/`), resized to 585 px wide JPEG: Chats, a conversation, and the MECON Backend page served by the app's debug-only demo Backend. They show synthetic demo data only. The app is GPL-3.0, based on [MeshCore One](https://github.com/MeshCore-One/MeshCoreOne).
