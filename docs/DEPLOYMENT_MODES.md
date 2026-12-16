# Deployment choices

You can use MECON in four ways, from someone else's server to infrastructure of your own. Each section says what runs where, what you need, what you are responsible for, and what it looks like when it works. These describe the design. The hosted beta is the one you can join today, by invitation. What can be installed today is on [availability](CAPABILITIES.md). This page does not give install commands, because no public packages exist yet.

| | You run | Someone else runs | Good for |
|---|---|---|---|
| [Hosted](#hosted-one-companion-on-a-hosted-service) | Your radios | Backend, Reader and broker | Trying MECON, or one person with a few radios |
| [Home site](#a-home-site) | Backend, Reader, broker and radios, on one small computer | Nothing | Keeping everything on your own network |
| [Several sites](#several-sites) | Backends at each site, plus brokers on the Internet | Optionally, the brokers | Clubs, families or operators with radios in more than one place |
| [Firmware alone](#the-firmware-alone-with-another-manager) | mecon-firmware on your radios, and your own manager | Nothing | Building your own tools on the open device contracts |

In every case, your radios keep working as ordinary MeshCore radios if MECON goes away.

## Journeys and Backend profiles

The four ways above are **journeys**: what you choose to do. The Backend itself is designed in four composable **profiles**, which are what a Deployment looks like once you have chosen. They do not compete: each journey uses one of them, or none.

| Your journey | Backend profile it uses |
|---|---|
| Hosted | **Cloud Only**: one complete Backend, Reader and broker on a cloud host. A hosted service such as mecon.cloud is an offering built on it, not a fifth architecture |
| A home site | **Local Only**, or **Local + Proxy** (the recommended general case) when you also want remote access |
| Several sites | **N × Local + Cloud + Proxy**: local Backends at each site, one cloud Backend and a Proxy, all peers |
| The firmware alone | None. The firmware is an independent path and needs no Backend |

The profiles are a design **target**. None is packaged or installable yet: there is no installer, no supported hosting provider and no cutover from the hosted beta. [Availability](CAPABILITIES.md) says what exists, and the [profile design](https://git.deimos.dk/hoejriis/mecon-backend/src/branch/main/docs/DEPLOYMENTS.md) is in mecon-backend.

In every profile, as designed:

- **Cloud and Local run the same Backend software.** No copy is a privileged primary.
- **Coverage is a standard part of every full Backend.** It is not an add-on for some profiles.
- **The public map feed** is `/api/public/v1`, which the map polls.
- **Whether the lowest-priced hosting tiers can run a Cloud Backend or a Proxy has not been measured yet.** That includes long-lived connections, idle shutdown, MQTT and request limits. It will be recorded as measured, not assumed.

## Hosted: one Companion on a hosted service

**What runs where.** The Backend, Reader and broker run on the hosted service, for example [mecon.cloud](https://mecon.cloud). You bring your Companion, and optionally a gateway radio on your home Wi-Fi.

**What you need.** An account on the service. A Companion you want to read messages for. A desktop Chrome or Edge browser if you want to set up a radio over USB.

**What you do.** Sign in. Enrol your Companion's identity, so the service can decrypt the messages meant for it. If you have a gateway, set it up over USB, and it reports what it hears to the service. A board with no Wi-Fi can be enrolled too; the service reaches it while a Reader holds its cable.

**What you are responsible for.** Deciding which keys to give the service. A hosted service can read whatever it can decrypt: see [trust and privacy](TRUST_AND_PRIVACY.md), and for mecon.cloud, [what it stores](HOSTED_BETA_DATA.md).

**What success looks like.** Messages to your Companion appear in the Reader, with every reception that heard them, even when the Companion itself was off.

The mecon.cloud beta's own guide is [getting started](GETTING_STARTED.md), with its [boards](BETA_BOARDS.md) and [support](BETA_SUPPORT.md).

## A home site

**What runs where.** One small computer on your network runs the Backend, the Reader and a local MQTT broker, in Docker. It could be a Raspberry Pi, a NAS, a small home server or an ordinary Linux computer. A gateway radio on your Wi-Fi reports to the local broker.

**What you need.** A computer that can run Docker and stay on. A supported gateway board. A desktop Chrome or Edge browser for the first setup over USB.

**What you do.** Start the installation. Create the administrator and the Deployment, then add your first gateway over USB. MECON creates the broker credentials and the Deployment's identity itself, so you do not administer MQTT by hand.

**What you are responsible for.** The computer, its backups and its updates, and the keys you enrol. Nothing has to be reachable from the Internet.

**What success looks like.** The Reader on your network shows what your gateway hears, with history, and keeps working when your Internet connection is down.

## Several sites

**What runs where.** Each site runs its own Backend, and the Backends share the Deployment's records with each other as equal peers. Gateways at each site connect to a broker. For reach and resilience, a Deployment can add a primary broker on the Internet, and a secondary broker hosted somewhere else. A device uses one broker at a time, and fails over in priority order.

**What you need.** A home site, as above, at each place, and one or two small hosts for the Internet brokers.

**What you are responsible for.** Every site's computer, and the brokers. Brokers only carry traffic. They hold no message keys and no records. This is the **N × Local + Cloud + Proxy** profile.

**What success looks like.** A message heard at any site appears in the Reader at every site. When one site or one broker is down, the others carry on.

The details are in the [architecture](ARCHITECTURE.md#recommended-deployment-progression).

## How devices, Readers and Backends find each other

The same few ideas apply in every profile, in plain terms:

- **A device uses one broker at a time.** A radio with Wi-Fi keeps one active broker session and, if it fails, moves to the next in a priority order: a trusted local broker first, then the cloud broker, then a secondary one. Changing broker never changes who the device is.
- **A Backend can use several brokers at once.** Brokers only carry traffic. They are not where anything is kept.
- **A Proxy is optional and stateless.** In the Local + Proxy profiles, a small cloud service lets you reach a home Backend from outside. The home Backend opens the connection outward, so no port is opened at home, and the Proxy stores nothing. If it is down, the site keeps working locally. The Proxy terminates HTTPS for the routes it serves, so whoever operates it can see that traffic.
- **Backends are equal peers.** Several Backends in one Deployment each hold their own copy and converge by exchanging events. There is no privileged cloud primary, and losing one peer does not end service while another can be reached.
- **A Reader knows its endpoints.** It prefers a direct trusted local Backend, then the cloud, then the local Backend through the Proxy. It never sends one message to two endpoints, and never resends an uncertain send by itself.

All of this is a design target; see [architecture](ARCHITECTURE.md#deployment-components) for the reference form.

## The firmware alone, with another manager

**What runs where.** This is an independent path rather than a Backend profile. Your radios run [mecon-firmware](https://git.deimos.dk/hoejriis/mecon-firmware). A manager of your own, or another project's, talks to them using the firmware's open contracts, over USB, Bluetooth, MQTT or LoRa. MeshContinuum is not involved.

**What you need.** A supported board and a manager that implements the contracts. Start from the firmware's [getting started](https://git.deimos.dk/hoejriis/mecon-firmware/src/branch/main/docs/GETTING_STARTED.md) and [managing](https://git.deimos.dk/hoejriis/mecon-firmware/src/branch/main/docs/MANAGING.md) pages.

**What success looks like.** Your manager reads the device's health, changes its settings and updates its firmware with signed images, and the radio is still an ordinary MeshCore radio.

## The offline boundary

Ordinary MeshCore radio use never depends on MECON. A home site serves its own users while the Internet is down. The Reader is a cached Reader, not a standalone one. The Backend stays the authority, and a user's first authorization is always online.

**Design target.** A Device User who has signed in and unlocked the local cache can keep using a Companion attached over USB or Bluetooth while the Backend is unreachable, for as long as a time-bounded, Backend-signed offline lease is valid. The lease lasts at most 7 days and is renewed silently whenever the Reader is online, so a disabled or revoked user's offline sending ends at most 7 days after the last renewal. Once the lease expires, nothing is sent: private data is read-only and outbound actions stop. Local unlock is a passkey through the WebAuthn PRF extension, where the browser and platform support it; a browser without PRF gets no offline cache and works online only. On reconnect, drafts are kept and uncertain sends are not resent automatically.

**What is tested.** The cache and leases are implemented and served in the restricted Reader deployment but are not yet accepted. They have been checked with a virtual authenticator only; a real passkey on a phone and physical Bluefy support are not verified. See [availability](CAPABILITIES.md). The decision is recorded in the public [architecture decisions](https://git.deimos.dk/hoejriis/mecon-backend/src/branch/main/docs/ARCHITECTURE_DECISIONS.md).
