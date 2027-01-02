# How MECON works

MECON has three parts that you run, or that a hosted service runs for you (an optional USB Connector is a fourth), plus optional firmware for your radios and a native iPhone app in restricted TestFlight testing.

```mermaid
flowchart TB
  subgraph RF["MeshCore mesh: works on its own"]
    direction LR
    C["Your Companion"] <-. RF .-> R["Repeaters"] <-. RF .-> G["Gateway Companion"]
  end
  G -- "what it hears, its health" --> B["MQTT broker"]
  O["Community observers"] --> BE
  B <--> BE["Backend"]
  BE <--> RD["Reader, in a browser or on a phone"]
  RD -. "USB or Bluetooth, where the browser allows" .-> C
```

| Part | What it does |
|---|---|
| **Backend** | Takes in what every source heard, recognises one message heard many times, decrypts the traffic you are authorised to read, keeps history, and runs device jobs such as configuration and updates. |
| **Reader** | The web app you use, in a browser or installed on a phone: messages, channels, reception details, devices and their settings. From a desktop browser it can also attach a radio directly over USB or Bluetooth, and pass it through to the Backend. Its target navigation is Chats, Map, Fleet (for Fleet Owners and administrators only) and Settings. |
| **USB Connector** (optional) | A small service on a computer you run that relays a USB-attached board to the Backend. What exists today is on [availability](CAPABILITIES.md). |
| **Native app** | An iPhone app, distributed through a restricted TestFlight and not on the App Store. It keeps ordinary MeshCore messaging through a nearby Companion, signs in to a Backend for its conversations and history, sends, and works offline within a time-limited lease. Reception capture is opt-in and stays on the phone; opt-in coverage contribution and its upload are implemented, with nothing uploaded yet because no deployed Backend offers coverage. It is a separate project, [mecon-app](https://github.com/hoejriis/mecon-app). Fleet and Deployment administration stay in the web Reader. |
| **MQTT broker** | The transport between devices, observers and Backends. It carries messages. It is not where anything is kept. |
| **[mecon-firmware](https://github.com/hoejriis/mecon-firmware)** (optional) | MeshCore firmware with secure management, telemetry and signed updates added. It is a separate open-source project, and any manager that implements its contracts can use it, not only MECON. |

## The Backend's components and contracts

The Backend is built in [mecon-backend](https://github.com/hoejriis/mecon-backend) as eight components, each in its own directory:

| Component | What it is |
|---|---|
| **Core** (`core/`) | The public Backend itself: accounts and sign-in, devices and access, enrolment, jobs, key custody, the Deployment authority and storage. |
| **Reader API facade** (`reader-backend/`) | Serves the Reader API to the Reader and hands the work to a Backend behind it. It also carries the anonymous public-map feed as its own process. |
| **Reader** (`reader/`) | The web Reader. |
| **Connector** (`connector/`) | The optional USB Connector: transport only, between a radio on a USB port and a Backend. |
| **Capture** (`capture/`) | Receives every message from the MQTT brokers it is given and stores it unchanged. |
| **Processing** (`processing/`) | Turns the captures into deduplicated packets, their receptions and hourly aggregates. |
| **Coverage** (`coverage/`) | Takes coverage observations in and stores them. |
| **Deploy** (`deploy/`) | The deployment files: the edge configuration and the compose files of each deployed block and rehearsal. |

The components talk through versioned public contracts, one per interface, under [`contracts/<name>/v1`](https://github.com/hoejriis/mecon-backend/tree/main/contracts) with the [contract inventory](https://github.com/hoejriis/mecon-backend/blob/main/docs/CONTRACT_INVENTORY.md) listing them. Every contract is a pre-1.0 draft, and its draft number is kept only in the contract document itself. mecon-firmware and mecon-app are separate projects: the Backend manages radios through the firmware's own device contract, and the app uses the Reader API.

**In production today**, the hosted service's Reader reaches its Backend through the Reader API facade, and capture, processing and the public-map feed run as their own block. The hosted Backend that MECON started with still serves every user. A public core runs as a rehearsal for test devices only, with no public route. What each component runs, and since when, is on [availability](CAPABILITIES.md).

**Go-live** is the current programme: the public core takes over serving the hosted service's Device Users behind the facade, starting with messaging, and the cutover then retires the hosted Backend. The contracts reach 1.0 by freezing on that day. Until then the three contracts the deployed Reader uses (the Reader API, session lookup and the Reader core) change in weekly batched drafts. No date is announced; see the [roadmap](ROADMAP.md).

## Backend

The Backend owns the application's records: packets, each observation of them, decrypted messages, device state, delivery jobs, and synchronisation with other Backends. Observer feeds and compatible devices come in through ingestion adapters that check what they receive.

It manages devices through the public device contract in mecon-firmware. MeshContinuum keeps no competing private protocol of its own.

## Reader

In the Reader you:

- read your inbox, channels and history;
- see each message's reception: which observers heard it, along which path, how strongly;
- add devices, flash and configure supported boards, and update their firmware;
- set a gateway's Wi-Fi and broker profiles;
- check health and connectivity, and get alerts.

The Reader always works through its Backend. In the hosted beta, attaching a radio over USB or Bluetooth needs desktop Chrome or Edge, where the board supports it; the USB Connector is the independent route. What the Reader offers for a device comes from what that device reports it can do, not from its role or firmware version alone.

## MQTT broker

MQTT is transport, not the record. A device keeps one broker session at a time and fails over between its broker profiles in priority order. The public firmware holds up to six profiles (see its [MQTT page](https://github.com/hoejriis/mecon-firmware/blob/main/docs/MQTT.md)). Each profile has its own credentials, so being allowed to publish observations does not mean being allowed to send messages or manage devices.

An installation can run its own broker or use any compatible MQTT service. mecon.cloud is one hosted deployment, not part of the protocol.

## mecon-firmware

The public firmware keeps native MeshCore working and adds structured management, telemetry and signed updates. On the Heltec boards it also adds Wi-Fi and MQTT. It is verified on real hardware on four boards: Heltec V3, Heltec V4, Seeed Wio Tracker L1 and SenseCAP T1000-E. Other boards get software verification only. What each board and role can do is in the firmware's [supported hardware](https://github.com/hoejriis/mecon-firmware/blob/main/docs/SUPPORTED_HARDWARE.md). Repeaters and Room servers have no Bluetooth, by design: they are managed over USB locally.

The firmware's contracts live in its own repository, so other projects can build compatible managers without MeshContinuum.

## Who does what

| Layer | Examples | Where it lives |
|---|---|---|
| Generic capability | Native send with correlated outcomes, collecting received messages, contact and channel administration, supplying a missed message to the local app, bounded standing instructions, compact telemetry | The firmware, for any conforming manager |
| Backend orchestration | Which gateway sends a message, which history to catch up on, Deployment journeys, RF health policy, carrying favourite channels between devices, provisioning the Fleet Management Channel and delegated receive identities | The Backend |

The firmware's planned fleet features, the Fleet Management Channel's `ping` and delegated receive identities, are on the [roadmap](ROADMAP.md#firmware-that-remains-independent). Autonomous outage forwarding is retired.

## Other sources and managers

MeshContinuum can read third-party packet sources where an adapter exists. Reading a source never grants authority to manage it. The other way round, a third-party Backend can manage mecon-firmware devices if it implements the public contract and is given that authority explicitly.

For the full design, see the [architecture](ARCHITECTURE.md).
