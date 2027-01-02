# MeshContinuum documentation

Read in order, or jump to what you need. What is available today is on one page: [availability](CAPABILITIES.md).

No MeshCore experience is required. Start with [MeshCore in brief](MESHCORE.md) to learn how off-grid radio messaging, Companions and Repeaters work.

## 1. What MECON is

- [What MECON adds](WHY_MESHCONTINUUM.md): what it is like to use, who it is for, and what it does not change.
- [How MECON works](COMPONENTS.md): the Backend, Reader, broker and firmware, and who does what.
- [Trust and privacy](TRUST_AND_PRIVACY.md): what a hosted service can read, and the separate permissions.

## 2. Using and deploying MECON

- [Deployment choices](DEPLOYMENT_MODES.md): hosted, a home site, several sites, or the firmware alone, and the four Backend profiles behind them.
- The mecon.cloud beta:
  - [getting started](GETTING_STARTED.md)
  - [boards and firmware](BETA_BOARDS.md)
  - [support](BETA_SUPPORT.md)
  - [what is stored and who can read it](HOSTED_BETA_DATA.md)

## 3. Limitations and future concepts

- [Limitations](LIMITATIONS.md): what MECON cannot do, or does only under conditions.
- [Availability](CAPABILITIES.md): what exists today, in detail.
- [Roadmap](ROADMAP.md): what is planned, and how capabilities are introduced.
- [The MeshContinuum Reader and app](P5_READER_MVP.md): the new communication-first Reader, the native app, and the MVP sequence.
- [Geographical flood scopes and dynamic Repeater load adaptation](GEOGRAPHICAL_FLOOD_SCOPES_PROPOSAL.md): an exploratory idea for MeshCore routing. Not a MECON plan.

## 4. Public repositories and full application design

The GitHub repositories linked here are mirrors of the code and documentation. Issues, pull requests, CI and releases are on the project's forge, [git.deimos.dk](https://git.deimos.dk/hoejriis); download releases there, since the releases shown on the mirrors may lag behind.

- [MeshContinuum](../README.md): the product story, public documentation, visual identity and presentation site (this repository).
- [mecon-backend](https://github.com/hoejriis/mecon-backend): the new Reader's source, and the complete target for Reader, Backend, roles, deployments, components and privacy. Includes the Reader experience and the full application architecture.
- [mecon-firmware](https://github.com/hoejriis/mecon-firmware): independent device firmware and public contracts.
- [mecon-app](https://github.com/hoejriis/mecon-app): the native Apple app, distributed through a restricted TestFlight.

## 5. Reference and editorial

Who reads what: the README, [what MECON adds](WHY_MESHCONTINUUM.md) and [MeshCore in brief](MESHCORE.md) are for newcomers; [getting started](GETTING_STARTED.md) and the beta pages are the hosted beta's operator guidance; [availability](CAPABILITIES.md) is the factual current state and the only page with versions; the pages below are technical target reference or maintainer editorial notes. The flood-scopes proposal in section 3 is exploratory upstream research and not part of the product design.

- [Architecture](ARCHITECTURE.md)
- [Backend target contract 0.9](BACKEND_TARGET_CONTRACT_0.9.md)
- [Detailed product target](PRODUCT_TARGET.md)
- [Contributing](../CONTRIBUTING.md)
- [Security reporting](../SECURITY.md)
- [Product message: maintainer brief](PRODUCT_MESSAGING.md)
- [Visual identity](BRAND.md)
- [Website product story and copy](WEBSITE_STORY.md)
- [Presentation site](../site/README.md) and its [integration contract](../site/CONTRACT.md)

The device contract belongs to the sister [mecon-firmware](https://github.com/hoejriis/mecon-firmware) project.

## Naming

**MeshContinuum** is the product, and **MECON** its shorthand. **mecon-firmware** is the firmware project, **MeshContinuum.info** the project domain, and **mecon.cloud** the hosted service. Private installation names are configuration, not product or protocol identity.


## Architecture decisions

Before proposing changes to roles, fleets, devices, trust, messaging or federation, consult the [Architecture decisions](https://github.com/hoejriis/mecon-backend/blob/main/docs/ARCHITECTURE_DECISIONS.md). Accepted decisions should not be reopened without a documented change; unresolved matters are listed separately.
