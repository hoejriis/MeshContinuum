# Contributing to MeshContinuum

Documentation, use cases and contract review are welcome now. This repository holds the public documentation, the visual identity and the source of the [presentation site](site/README.md), but no application source: application code lives in [mecon-backend](https://github.com/hoejriis/mecon-backend) (the web Reader and Backend components), [mecon-firmware](https://github.com/hoejriis/mecon-firmware) and [mecon-app](https://github.com/hoejriis/mecon-app), each with its own contribution rules.

## Choose a useful first contribution

- Clarify an unfamiliar term or a step a new operator cannot follow.
- [Report a problem or ask a question](https://github.com/hoejriis/MeshContinuum/issues/new?template=feedback.yml).
- [Describe a use case](https://github.com/hoejriis/MeshContinuum/issues/new?template=use-case.yml).
- [Express beta interest](https://github.com/hoejriis/MeshContinuum/issues/new?template=beta-interest.yml). Access remains invitation only, with no announced date.
- Review the public device contract in [mecon-firmware](https://github.com/hoejriis/mecon-firmware).
- Improve the [presentation site](site/README.md): its copy, styles and mock-ups are plain HTML, CSS and SVG, and it builds with one Python script (see below).

**Issues or Discussions?** Use [Discussions](https://github.com/hoejriis/MeshContinuum/discussions) for questions (Q&A), ideas and general conversation, and Issues for a specific documentation problem, use case or the beta-interest form above. Firmware-specific technical discussion belongs in [mecon-firmware's Discussions](https://github.com/hoejriis/mecon-firmware/discussions). Search first. Never include secrets or private traffic; use [SECURITY.md](SECURITY.md) for vulnerabilities.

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
