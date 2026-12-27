# mecon.cloud beta: if something goes wrong

*Private beta. Checked against the service's code on 18 November 2026.*

- **The sign-in link does not work.** A link works once and expires after 15 minutes, so request a new one on mecon.cloud. A link opened on another device signs in the browser or installed app that asked for it, not the one where the mail was opened.
- **The Reader shows no messages.** This is normal until one of your sources hears a packet. MECON cannot show traffic that none of its sources received.
- **A device shows offline.** It has not been heard for 10 minutes, the default. Check its power and its Wi-Fi. A board set up with **No Wi-Fi** reports only while a Reader holds its cable; otherwise its Status page shows when it was last heard, not an offline alert. Normal MeshCore radio operation continues without MECON. To be mailed when a device goes quiet, turn on **Offline alert** on the device's Status page; the mail is sent after about 15 minutes of silence.
- **A firmware update failed.** The gateway returns to its previous firmware by itself. If it does not come back within 30 minutes, see Reporting below. Which boards are offered is on [beta board list](BETA_BOARDS.md).

## Reporting

Report a problem or ask a question in a [GitHub Issue on the MeshContinuum mirror](https://github.com/hoejriis/MeshContinuum/issues). The maintainers refile anything actionable on the project's forge and close the GitHub Issue with a link to it. Report a security problem privately instead, as [SECURITY.md](../SECURITY.md) describes, never in an Issue.

Include the Reader version (shown at the foot of the sidebar) and what you expected to happen. **Never paste keys, passwords or private messages.**

What is stored, and for how long: [Hosted beta data](HOSTED_BETA_DATA.md).
