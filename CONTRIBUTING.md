# Contributing to MeshContinuum

Documentation, use cases and contract review are welcome now. This repository holds the public documentation, the visual identity and the source of the [presentation site](site/README.md), but no application source: application code lives in [mecon-backend](https://git.deimos.dk/hoejriis/mecon-backend) (the web Reader and Backend components), [mecon-firmware](https://git.deimos.dk/hoejriis/mecon-firmware) and [mecon-app](https://git.deimos.dk/hoejriis/mecon-app), each with its own contribution rules.

## Choose a useful first contribution

- Clarify an unfamiliar term or a step a new operator cannot follow.
- Report a problem, ask a question, describe a use case or express beta interest. There is no public channel for these at the moment, because the project's repositories moved to its own forge, git.deimos.dk, which does not take outside accounts. A channel will be named here when there is one. Beta access remains invitation only, with no announced date.
- Review the public device contract in [mecon-firmware](https://git.deimos.dk/hoejriis/mecon-firmware).
- Improve the [presentation site](site/README.md): its copy, styles and mock-ups are plain HTML, CSS and SVG, and it builds with one Python script (see below).

**Where things are.** The project's repositories live on [git.deimos.dk](https://git.deimos.dk/hoejriis), its own forge. Anyone can read them, clone them and follow their releases. Opening an Issue or a pull request there needs an account, and outside accounts are not open at the moment, so the contribution paths below wait for that. Never include secrets or private traffic anywhere. For vulnerabilities, read [SECURITY.md](SECURITY.md) first.

## Documentation pull requests

State the reader's problem, your change and which links or claims you checked. Product pages describe the product as designed. What is available now belongs on [availability](docs/CAPABILITIES.md) only, so keep status out of other pages. Follow the [maintainer brief](docs/PRODUCT_MESSAGING.md) for product wording. Screenshots must use sanitized or synthetic data and identify their version and date. Mock-ups of a design that is not built are not screenshots: they must be original artwork with synthetic content, and be captioned as a target interface, illustrative demo data, not a release.

## Site changes

The site's source is in [`site/src/`](site/src). To build and look at it locally:

```sh
python3 site/build.py --dev --map
cd site/dist && perl -e 'alarm shift; exec @ARGV' 1800 python3 -m http.server 8800 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8800/`. `--dev` allows uncommitted changes and does not publish anything; a release build is made by the maintainers. A site pull request should say which copy or asset it changes, keep the page usable on phones and iPads (alt text, contrast, keyboard use), and leave the map's behaviour, the sign-in link and `site.js` alone unless that is its purpose. The [site README](site/README.md) and [integration contract](site/CONTRACT.md) have the rules.

## Design boundaries

Preserve ordinary offline MeshCore operation, instance-neutral product configuration and backend-neutral firmware contracts. V3/V4 Companion/Repeater are intended hardware targets subject to individual acceptance. Device actions are explicit, authorized and capability-aware. Federation uses versioned application events.

Discuss changes to wire protocols, persisted data, trust or device management before implementation. Later code PRs will need proportionate tests, compatibility/migration notes and real hardware evidence where applicable.

Contributions to this repository use its [Apache-2.0 licence](LICENSE). Firmware is licensed separately.
