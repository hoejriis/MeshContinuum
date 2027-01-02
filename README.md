<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/lockup-dark.svg">
  <img src="brand/lockup-light.svg" alt="MeshContinuum (MECON)" width="360">
</picture>

# MeshContinuum

## Text over radio. See your mesh online.

MeshCore is a decentralized radio network for exchanging messages without mobile coverage or the Internet. A Companion is the radio you use to send and receive those messages; Repeaters help them travel farther. Your Companion works when the Internet does not. But one radio only knows what it hears, while it is awake and in range. What if your home Companion, the radio in your car, a Repeater on a hill and a community observation feed could each contribute to the bigger picture—**without changing how MeshCore works**?

**MeshContinuum (MECON)** connects the people, radios, observations and sites around a MeshCore network. It aims to make everyday messaging feel familiar, make missed traffic recoverable when it was heard elsewhere, and give fleet owners and administrators a clearer view of the infrastructure they look after. It is built for **individuals and small communities alike**, and is designed to be self-hosted.

MECON is an independent, non-commercial project. It is not an official MeshCore app, firmware or service. Radios continue to operate normally if MECON, its Backend or the Internet is unavailable.

> **Today:** [mecon.cloud](https://mecon.cloud) is an invitation-only private beta. The public [mecon-firmware](https://github.com/hoejriis/mecon-firmware) project publishes source and signed releases. The public [mecon-backend](https://github.com/hoejriis/mecon-backend) repository holds the new web Reader's source and releases, the public contracts and some components; a Reader build runs restricted to existing mecon.cloud users, separate from the hosted beta's own Reader. The public [mecon-app](https://github.com/hoejriis/mecon-app) repository is a native iPhone app, distributed through a restricted TestFlight and not on the App Store. A complete, self-hostable public Backend is not released, and there is no cutover. See [availability](docs/CAPABILITIES.md), which is the only page that carries versions and status.

## Start with something familiar: a better-connected Reader

MECON's everyday experience is a **Reader** for **Device Users**: your chats and channels, a map, and settings. It follows the layout and workflows of [MeshCore One](https://github.com/MeshCore-One/MeshCoreOne), a familiar MeshCore client, as closely as practicable, so changing between apps should not require learning a new messaging model. Its code and visual identity are MECON's own; no MeshCore One source or artwork is copied. The target navigation is **Chats (with channels), Map, Fleet and Settings**. Fleet appears only for Fleet Owners and administrators, so an ordinary Device User sees three tabs; there is no separate Nodes or Tools tab in the target.

There are two ways to carry the Reader, and they are different projects:

- **The web Reader**, in [mecon-backend](https://github.com/hoejriis/mecon-backend), runs in a browser on a phone, tablet or computer. Where a browser supports it, it can attach a supported Companion directly over USB or Bluetooth. Direct Bluetooth in Bluefy on iPhone and iPad is a design target that has not been verified on a physical device. Fleet management is part of the web Reader, shown only to the roles that need it.
- **The native app**, in [mecon-app](https://github.com/hoejriis/mecon-app), is an iPhone app built on MeshCore One. It keeps ordinary MeshCore messaging through a nearby Companion and adds sign-in to a Backend with its conversations and history, sending, and an encrypted offline mode; reception capture through a connected phone is opt-in and stays on the phone, and opt-in coverage contribution with its upload is implemented but has not uploaded anything, because no deployed Backend offers coverage yet. It is distributed through a **restricted TestFlight**, not the App Store, and is tested against a synthetic Backend, not yet a deployed one. Fleet and Deployment administration stay in the web Reader.

Where authorized, either can also use a MECON Backend for online history and messaging. Bluetooth and Backend are independent paths; connection and RF delivery are never treated as the same thing. The Reader is a cached Reader, not a standalone one: the Backend stays the authority and first authorization is online. As a design target, cached local USB/BLE operation continues while a time-bounded offline lease is valid, and sending stops once it expires. The web Reader's source is public and a build runs in a deployment restricted to existing mecon.cloud users, but it is **not a public release or an available download**.

[Explore the Reader](docs/P5_READER_MVP.md) · [Read the complete public product target](https://github.com/hoejriis/mecon-backend/blob/main/docs/TARGET_ARCHITECTURE.md)

## The bigger picture

### 1. One message, many opportunities to hear it

A message might be missed by the Companion in your pocket but heard by a gateway at home or another authorized observation source. MECON's Backend aims to retain reception evidence and show authorized history without pretending to have heard packets it did not receive. **Receiving a packet is not permission to decrypt it.**

### 2. See the network as it really behaves

A fleet owner can eventually inspect the health of their devices, reception evidence and the paths that carried traffic. Community observation sharing is opt-in and reciprocal, with anonymous participation available; administrator-added public sources remain separately available. Maps and diagnostics should explain what was actually observed, not invent coverage or locations.

### 3. Manage a fleet without taking over its users

Fleet Owners enroll, assign, configure and maintain their devices. Each device is assigned to one user, and a user may have up to five assigned devices. Fleet ownership **does not grant access to another user's private messages**. The future Reader gives Fleet Owners operational tools while Device Users keep a simple messaging experience.

### 4. Run it at home, across sites or as a community

The target Backend comes in four composable profiles: Cloud Only, Local Only, Local + Proxy and N × Local + Cloud + Proxy. A small installation can run Backend, Reader, an MQTT broker and an optional USB Connector on one machine, with an optional stateless cloud Proxy for remote access. Later, trusted Backends in the same Deployment can cooperate across sites as equal peers. A hosted service is an offering and a choice, not a protocol dependency, and a device keeps working with the firmware alone. None of the profiles is packaged yet. Administration manages infrastructure and accounts, **not a privileged private-message inbox**.

### 5. Keep MeshCore itself independent

The optional MECON firmware adds generic device management, telemetry, updates and connected operations. It is designed to be useful to other management systems as well. MECON does not replace native MeshCore radio messaging or require a special cloud to keep the mesh alive.

## Four public projects, one product story

| Repository | Purpose | What you will find |
|---|---|---|
| **[MeshContinuum](https://github.com/hoejriis/MeshContinuum)** · this repository | The public-facing story | Product benefits, visual identity, conceptual architecture, roadmap, limitations, hosted-beta information and the presentation site |
| **[mecon-backend](https://github.com/hoejriis/mecon-backend)** | The application server side and web Reader | The new web Reader's source, public contracts and components, and the full target Backend/Reader architecture, user/Fleet Owner/Admin experiences, deployment and security design |
| **[mecon-firmware](https://github.com/hoejriis/mecon-firmware)** | The radios | Independent public firmware, supported hardware, device-facing interfaces, conformance and releases |
| **[mecon-app](https://github.com/hoejriis/mecon-app)** | The native app | A native Apple client based on MeshCore One, under its own licence. Restricted TestFlight, no App Store release |

## Where the project lives

Read the documentation and source of each repository on GitHub, linked above: each is a mirror that follows every change within minutes. Development happens on the project's forge, [git.deimos.dk](https://git.deimos.dk/hoejriis): Issues, pull requests, CI and releases with their downloads. Download releases from the forge ([firmware](https://git.deimos.dk/hoejriis/mecon-firmware/releases), [Backend and Reader](https://git.deimos.dk/hoejriis/mecon-backend/releases)): the releases shown on the GitHub mirrors may lag behind. Without a forge account, use [GitHub Issues on the MeshContinuum mirror](https://github.com/hoejriis/MeshContinuum/issues) for problems, questions and beta interest, and [private vulnerability reporting](SECURITY.md) for security.

**Components and what runs today.** The Backend is eight components in mecon-backend (the core, the Reader API facade, the web Reader, the USB Connector, capture, processing, coverage and the deployment files), joined by versioned public contracts. In production, the hosted service's Reader goes through the Reader API facade, and capture, processing and the public-map feed run as their own block. The hosted Backend MECON started with still serves every user, and a public core runs only as a rehearsal for test devices. **Go-live**, the current programme, is the day the public core serves the hosted service's Device Users behind the facade, followed by the cutover that retires the hosted Backend. The contracts reach 1.0 on that day. [The components and contracts](docs/COMPONENTS.md#the-backends-components-and-contracts) has the detail. Device-facing firmware contracts belong to mecon-firmware; application roles, history, sharing and federation belong to mecon-backend; the native app's architecture belongs to mecon-app; the public explanation and visual brand live here.

## Trust matters

MECON separates the right to **observe traffic**, **read a message** and **manage a device**. Device Users receive public-channel messages and messages for identities/channels they are authorized to read; they do not browse raw fleet observations. Fleet Owners and Instance Admins cannot use their role to read another assigned user's private messages. A Backend that holds delegated keys can decrypt authorized traffic, so a hosted operator is not cryptographically blind to its own server: [read the trust model](docs/TRUST_AND_PRIVACY.md).

## Explore

- [What MECON adds](docs/WHY_MESHCONTINUUM.md), [how the pieces work](docs/COMPONENTS.md) and [deployment choices](docs/DEPLOYMENT_MODES.md)
- [Reader and app experience](docs/P5_READER_MVP.md), [availability](docs/CAPABILITIES.md) and [roadmap](docs/ROADMAP.md)
- [Complete public Backend/Reader target](https://github.com/hoejriis/mecon-backend/blob/main/docs/TARGET_ARCHITECTURE.md), [firmware documentation](https://github.com/hoejriis/mecon-firmware) and [the native app](https://github.com/hoejriis/mecon-app)
- [Documentation index](docs/README.md) and [contributing](CONTRIBUTING.md)

Never publish private messages, keys, credentials or personal locations.

MeshContinuum is licensed under [Apache-2.0](LICENSE). MECON is an independent project built around [MeshCore](https://github.com/meshcore-dev/MeshCore), not an official MeshCore service.
