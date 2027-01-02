# Get started with the mecon.cloud beta

This is the practical guide to the [hosted](DEPLOYMENT_MODES.md#hosted-one-companion-on-a-hosted-service) way of using MECON, on the mecon.cloud private beta. For the other ways, see [deployment choices](DEPLOYMENT_MODES.md).

> **Two different Readers.** This guide describes the **hosted beta's own Reader**, with its **Devices** menu, exactly as the beta works today. A separate, new **Device User Reader** is built from the public [mecon-backend](https://github.com/hoejriis/mecon-backend) source and runs at `reader.mecon.cloud`, restricted to existing mecon.cloud users. It is a different application with a different layout, and the Devices menu below is not part of it. Its **target** navigation is Chats, Map, Fleet (shown only to Fleet Owners and administrators) and Settings, with no standalone Nodes or Tools; what the served build shows is in [availability](CAPABILITIES.md). A native iPhone app is distributed through a restricted TestFlight only; there is no public build. See [the Reader and app](P5_READER_MVP.md).

## Before you are invited

[mecon.cloud](https://mecon.cloud) is invitation only, and no opening date is announced.

1. Read [what MECON adds](WHY_MESHCONTINUUM.md) and [trust and privacy](TRUST_AND_PRIVACY.md).
2. Express interest in testing. Open a [GitHub Issue on the MeshContinuum mirror](https://github.com/hoejriis/MeshContinuum/issues) and say which boards you have; access is by invitation.
3. Follow progress through the [availability page](CAPABILITIES.md), and the releases of the [firmware](https://git.deimos.dk/hoejriis/mecon-firmware/releases) and of the [Backend and Reader](https://git.deimos.dk/hoejriis/mecon-backend/releases), on the project's forge.

## When you are invited

The maintainer gives you access and tells you which beta version and boards apply. A good first session ends with one result you can understand: traffic in the Reader, and its reception details showing where it came from.

## Adding your devices

Reading your messages and managing a radio are separate steps. In the Reader, open **Devices**, then the **Add** menu:

| Item | What it does |
|---|---|
| **Add Standalone Companion** | Adds a Companion's private key, so the Reader can decrypt its messages. No USB, and no device management. |
| **Add Standalone Repeater** | Follows an ordinary MeshCore Repeater heard on air, by its name and public key. Monitoring only. |
| **Configure** | Connects to a MECON device on USB, configures it and enrols it. |
| **Set up public-firmware device** | Enrols a device running the public [mecon-firmware](https://github.com/hoejriis/mecon-firmware), over USB. Its **Board** choice is Companion, Repeater or Room server; a Repeater or Room server is set up over its USB console. A Heltec gets its Wi-Fi and broker login. A Wio Tracker L1 or SenseCAP T1000-E Companion has no Wi-Fi: tick **No Wi-Fi: this Reader holds the link**. |
| **Flash** | Installs or upgrades MECON firmware on a supported Heltec board, over USB. |

A board set up with **No Wi-Fi** has no link of its own. It is online while a Reader holds its cable (**Devices**, **Connect USB**), and offline otherwise; the Backend manages it through that Reader. A Repeater or Room server needs Wi-Fi, so on the Wio and the T1000-E only the Companion is set up this way. A public-firmware Repeater or Room server held over USB also takes a firmware update over its console.

The USB items need desktop Chrome or Edge. Which boards the beta offers is on the [beta board list](BETA_BOARDS.md). Channels are added by the installation's owner.

Before you add a private key, read [what mecon.cloud stores and who can read it](HOSTED_BETA_DATA.md). Never put a private key or channel secret in an issue. If something goes wrong, see [beta support](BETA_SUPPORT.md).

## What you will see

Once signed in, the Reader shows the channels the installation reads, and the direct messages of the Companions you enrolled. Each message is kept once, with every reception that heard it. Much of what you see is heard by public observer feeds the installation subscribes to, not only by your own radio. A message's reception details say which observers heard it. If you manage devices, the Devices list shows each one's connection and health.

The screenshots of the [packet view](images/reader-reception-desktop.png), [device list](images/devices-desktop.png) and [phone Reader](images/reader-reception-phone.png) show what this looks like: they were taken on 9 October 2026 on a build whose Reader showed v0.193.0, with made-up data. Your own Reader shows live traffic, and its sidebar shows the version it runs.

An empty Reader before your sources have heard anything is normal. It means no packet has been received yet, not that something failed.

## Browser and radio

Reading through mecon.cloud works in any modern browser, on a phone or a desktop, and the Reader can be installed on a phone's home screen. **In the hosted beta**, setting up, flashing or holding a radio over USB or Bluetooth goes through the Reader in desktop Chrome or Edge, where the board supports it, and an iPhone or iPad browser cannot do it. That is this beta's procedure, not a limit of every MECON setup: the independent USB Connector, a small service that holds a board's cable on a computer you run, is a separate route (see [availability](CAPABILITIES.md)), and passing on what a Companion hears through a connected phone is a future capability of the phone app.

## Useful feedback

Say what you were trying to do, where you got stuck, what you expected, and what happened. Include the Reader's version, and sanitised screenshots where they help.
