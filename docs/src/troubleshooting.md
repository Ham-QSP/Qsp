# Troubleshooting

Start by reading the agent logs:

```shell
journalctl -u qsp-agent.service
```

## The agent does not start

- The service expects `/etc/qsp-agent/config.toml` to exist and to be valid TOML. Check the logs for the first error message.
- Only one agent can run with a given configuration at a time (it keeps a lock file). Make sure you are not also running it by hand.

## The agent cannot connect to the service

- Check `serverUrl`, `agentId` and `agentSecret` in `[signaling_server]`. For the hosted service `serverUrl` is `https://qspradio.top`. For a self-hosted instance it is `http://HOST:PORT`, or `https://HOST` if the instance is behind TLS.
- After an upgrade to version 0.7.0 or later the agent refuses to start if `[signaling_server]` still has the old `url = "wss://..."` line, with a message saying that `url` is replaced by `serverUrl`. `systemctl status qsp-agent` shows exit status 78. Replace the `url` line by hand with `serverUrl = "https://qspradio.top"` (or the address of your own server) and restart the service.
- A log line `invalid /agent-config document: ...` means the server does not serve `/agent-config`, typically an old or misconfigured portal that answers with the web page. Check with `curl https://<server>/agent-config`: it must return a JSON list of signaling servers.
- `the /agent-config document is larger than 64 KiB` means the server answers with something that is not a configuration document: check the `serverUrl`.
- `the /agent-config request was redirected from https to ...` means the server redirects the agent to a clear-text `http://` address, which the agent refuses. Fix the redirect on the server side, or the `serverUrl`.
- With `https://`, the agent checks the server certificate against the system certificates. If the logs show a certificate error, check that the `ca-certificates` package is installed and that the clock of the computer is right.
- Check that the computer has internet access and can reach the service.
- The agent keeps retrying with growing delays, so it will reconnect by itself when the service is back.

## The radio does not respond

- Check the Hamlib `model`, `rig_pathname` and `serial_speed`, and that your radio's CAT settings match.
- Permission denied on the serial port: add the `qsp-agent` user to the `dialout` group (see [Configure the agent](getting-started/configure-agent.md)) and restart the service.

## No audio

- The agent uses `inputDevice`, or the system's default audio input without it. Check that this is the one your radio is connected to, and that the `qsp-agent` user is in the `audio` group.

## Transmitting

If nothing about transmitting shows in the browser (no TX badge), check, in this order:

- your role on the station is **Transmitter** or **Owner**. A change of role takes effect at the next connection: disconnect and connect again;
- the signaling server, the agent and the web client are all at version 1.0.0 or later. With an older one, nothing about transmitting shows;
- your radio's PTT is driven by a CAT command in Hamlib. A radio keyed by DTR, RTS or GPIO shows no TX badge.

The browser shows a message when a transmission is refused or stops. Here is what each one means.

| Message | Cause | What to do |
|---|---|---|
| You are not allowed to transmit on this station | Your role is Member. | Ask an owner for the Transmitter role, then reconnect. |
| The radio is busy | Somebody else is on the air, or the agent is still ending a previous transmission. | Wait for the badge to go back to ready and press again. |
| The radio cannot transmit on this frequency or in this mode | The radio refuses this frequency or mode for transmitting, or the agent cannot read them. | Change frequency or mode before transmitting. |
| The station has no audio output to the radio | The agent cannot open its audio output. | Just after you connect, or after a sound interruption on the station, wait a few seconds and press again. Otherwise, on the station, check `outputDevice` in [Configure the agent](getting-started/configure-agent.md#audio), the `audio` group, and the agent logs. |
| The radio is off | The radio is powered off. | Switch it on from QSP, then try again. |
| The radio failed to transmit | The radio did not accept the order, or the station's audio output was lost while on the air. | Check the CAT link, the sound card and the agent logs. |
| Transmission stopped: time limit reached | You reached `transmitTimeLimitSeconds`. | Unkey, then start again. The owner of the station can change the limit. |
| Transmission stopped: connection to the station lost | Nothing reached the station for 1 second. | Check your network, then reconnect. |
| Transmission stopped: you were disconnected | Your session with the station ended. | Connect again. |
| Transmission stopped: the radio is shutting down | The radio is being powered off or its connection closed. | Wait for the radio to be back. |
| Transmission stopped: the microphone was disconnected | The chosen microphone was unplugged on the air. | Plug it back, or choose another one in **Settings > Preferences**. |
| Transmission stopped: the station did not answer | The agent did not confirm within 3 seconds. | Check the connection and try again. |
| Transmission stopped: the browser could not keep it up | The browser could not keep sending its signal to the station. | Reload the page and try again. |
| Transmission stopped by the station | The agent ended the transmission and gave no reason. | Try again; if it repeats, read the agent logs. |
| The transmission could not start. | The message could not leave the browser. | Check the connection and try again. |
| The microphone is ready: press again to transmit. | First press: the browser had to ask for the microphone. | Press TX again. |
| The microphones could not be identified: press again to transmit. | The browser could not name the microphones. | Press TX again. |
| The microphone has changed: press again to transmit. | You changed the microphone in the preferences. | Press TX again. |
| The chosen microphone was not found: check the microphone in the preferences. | The microphone chosen is absent. | Plug it in, or choose another one in **Settings > Preferences**. |
| The station is still ending the previous transmission: press again. | The previous transmission is not yet released. | Wait a moment and press again. |
| The connection to the station was interrupted: press again to transmit. | The connection dropped before the radio went on the air. | Press again once connected. |
| Microphone access was refused. | The browser has no permission to use the microphone. | Allow the microphone for the site in the browser settings. |
| No microphone found. | The browser sees no microphone. | Plug one in, or choose another one. |
| The microphone could not be opened. | Another program may use it, or it failed. | Close what uses it, or choose another one. |

Other cases:

- **The voice is weak or distorted**: check **USB MOD Level** and, for an IC-7300, **DATA OFF MOD** or **DATA MOD** (see [Configure the agent](getting-started/configure-agent.md#icom-ic-7300)), then the **MIC** gain in the browser, then try on a dummy load.
- **The agent does not start after an upgrade**: a `transmitTimeLimitSeconds` outside 10 to 900 is refused. The logs name the value.
- **After an agent crash** the radio is released when the agent starts again. If it was on the air, check the radio.
- **The logs say "The rig may still be on the air"**: the radio did not confirm the release. Check the radio at once and switch it off if needed; the agent keeps trying.

## The station is connected but there is no audio or control in the browser

Your browser and your agent talk to each other **directly** (see [How QSP works](how-qsp-works.md)). That means both ends must be able to reach each other, and QSP has **no TURN relay server today** to carry the traffic when they cannot.

The direct connection typically fails when:

- one side is behind a **symmetric NAT**;
- a **restrictive firewall** blocks UDP traffic, as in some company, school or public networks;
- one side is behind **CGNAT** (carrier-grade NAT), as on many mobile and some home internet connections, where you share one public address with other customers.

What you can try:

- Connect your browser from another network (for example a different Wi-Fi, or mobile data instead of Wi-Fi), to find out which side is the problem.
- Check the router and firewall at the station: it must allow outgoing UDP traffic.
- Ask your internet provider whether you are behind CGNAT, and whether they can give you a public address.
