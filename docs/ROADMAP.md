# MeshContinuum roadmap

MeshContinuum is designed to make decentralized MeshCore messaging easier to use, connect and maintain without making radio operation depend on a cloud service. This page describes how the product grows. For current releases, tested devices and limitations, see [availability](CAPABILITIES.md).

## A familiar Reader with more reach

The first application experience focuses on everyday messaging, in the familiar layout of MeshCore One. The target navigation is Chats with their channels, a Map, a role-gated Fleet and Settings, with Companion selection and clear send status, and no standalone Nodes or Tools. A compatible Companion can connect locally through Bluetooth where supported, while an authorized Backend can provide online history and messaging. These paths remain distinct, so an Internet connection is never confused with radio delivery. The Reader stays Backend-authoritative: the target is cached local USB/BLE use while a time-bounded offline lease is valid, with no outbound actions after it expires. That is implemented in the restricted deployment and awaiting acceptance; see [the offline boundary](DEPLOYMENT_MODES.md#the-offline-boundary). Bluefy on iPhone and iPad is one design target, not yet verified on a physical device. A native iPhone app, [mecon-app](https://git.deimos.dk/hoejriis/mecon-app), is a separate project for the same messaging. It already signs in to a Backend, shows its conversations and history, sends and works offline within a lease, and is distributed through a restricted TestFlight. Native push (minimal content: a conversation reference and an unread count, never message text) and a coverage map are still to come; coverage upload is built but has not run against a deployed Backend.

Read about the [Reader and app experience](P5_READER_MVP.md) and [application design](https://git.deimos.dk/hoejriis/mecon-backend/src/branch/main/docs/TARGET_ARCHITECTURE.md).

## Better-connected networks

MECON brings together authorized observations from devices and sites, retaining reception evidence and helping users recover messages heard elsewhere. Fleet operators gain telemetry, RF diagnostics, device configuration and management. A public map can show approved, privacy-filtered network activity without exposing private traffic.

## Firmware that remains independent

[mecon-firmware](https://git.deimos.dk/hoejriis/mecon-firmware) extends MeshCore with generic device management, authenticated operations, signed updates, telemetry and transport-independent interfaces. It is usable with independent managers and does not require MECON.

The firmware's [integration guide](https://git.deimos.dk/hoejriis/mecon-firmware/src/branch/main/docs/INTEGRATION.md) and [public contracts](https://git.deimos.dk/hoejriis/mecon-firmware/src/branch/main/docs/contract/README.md) describe the device interface. Connected messaging, reconnect catch-up and RF health build on these generic capabilities. Fleet Management Channels and delegated receive identities extend the experience while preserving MeshCore interoperability.

## Local first, with optional reachability

A small self-hosted installation can operate locally with a Backend, Reader, broker and optional USB Connector, with an optional stateless Proxy for remote reach. The target Backend comes in four composable profiles (Cloud Only, Local Only, Local + Proxy and N × Local + Cloud + Proxy). Trusted Backends can later cooperate across sites as equal peers without requiring a privileged cloud primary. Hosted operation is a choice, not a prerequisite for the mesh.

Explore [deployment choices](DEPLOYMENT_MODES.md), [architecture](ARCHITECTURE.md), [trust and privacy](TRUST_AND_PRIVACY.md) and [availability](CAPABILITIES.md).

## Availability and release evidence

The roadmap is a description of intended capabilities, not a release announcement. Hardware support, software maturity and the invitation-only hosted beta are documented separately in [availability](CAPABILITIES.md) and the firmware's [hardware verification record](https://git.deimos.dk/hoejriis/mecon-firmware/src/branch/main/docs/HARDWARE_VERIFIED.md).
