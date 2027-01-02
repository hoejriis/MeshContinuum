# The MeshContinuum Reader and app — messaging across radio and network

The Reader is designed to bring familiar MeshCore conversations together with authorized history and network connectivity. It comes in two forms: the **web Reader** and, separately, a **native iPhone app**. The web Reader's source is public in [mecon-backend](https://github.com/hoejriis/mecon-backend), and a build runs in a deployment restricted to the existing mecon.cloud users; it is not a public release. The native app's source is public in [mecon-app](https://github.com/hoejriis/mecon-app); it is distributed through a restricted TestFlight and is not on the App Store. For what can be used today, including versions, see [availability](CAPABILITIES.md).

## What is changing

The Reader is a communication-first application for everyday MeshCore users. It is a web app that can use Web Bluetooth to communicate with an authorized Companion where the browser supports it; Bluefy on iPhone and iPad is one design target. Physical Bluefy support is not yet verified; Bluetooth is tested in simulation only. The restricted deployment is Backend-connected, for existing mecon.cloud users. It is a different application from the hosted beta's own Reader. An authorized MECON Backend provides account/session authority, online messaging, history, MQTT and USB-agent services. The Reader and Backend communicate through a versioned application interface.

The Reader should feel familiar to anyone using the stock MeshCore app: chats, channels, contacts, Companion connection, composing and honest delivery status. **Familiar layout and workflows, original MECON code and branding.** The Reader follows [MeshCore One](https://github.com/MeshCore-One/MeshCoreOne) as closely as practicable in layout, navigation and workflows. Do not copy its source, screenshots, graphics or logo.

Use the established [MECON visual identity](BRAND.md), including the original mark, navy `#0D1736`, violet `#8B7CFF`, turquoise `#25D6C9` and light surface `#F5F7FB`, with documented contrast constraints.

## Messaging experience

- Target: Web Bluetooth connection to a supported Companion, with Bluefy on iPhone and iPad as one route, pending real hardware acceptance.
- Communication-first Reader. The **target navigation** is **Chats** (channels within Chats), **Map**, **Fleet** and **Settings**, with the active Companion and the connectivity of the Backend and the carried device visible in the top bar. **Fleet** is role-gated: only Fleet Owners and Instance Admins see it, so an ordinary Device User sees three tabs. There is no standalone Nodes or Tools tab. The layout is compact, and a list and its detail scroll independently. Settings is role-aware: an ordinary user sees user, app and device settings only. This is the design; what a served build shows is on [availability](CAPABILITIES.md).
- Optional Backend account login for authorized history and online messaging.
- Clearly distinguish Bluetooth connected, Backend connected, RF transmission and message acknowledgement.
- Explicit send path; no automatic duplicate BLE + Backend transmissions.
- Responsive mobile/tablet/desktop layout, preserving user familiarity.
- Enforce the established role model: **Device Users see messages to public/authorized channels and their assigned identities, not raw observation streams**. Fleet Owners and Instance Admins cannot read private messages assigned to other users.

A Fleet Owner may assign one user per device, including themselves; one user may have up to five devices.

**Delegated receive identities are a target, not shipped.** A primary Companion receiving for up to four of the user's other identities depends on work in both the Backend and [mecon-firmware](https://github.com/hoejriis/mecon-firmware), and on proof that stock-app conversation history and acknowledgements work on real phones and boards. It is not part of the first Reader experience, and nothing in the public firmware pre-releases or the hosted beta provides it today.

## The native app

[mecon-app](https://github.com/hoejriis/mecon-app) is a native Apple client, based on MeshCore One, for people who want a phone app rather than a browser. It is distributed through a **restricted TestFlight** only: there is no App Store release and no public build.

**Implemented** (tested in CI against mocks and a synthetic Backend, and in TestFlight testing):

- ordinary MeshCore direct and channel messaging through a nearby Companion over Bluetooth, which does not need a MECON account or Backend;
- sign-in to a Backend the same way as the web Reader (an e-mailed link and a confirmation code), with the session kept in the Keychain;
- the account's Backend conversations and history, read-only and kept current from the event stream, listed beside, never merged with, the radio's own;
- sending as an authorized identity, through the Backend or through a connected Companion that holds the identity, with an honest state for every send (an unconfirmed send is never resent by itself);
- contact and channel changes through the Backend, where it offers them;
- an encrypted on-device store and an offline mode bounded by a time-limited lease, unlocked with Face ID, Touch ID or the passcode;
- opt-in local capture of what the Companion receives, and opt-in coverage contribution (Off, Passive or Active, each with its own consent) with a durable upload outbox; nothing has been uploaded, because no deployed Backend offers coverage yet;
- endpoint discovery and failover between the endpoints of a joined Deployment.

**Built, not yet working end to end:** registration for push notifications; no push has been received on a device. **Not built:** a coverage map. Fleet and Deployment administration stay in the web Reader and are not in the app.

**Verification.** Nothing is yet verified on real Companion hardware or against a deployed Backend, and native sign-in to a real Backend has not been accepted. A message is sent through infrastructure the Backend is authorized to use, so not every message reaches the history, only what a source heard and the user may read. Mobile observation relays observations, never message content.

Native push is decided, and its two ends are built but have not yet met: the app registers for push, and the public core has a push sender that is off by default; no push has been received on a device. A Backend will push to the app through the platform's push service, and the notification will carry minimal content, a conversation reference and an unread count, never message text, sender, identity or keys; the app then reads the message from the Backend. The app's own architecture and roadmap are in its repository.

## What the first Reader is not

- Not a replacement for the stock MeshCore app, and not a new firmware protocol.
- Not a standalone Reader. The Backend stays the authority and first authorization is online. The design target is cached local USB/BLE operation while a time-bounded offline lease is valid (at most 7 days, renewed whenever online), with no outbound actions once it expires and WebAuthn PRF local unlock where supported. The cache and leases are implemented and served in the restricted deployment, but not yet accepted: checked with a virtual authenticator only, not with a real phone passkey or physical Bluefy. See [the offline boundary](DEPLOYMENT_MODES.md#the-offline-boundary).
- Not yet a complete Fleet Owner or Admin tool. Fleet management is part of the web Reader's target, shown only to the roles that need it, and its workspace needs a Backend that serves the Device Management API; see [availability](CAPABILITIES.md). It is not in the native app.
- No access to private messages of identities assigned to other users, for anyone, including Fleet Owners and Admins.
- No raw observation streams for Device Users, and no online MQTT credentials in the Reader.
- No public Backend rewrite or migration, and no change to the hosted service at mecon.cloud.

## Extended capabilities

Fleet Owner and Admin management interfaces; richer diagnostics/observations; delegated identity completion; acceptance of the offline cache, safe updates and USB access already implemented in the restricted deployment; a complete public Backend and any migration. These capabilities are part of the target architecture; see [availability](CAPABILITIES.md) for current status.

## Detailed software documentation

The authoritative working MVP specification is in the public [mecon-backend repository](https://github.com/hoejriis/mecon-backend):

- [Product vision](https://github.com/hoejriis/mecon-backend/blob/main/docs/PRODUCT_VISION.md)
- [Reader UX](https://github.com/hoejriis/mecon-backend/blob/main/docs/READER_UX.md)
- [Access model](https://github.com/hoejriis/mecon-backend/blob/main/docs/ACCESS_MODEL.md)
- [MVP architecture](https://github.com/hoejriis/mecon-backend/blob/main/docs/MVP1_ARCHITECTURE.md)
- [Reader availability and acceptance](https://github.com/hoejriis/mecon-backend/blob/main/docs/DEPLOYMENTS.md#restricted-reader-deployment-and-availability)
- [Implementation design](https://github.com/hoejriis/mecon-backend/blob/main/docs/MVP1_IMPLEMENTATION_DESIGN.md)
- [Accepted architecture decisions](https://github.com/hoejriis/mecon-backend/blob/main/docs/ARCHITECTURE_DECISIONS.md)
- [Implementation work and its acceptance evidence](https://git.deimos.dk/hoejriis/mecon-backend/issues), tracked in the public repository

Current product availability is documented in [Availability](CAPABILITIES.md).
