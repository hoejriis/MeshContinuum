# MeshContinuum website — product story and content specification

This is the editorial source for the public mecon.cloud presentation page and other MeshContinuum landing pages. It describes the **target product**, not a release announcement. See [availability](CAPABILITIES.md) for current status and verified hardware. The presentation site must remain static and instance-neutral, under the existing [site integration contract](../site/CONTRACT.md).

## Audience and voice

Assume visitors have **never heard of MeshCore**. Be welcoming, plain-spoken and specific; avoid internal development terminology. MeshContinuum is an independent **non-profit, open-source-oriented** project seeking broad adoption and community participation, not a commercial hosted-service pitch. It is not affiliated with the MeshCore project. Never imply that MECON is needed for basic MeshCore messaging or that the Internet is required for the mesh to function.

## Proposed page structure and copy

### Header

The wordmark, four links (**Public map**, **New to MeshCore?** to the primer, **How it works** to the architecture, **Availability**) and a clearly visible **Sign in** that continues to the deployment's existing sign-in route; do not implement authentication in the site.

### Hero

**Text over radio. See your mesh online.**

MeshCore radios can pass text messages without mobile service or internet. MeshContinuum adds an optional web app for reading messages, seeing what the network heard and managing supported radios.

A third sentence says the phone app is in restricted TestFlight testing. Primary action: **Try it or follow along** (to the entry section at the end). Secondary: **New to MeshCore?** (the in-page primer). The map keeps its link in the header. Below them, the one availability notice: **Hosted beta by invitation.** with a **See what's available** link; it says the web app is a private beta, the open firmware has public releases for four boards and the phone app is in restricted TestFlight testing.

On a tablet or desktop the map sits beside the hero. On a phone the headline, the opening copy and both actions come first, then the map.

### Public activity map

The map has a legend, **How to read the map**, directly with it: beside it on wide screens, immediately below it on narrower ones. Each entry has a glyph and words, so nothing depends on colour alone:

- **Public radio** (dot): a radio that publishes its position and has been heard. For most radios there is no time limit today, so a dot can stay for days or weeks after it was last heard; its page says when.
- **Recent activity** (pulse): a radio was heard, or a repeater passed a transmission on.
- **Heard by / passed to** (line): a line to a radio that heard it, or to the next identified repeater, depending on the event. A line shows a reported link.

Then: the map shows reports from participating sources, never message content; an empty area can still have radio activity; activity appears some seconds after it happens. A radio can be selected: its dot opens that radio's own page in a panel beside or under the map, at the shareable address `/#/nodes/<public node id>` (a page fragment, never sent to a server). The panel shows only what the map already has: the name, the type, the position as the radio publishes it, when it was last heard, its key and the pulses seen since the page opened. A key not on the map reads "Not on the public map now". Beside the map (under it on phones), **Find a radio by name** opens a radio's page from the keyboard, and on touch screens each dot has a larger invisible target around it. The legend names the status badge's states (Live, Connecting or Reconnecting, Offline) and credits the activity sources and the map data.

### Web app, phone app and radio firmware

Three cards say in plain words how the pieces differ, with a pointer to the primer for newcomers. **The web Reader**: read channels and direct messages in a browser, optional authorized history; today the hosted beta by invitation, with a newer Reader built in the open that existing users can try at reader.mecon.cloud (restricted). **The phone app, in TestFlight testing**: built in the open, distributed through a restricted TestFlight and not on the App Store; the aim is ordinary MeshCore messaging through a nearby Companion, optional online conversations through a Backend even when no Companion is carried (sent through infrastructure the Backend is authorized to use, not only a connected Companion), observations passed on by a connected phone (never message content) and optional coverage. It never claims every message reaches the history. **The radio firmware**: optional, open, adds secure management and signed updates, and ordinary apps keep working; its card links to the downloads on the forge and to the source. No version number appears on the page; versions live on [availability](CAPABILITIES.md).

### The phone app today

