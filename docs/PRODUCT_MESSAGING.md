# Product message: maintainer brief

This is the editorial brief for maintainers. It sets the product message that the README, these docs and the presentation site share. It is not a product page. Readers should start at the [README](../README.md). It keeps no status of its own: what is available is on [availability](CAPABILITIES.md) only.

The visual identity (mark, palette and files) is in the [brand guide](BRAND.md).

## Purpose

MECON is an independent, exploratory, non-commercial project. It exists to experiment with how independent MeshCore radios, observations, identities and sites can work together, and to share what is learned so others reuse it, try it and contribute. It has no revenue objective. mecon.cloud may one day ask for voluntary help with hosting costs; that is not a subscription or a business model, and copy never presents it as one.

## Audiences

The three places share the same facts and boundaries, but not the same reader:

| Where | Reader | Approach |
|---|---|---|
| mecon.cloud | Someone who has never heard of MeshCore | Explain MeshCore in plain words before any MECON term (Companion, observer, Reader, Backend, broker). Lead with what it makes possible |
| This repository's docs | Someone who already uses MeshCore | Start from recognisable MeshCore situations and what MECON adds to them. [MeshCore basics](MESHCORE.md) is an optional reference, not the opening |
| mecon-firmware's docs | Developers and integrators | Present generic improvements to stock firmware that any manager can use. MeshContinuum is one manager among many |

## Hero

**Text over radio. See your mesh online.**

This is the one tagline: the site, this page, the website story and the social image (`brand/og.svg`) all carry it.

Your mesh stays independent. MECON makes it more useful when connected.

Bring messages captured by your Companions and configured observer sources into one web Reader. Keep history, understand reception and manage supported devices, while normal MeshCore radio operation stays independent of the Internet.

Actions:
- **Explore the project** → <https://github.com/hoejriis/MeshContinuum>
- **Express beta interest** → a GitHub Issue on the MeshContinuum mirror, https://github.com/hoejriis/MeshContinuum/issues; say access is by invitation.
- **Sign in**, for existing users → the deployment's own sign-in route. The site links to it and holds no sign-in logic.

## Benefit cards

**One Reader, more reception.** See traffic captured by the sources available to your deployment. Keep one message with its reception evidence, even when several observers hear it.

**Manage devices remotely.** Check connectivity and health, configure supported devices and send through an authorised Companion gateway. The actions available depend on the device.

**Your infrastructure, your control.** MECON is free and open source: the firmware, Reader and app sources are public; a packaged Backend is not yet released. Run it hosted, at home, or across several sites. mecon.cloud is one deployment, not a required service.

## The availability notice

Product copy describes the experience as designed. One short notice, and only one, says where things stand, and links to [availability](CAPABILITIES.md). It never promises a date, open registration, a supported release or an installable Backend. When availability changes, the notice and that page change together, and nothing else carries status.

## Screenshots

Three kinds of image exist, and they are never mixed.

**Beta screenshots** are real screenshots from the hosted beta, with synthetic identities, places and messages. Caption every one with the version shown in the Reader at capture, the date, and that the data is made up. They appear only in the documentation (`docs/images/`), never on the presentation site.

The current set was captured on 9 October 2026, on a build whose Reader showed **v0.193.0**, with synthetic demo data. That build already carried the Reader wording first released in v0.194.0. Captions say v0.193.0, because that is the version the images show.

**Phone app screenshots** are real screenshots of a development build of the iPhone app ([mecon-app](https://github.com/hoejriis/mecon-app)), taken in its screenshot mode with synthetic demo data only: made-up names, messages, `example.com` links and demo nodes. They appear on the presentation site under "The phone app today", in `site/src/app/`, with dark-mode shots to match the page. The section says the app is not on the App Store, and that the screens show radio messaging only, not conversations through a Backend. Every set credits the app as GPL-3.0, based on MeshCore One, and a map shot credits its tiles (OpenFreeMap, © OpenMapTiles, data © OpenStreetMap contributors). The app's screenshot mode can now also show conversations from a debug-only demo Backend (its `docs/screenshots/backend-*.png`).

**Target interface mock-ups** are original SVG artwork that shows where the web Reader and the native app are heading. They are never product evidence. Every one is captioned "Target interface — illustrative demo data, not a release" both on the page and inside the image, uses the official brand colours and mark, and contains only synthetic names, places and messages: no real user, device, key or coordinate, no stock imagery and no MeshCore One or other proprietary artwork. They sit under "what the applications are designed to look like", and the label is unmistakable on every one. They show no fleet administration in the native app, no inferred transmitter position or path on the map, and no private message data in Fleet.

The inventory, in `site/src/target/`:

| File | Shows | Shown |
|---|---|---|
| `reader-chats-desktop.svg` | Web Reader Chats: separate scroll areas, newest at the bottom, send line with characters left, region and location controls, identity and connectivity | Primary |
| `reader-fleet-desktop.svg` | Web Reader Fleet for a Fleet Owner: sidebar, device table, collapsed Log, Console and Advanced configuration | Primary |
| `app-chats-phone.svg` | Native app Chats: selected identity, Companion and Backend connectivity, next send path | Primary |
| `reader-settings-desktop.svg` | Web Reader Settings for an ordinary user, role-scoped menu | Gallery |
| `app-observer-phone.svg` | Native app: mobile observer status and the optional coverage switch, off by default | Gallery |
| `map-sample-desktop.svg` | Map concept with made-up positions, receivers and one pulse, no paths | Gallery |

A design change that alters one of these is a new asset in the same run as the design decision, never a silent edit.

## Editorial boundaries

Do not imply:
- open registration or a launch date;
- downloads that do not exist;
- guaranteed reception or delivery;
- support for every board or browser;
- that the native app is on the App Store or publicly downloadable (it is in a restricted TestFlight), or that a feature the app does not yet have is built (a coverage map, or a working push: registration is built, but none has been received), or that coverage has been uploaded;
- that every message reaches the history: only what a source heard and the reader may see;
- a Reader that works without a Backend;
- operator-blind hosted decryption;
- a live map or live counters before a real public feed is deployed;
- autonomous outage forwarding or the earlier beta firmware's sync channel as planned work (both are retired);
- a commercial offer, subscription or sales funnel.

"Free and open source" describes the public sources: the firmware's source is public, and so are the web Reader's and the native app's. A packaged Backend is not yet released.

The site and the docs must stay usable on phones and iPads.
