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

- The agent uses the system's default audio input device. Check that this is the one your radio is connected to, and that the `qsp-agent` user is in the `audio` group.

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
