# Operate from your browser

{{#include ../../includes/service-host.md}}

Once your agent is running and connected, you operate your station from the QSP web client in any browser.

1. Open the QSP web client at the address of the service, `https://qspradio.top`, and sign in with your QSP account.
2. Your station appears in the list of available agents when its agent is connected. Select it.
3. Your browser and your agent open their [direct connection](../how-qsp-works.md). You hear the band live and can tune, change mode and band.

If your station does not appear in the list, check that the agent is running (`systemctl status qsp-agent.service`) and read its logs. See [Troubleshooting](../troubleshooting.md).

## Transmit

Transmitting is reserved to the **Transmitter** and **Owner** [roles](../stations/index.md#roles). A member only listens and operates; for them, no TX badge shows, except when somebody else is on the air. The station must also have been set up for it: see [Configure the agent](configure-agent.md#transmitting).

### The first press: the microphone

Choose your microphone first, in **Settings > Preferences**, in the **Microphone** list. If the lists show no names, press **Allow access to devices**. **Test microphone** shows the level of the chosen microphone without transmitting.

The first press on **TX** asks your browser for the microphone and **does not transmit**. Allow it, then press again. The microphone then stays open, but silent, until you disconnect: nothing is sent while you are not transmitting.

### The TX badge

- **Short press** (less than a third of a second): the radio goes on the air and **stays** on the air. Press again to stop.
- **Long press**: the radio is on the air as long as you hold the badge. Release to stop.

The **space bar** does the same as the badge, short and long press alike, wherever the focus is on the radio page, except in a text field. To press a focused button from the keyboard on this page, use Enter.

The badge shows what the radio does, not what you asked: outlined red, ready; solid red, you are on the air; dimmed red, somebody else is on the air. During the last 30 seconds before the time limit, the remaining time shows in the badge of the person who transmits.

The stop goes out a fraction of a second after you release, so that the end of your last word is not cut. If you leave the page, disconnect, or the window loses focus during a long press, the transmission stops.

While the radio is on the air, frequency, mode, filter, band and VFO cannot be changed from QSP, by anyone.

### Transmit settings

The amber badges next to TX are shown only to people who may transmit. Short press: switch on or off, or open the menu. Long press: open the setting with its slider, except on TUN, where it starts a tuning. A right click opens the menu of any of them.

| Badge | What it does |
|---|---|
| **PWR** | Transmit power of the radio. The segments show the power set, not the power measured; the last ones turn red. |
| **MIC** | Gain of your microphone, from −20 to +20 dB. The segments show it: half of them are lit at 0 dB. It is applied by QSP in your browser and kept there: each operator has their own. |
| **CMP** | Speech compressor of the radio. |
| **TUN** | Automatic antenna tuner of the radio: a short press switches it on or off, a **long press starts a tuning**: the radio transmits, and the badge is red until the tuning ends. Press TX to stop it. |

Some radios, Kenwood ones for instance, do not tell when their tuner has finished. The tuning then lasts until you stop it, or 20 seconds at most, and the tuner is switched off at the end: on these radios, prefer the tuner button of the radio itself.

PWR, CMP and TUN act on the radio itself, so everybody sees the change. A badge is shown only if the radio offers the function, and the station has not [disabled it](configure-agent.md#functions-offered).

### What stops a transmission

The agent next to the radio cuts it, whatever the browser does, when: you disconnect, nothing is heard from your browser for 1 second (for instance your network drops), the time limit of the station is reached (180 seconds unless the station changed it), a tuning lasts more than 20 seconds, or the radio is switched off. If the microphone you chose is unplugged while you are on the air, the transmission stops too, and QSP does not switch to another microphone, which could be the one of the room. The reason is shown in the browser; see [Troubleshooting](../troubleshooting.md#transmitting).

Remember that you are the operator: a remote station is still your station, with the same licence conditions and responsibilities.
