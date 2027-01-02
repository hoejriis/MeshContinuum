# Trust and privacy

MECON preserves independent MeshCore radio operation while adding optional connected services. Independence from a cloud service is different from hiding data from the operator of a service you choose to use.

## Hosted decryption

When you enroll a Companion private key or a channel key, the Backend can use it to decrypt captured traffic. **This is not an operator-blind, end-to-end-encrypted web service.** Application permissions can separate users and administrator APIs; they do not remove the hosting operator's control over the running server and its storage.

Before a hosted beta invitation is used, the operator must explain key storage, access boundaries, retention, removal and backup behavior for that deployment. Do not infer these from an architectural target or a promise that normal MeshCore RF remains independent. For the mecon.cloud beta, see [what is stored and who can read it](HOSTED_BETA_DATA.md).

## Separate permissions

- Receiving a raw observation does not by itself authorize decryption.
- Decrypting an enrolled identity/channel does not by itself authorize managing a physical device.
- Broker connectivity does not by itself grant Deployment authority.
- A management action is limited by device capability, role, authorization and security posture.

## Observations are not message content

Three different things can pass through a Backend, and each has its own permission:

- **An observation** records that a radio heard a packet: which radio, when, how strongly. It is not the message. Receiving one does not authorize reading the message.
- **Message content** is readable only to a Backend holding the key you chose to enrol, and only for the identities and channels you are authorized to read. A Fleet Owner or Instance Admin cannot read another user's private messages by role.
- **A location** is separate again. A radio's position appears on the public map only where that radio publishes it. A phone's position is used only if its owner turns on an optional coverage contribution (an opt-in setting of the native app, which is in restricted TestFlight; nothing has been uploaded yet).

Sharing observations is opt-in and reciprocal, with anonymous participation available. Administrator-added public sources remain separate. A phone that relays what a connected Companion hears (an opt-in feature of the native app, local so far) relays observations, never message content, and uses its own Internet connection.

## Where your keys and history live

Keys you enrol and the history they unlock live with the Backend you choose, which is why a hosted operator is not blind to its own server. A self-hosted Backend moves that custody to you. A Reader or phone app talking to a Companion over Bluetooth or USB without a Backend holds only what that radio holds. How long a hosted service keeps what, and what removal does and does not reach, is for each deployment to state; for the mecon.cloud beta it is on [what is stored](HOSTED_BETA_DATA.md), including backups that outlive removal.

## The public map

The map on the [mecon.cloud](https://mecon.cloud) front page shows network activity heard by participating receivers. It follows these rules:

- **Activity, not content.** The map shows that radios are active, never what their messages say.
- **Only what has been heard.** A radio that no participating receiver has heard does not appear, so the map is never the whole mesh. A radio that was heard stays on the map for as long as the hosted Backend keeps its record, which for most radios has no time limit today, so a dot can be days or weeks old; its page shows when it was last heard.
- **No private positions.** A radio is placed only where it advertises its own position publicly. Where it was heard from is not where it is, and no position is inferred.
- **No receiver details.** The lines carry no receiver identity, signal strength or packet identifier; their references are short-lived.
- **Coverage is partial.** Some areas look quiet only because nobody is listening there.
- **A radio's page adds nothing.** Opening a radio on the map shows its name, type, published position, when it was last heard and its key: the facts the map already has. It is read from the same public catalogue, and its address is a page fragment that is never sent to the server.
- **Sources with publication rights only.** Activity comes from MECON's own receivers and from the receivers that feed [Meshat.se](https://meshat.se/).

## Self-hosting

The design lets an administrator operate their own Backend, Reader and broker. That gives control of infrastructure and credentials, together with responsibility for protecting them. Public self-hosting artifacts are still planned; see [availability](CAPABILITIES.md).

## Sharing feedback

Use test identities and synthetic traffic for public screenshots or demos. Remove secrets, private conversations, personal locations, broker addresses and configuration exports. Report suspected vulnerabilities privately, as [SECURITY.md](../SECURITY.md) describes.
