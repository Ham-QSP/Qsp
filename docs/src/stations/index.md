# Stations

A **station** is how QSP represents your shack. It carries your **callsign** (the *main QRZ*) and a description, and it gathers two things:

- **Agents**: one for each rig you put on QSP. The agent is the program running [next to the radio](../getting-started/install-agent.md).
- **People**: the accounts that are allowed to use the station, each with a role.

An account and a station are not the same thing. Your account is *you*, the person who signs in. The station is *what you operate*. You can have access to several stations, and a station can be shared by several people, for example a radio club.

## Your station

When you [create your account](../getting-started/register-station.md), a station named after your callsign is created for you, and you are its owner. If you have no station of your own, for example because you joined through someone else's, the list of stations in the settings has a button to create it.

## Roles

| | Member | Transmitter | Owner |
|---|---|---|---|
| Listen and operate the rigs of the station (frequency, mode, band, filters) | yes | yes | yes |
| [Transmit](../getting-started/operate.md#transmit) | no | yes | yes |
| Add or remove agents, renew their secrets | no | no | yes |
| Change the station's description | no | no | yes |
| Give, change or remove access | no | no | yes |

A station always keeps at least one owner.

Transmitting is a right of its own. People who were members before transmitting existed in QSP stay members: an owner has to give them the **Transmitter** role. An owner can already transmit, without any other change.

QSP reads the role when a person **connects** to the rig. If you lower or remove someone's role, it takes effect at their next connection. To cut someone who is on the air right now, restart the agent (`sudo systemctl restart qsp-agent`): this stops the transmission and disconnects everyone.

Transmitting needs the signaling server, the agent and the web client to be at version 1.0.0 or later. With an older one, nothing about transmitting shows in the browser, and nobody can transmit.

## Share your station

Open the station in the settings, then its **Access control** page. As an owner you can:

- **Add user**: give access to someone who already has a QSP account;
- **Invite**: send an email or share a link, also with someone who has no account yet. See [Invitations](invitations.md).

Sharing a station means other people listen, and, with the Transmitter role, transmit with your equipment. Give the Transmitter role only to people you trust. Under most licences you remain responsible for your station and for what goes out on the air: check what yours allows before you give access.
