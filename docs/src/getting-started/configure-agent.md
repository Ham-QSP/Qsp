# Configure the agent

{{#include ../../includes/service-host.md}}

The agent reads `/etc/qsp-agent/config.toml`. Edit it as root:

```shell
sudoedit /etc/qsp-agent/config.toml
```

## Name and description

```toml
name = "My Station"
description = "Remote HF station"
```

## Connection to the QSP service

Put the address of the QSP server, and the agent ID and secret from [Register your station](register-station.md), in the `[signaling_server]` section:

```toml
[signaling_server]
serverUrl = "https://qspradio.top"
agentId = "YOUR_AGENT_ID"
agentSecret = "YOUR_AGENT_SECRET"
```

At startup the agent downloads `<serverUrl>/agent-config`, which lists the signaling servers of the service, and connects to all of them with the same agent ID and secret. For another QSP service, such as your own instance, put its address in `serverUrl`: `http://HOST:PORT`, or `https://HOST` if it is behind TLS.

> **TLS.** With an `https://` address, the agent checks the server certificate against the system certificates (package `ca-certificates`), including for the `/agent-config` download. The hosted service uses `https://`.

> **Upgrading from an older agent.** `serverUrl` is required since version 0.7.0 and replaces the former `url = "wss://..."` line, which is no longer accepted. There is no automatic migration: after `sudo apt update && sudo apt upgrade` the agent does not start until you edit `/etc/qsp-agent/config.toml` and replace the `url` line with `serverUrl = "https://qspradio.top"`. `systemctl status qsp-agent` shows the failure (exit status 78).

If the agent loses its connection, it retries by itself with growing delays, so you do not need to restart it.

## Your transceiver

```toml
[transceiver]
model = 1

[transceiver.port]
rig_pathname = "/dev/ttyUSB0"
serial_speed = "115200"
```

- `model` is the Hamlib model number of your radio (`rigctl --list` shows them, after `sudo apt install libhamlib-utils`; or see the [list of supported radios](https://github.com/Hamlib/Hamlib/wiki/Supported-Radios)). The value `1` is Hamlib's dummy radio, which is handy to test the connection without a real rig.
- `rig_pathname` is the serial device of your CAT cable and `serial_speed` its speed. These entries are passed straight to Hamlib, so use the parameters Hamlib documents for your radio and connection type.

## Audio

```toml
[transceiver.audio]
inputDevice = "plughw:CARD=CODEC,DEV=0"
outputDevice = "plughw:CARD=CODEC,DEV=0"
```

- `inputDevice` is the sound card that carries the **received** sound (ALSA name; `arecord -L` lists them). Without it, the agent uses the system's default audio input.
- `outputDevice` is the sound card that carries the **voice to transmit** to the radio (`aplay -L` lists them). It is only needed to transmit. Without it, the agent uses the system's default audio output. For a radio with a built-in USB sound card, such as the IC-7300, it is usually the same card as the input.

If no audio output opens, QSP refuses to transmit and tells the operator that the station has no audio output (see [Troubleshooting](../troubleshooting.md#transmitting)).

The agent cannot tell whether the output really goes to the radio. With the wrong device, the radio transmits without your voice, which comes out of the computer's loudspeaker instead. Set `outputDevice` explicitly on a station that transmits.

The agent opens the output while a person allowed to transmit is connected, and only for a radio that can transmit. If it fails, the agent tries again by itself, less and less often. After plugging a sound card back in, press TX: the first press may be refused, but it makes the agent try at once.

## Transmitting

```toml
[transceiver]
transmitTimeLimitSeconds = 180
```

`transmitTimeLimitSeconds` is the longest the radio may stay on the air in one go, in seconds. The agent cuts the transmission when it is reached, whatever the operator does. The default is `180`; allowed values are 10 to 900. It also applies to the antenna tuner. Restart the agent after changing it.

The agent also cuts the transmission by itself when:

- the operator's browser is gone or disconnected;
- nothing has been heard from the browser for 1 second;
- the antenna tuner has been tuning for more than 20 seconds, or for the time limit if it is shorter;
- the radio is being switched off or its connection closed;
- the agent is stopping.

After a crash, the agent releases the radio when it starts again, and tries every 5 seconds until the radio confirms. The packaged service restarts it after 5 seconds. If a command to the radio never returns while the transmission must be cut, the agent ends itself after 15 seconds, so that the service restarts it.

> **Safety: switch on the radio's own transmit timer.** The agent cannot cut the transmission if the computer it runs on loses its power, or if the USB or serial cable is pulled out. The radio's **time-out timer** (a limit on one transmission, in its menus) is then the only protection: enable it, with a value you accept. Before the first real transmission, test at low power on a dummy load. The licence holder of the station remains responsible for what is transmitted.

QSP only shows the transmit controls for a radio whose PTT Hamlib switches by a **CAT command**. A radio keyed through DTR, RTS or a GPIO pin shows no TX badge.

If Hamlib does not use CAT by default for your radio, set `ptt_type = "RIG"` in `[transceiver.port]`, provided the radio has a CAT command for it. The dummy radio (model `1`) needs it to transmit.

With `rigctld` (model `2`), the TX badge may show even if the remote radio has no PTT: check it on a dummy load.

### Icom IC-7300

The sound reaches the radio through its USB sound card. QSP does not change the radio's menu settings, so set them yourself. There are two ways:

| | Radio used mostly with QSP | Radio also used with its own microphone |
|---|---|---|
| In the radio's menu | **DATA OFF MOD** on **USB** | **DATA MOD** on **USB**, **DATA OFF MOD** left on the microphone |
| In the agent's settings | nothing | `overrideWithDataMode = true` |

```toml
[transceiver]
overrideWithDataMode = true
```

With this option, QSP still shows LSB, USB, AM and FM, but the agent puts the radio in the matching data mode (LSB-D, USB-D, AM-D, FM-D) when a transmission starts. CW and RTTY do not change. The radio stays in the data mode afterwards: **to use its own microphone, leave the data mode on the radio**. If the radio does not accept the data mode, QSP refuses to transmit. The option is off by default; restart the agent after changing it.

The radio has separate filters for its data modes, so the reception may sound narrower or wider after the first transmission. Set the filter once on the radio, in LSB-D and USB-D for example: QSP does not replace it when it changes the mode.

After pressing the DATA key on the radio, wait 5 seconds before transmitting from QSP: until the agent notices the change, the radio could transmit the sound of its own microphone.

In both cases, adjust **USB MOD Level** so the voice is neither weak nor distorted. Start low, and check on a dummy load.

The microphone gain of QSP (the **MIC** badge) comes before this and acts in the browser. `USB MOD Level` is the radio's own setting.

## Permissions for the serial port

The service runs as the `qsp-agent` user. If your radio shows up as `/dev/ttyUSB0` or under `/dev/serial/`, that user may need to be in the `dialout` group to open it, and in the `audio` group to capture and play sound:

```shell
sudo usermod -aG dialout,audio qsp-agent
```

Then continue with [Run as a service](run-as-service.md).
