# Contributing to MeshContinuum

Documentation, use cases and contract review are welcome now. This repository holds the public documentation, the visual identity and the source of the [presentation site](site/README.md), but no application source: application code lives in [mecon-backend](https://github.com/hoejriis/mecon-backend) (the web Reader and Backend components), [mecon-firmware](https://github.com/hoejriis/mecon-firmware) and [mecon-app](https://github.com/hoejriis/mecon-app), each with its own contribution rules.

## Choose a useful first contribution

- Clarify an unfamiliar term or a step a new operator cannot follow.
- Report a problem, ask a question, describe a use case or express beta interest. Open a [GitHub Issue on this repository's mirror](https://github.com/hoejriis/MeshContinuum/issues); you need only a GitHub account. The maintainers refile anything actionable on the project's forge and close the GitHub Issue with a link to it, where you can follow it. Beta access remains invitation only, with no announced date.
- Review the public device contract in [mecon-firmware](https://github.com/hoejriis/mecon-firmware).
- Improve the [presentation site](site/README.md): its copy, styles and mock-ups are plain HTML, CSS and SVG, and it builds with one Python script (see below).

**Where things are.** Read the documentation and the source of every MECON repository on GitHub, at [github.com/hoejriis](https://github.com/hoejriis): each repository there mirrors its development home and follows every change to `main` within minutes. Development happens on the project's own forge, [git.deimos.dk](https://git.deimos.dk/hoejriis): Issues, pull requests, CI and releases with their downloads live there, and anyone can read them and follow the releases. Opening an Issue or a pull request on the forge needs a forge account, and outside accounts are not open at the moment: open [a GitHub Issue](https://github.com/hoejriis/MeshContinuum/issues) instead, and propose a change there, with the text or a patch. Never include secrets or private traffic anywhere. For vulnerabilities, read [SECURITY.md](SECURITY.md) first.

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

Preserve ordinary offline MeshCore operation, instance-neutral product configuration and backend-neutral firmware contracts. What hardware each firmware release covers, and what has been verified on it, is stated in [availability](docs/CAPABILITIES.md) and the firmware's own records. Device actions are explicit, authorized and capability-aware. Federation uses versioned application events.

Discuss changes to wire protocols, persisted data, trust or device management before implementation. This repository holds documentation and the presentation site; code lives in [mecon-firmware](https://github.com/hoejriis/mecon-firmware), [mecon-backend](https://github.com/hoejriis/mecon-backend) and [mecon-app](https://github.com/hoejriis/mecon-app), whose own contributing guides set their test and evidence rules.

Contributions to this repository use its [Apache-2.0 licence](LICENSE). Firmware is licensed separately.