Three screenshots of a development build of the iPhone app, in dark mode to match the page: Chats, a conversation, and online conversations from a demo Backend. A short lede says they use demo data and that the app is not on the App Store. Each has alt text and a one-line caption; the Backend caption says it was tested against a synthetic Backend, not a deployed one. A line below credits the app as GPL-3.0, based on MeshCore One, and links its source. Rules are in the [maintainer brief](PRODUCT_MESSAGING.md#screenshots).

### How radio messaging works

MeshCore is a radio messaging system. A **Companion** is the radio you carry, connected to your phone or computer. A **Repeater** is a radio in a high spot that passes messages on so they reach further than one radio can. Radios communicate without mobile service or the internet. A message may still be missed if a radio is out of range, switched off or disconnected. Link to the upstream MeshCore project and [MeshCore primer](MESHCORE.md).

### What MECON adds

1. **Keep conversations familiar.** A Reader for contacts, direct messages and channels, with direct Companion connections and optional authorized online history. Explain when a message is queued, transmitted or acknowledged—never invent a read receipt.
2. **Make more of what the network hears.** Combine authorized reception evidence from multiple locations. Recover relevant history when it was heard elsewhere, without claiming perfect coverage or delivery.
3. **See how the network performs.** Understand device health, reception and radio conditions, with privacy-aware observation and an optional public activity map.
4. **Manage radios responsibly.** Fleet owners configure and maintain devices, but ownership never grants access to other users' private conversations.
5. **Run it your way.** Self-host on a small machine, extend across sites, or choose a hosted service. MeshCore radios continue to work independently.

### What the applications are designed to look like

Original mock-ups of the target interface, each labelled **Target interface — illustrative demo data, not a release**, on the page and inside the image. Three lead: the web Reader's Chats on a tablet or desktop, its Fleet screen for a Fleet Owner, and the phone app's Chats. A responsive gallery of thumbnails follows, folded under **More target views**: role-scoped Settings and the phone app's observer and coverage settings. Each has alt text and a caption, and opens full size. They are light SVG files in `site/src/target/`, drawn for this project in its brand colours with synthetic content; they are never screenshots and never evidence of availability. The [maintainer brief](PRODUCT_MESSAGING.md#screenshots) has the rules and the inventory.

### How it fits together

Use a simple accessible diagram with **Radio network → Companions and Repeaters → optional MECON Backend → Reader and fleet tools (web, and the phone app in restricted TestFlight)**, plus a **direct Reader ↔ Companion Bluetooth** path. The optional broker and USB Connector belong in an expandable technical explanation, not the hero, together with the device's one-active-broker failover, the optional stateless Proxy and peer Backends, each marked as a design target where it is not shipped. Describe a Backend as a service that gathers authorized observations, stores permitted history and coordinates management; introduce the term only after explaining the benefit.

### About the project

Under its own heading, a short note that MECON is an independent, non-profit project, built to share what works openly, and not affiliated with the MeshCore project. The trust and privacy detail lives in [trust and privacy](TRUST_AND_PRIVACY.md), linked from the footer.

### Try it, follow along, or build on it

One sentence first: code and documentation are mirrored on GitHub, where anyone can report a problem or express interest; development and downloads are on the project's forge.

- **New to radio messaging?** Read [MeshCore in brief](MESHCORE.md).
- **Want to understand MECON?** Read [what MECON adds](WHY_MESHCONTINUUM.md) and [architecture](ARCHITECTURE.md).
- **Want to build or integrate?** Visit [mecon-firmware](https://github.com/hoejriis/mecon-firmware), [mecon-backend](https://github.com/hoejriis/mecon-backend) or [mecon-app](https://github.com/hoejriis/mecon-app).
- **Want to try it?** Four lines: invited already, sign in; have a supported radio, download the open firmware from the forge; want beta access, express interest through the beta-interest Issue template on GitHub (no date or place is promised); the iPhone app is in restricted TestFlight, with no public join link. Then [availability](CAPABILITIES.md) and [getting started](GETTING_STARTED.md).

The footer links availability, limitations, roadmap, trust and privacy, map privacy, the source and docs, the three code repositories, the firmware and Reader releases on the forge, security reporting and Issues.

### Availability notice

Keep **one short, visibly linked notice**, in the hero: the hosted service is an invitation-only beta; the public firmware has full releases, and the public Reader is published as releases that are not yet a supported release. Never present target diagrams, target mock-ups, sample Reader screenshots or public map fixtures as proven live capability. Link to [availability](CAPABILITIES.md) for exact release and hardware evidence.

## Public map presentation

The map may show only the approved **anonymous public projection** from the versioned public-map contract, which the live feed serves. Synthetic fixtures are for local work only and are never released; a build without `--map` has no map, and an unreachable feed shows as offline. Never render raw packets, private node IDs, precise private coordinates, source credentials, or unapproved observation feeds. Provide a useful empty/error state.

## Presentation and accessibility

Follow [brand](BRAND.md), preserve the existing site artifact routing, security headers, sign-in behavior and rollback contract. Use semantic headings, readable mobile/iPad/desktop layout, descriptive alt text, contrast, keyboard navigation and reduced-motion behavior. Images must not imply real traffic or shipped capabilities unless verified.

## Content ownership

This page is the website copy specification. [Product target](PRODUCT_TARGET.md), [architecture](ARCHITECTURE.md), [trust](TRUST_AND_PRIVACY.md) and [availability](CAPABILITIES.md) are its factual sources. Detailed firmware and application specifications remain in their own public repositories. Do not expose issue IDs, priority labels, private repository names, internal development practices, deployment secrets or personal information on the website.
