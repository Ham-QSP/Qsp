# Introduction

[Go to the QSP portal](https://qspradio.top/)

QSP lets you operate your own amateur radio transceiver from a web browser: tune, change mode and band, and hear the band live, from wherever you are.

This documentation has two parts.

- **User guide.** For radio amateurs who want to put their station on QSP. It walks you through installing and running the QSP agent next to your rig, then operating from your browser. Start with [How QSP works](how-qsp-works.md), then follow [Getting started](getting-started/index.md).
- **Advanced.** For people who want to understand the pieces or run their own QSP instance: the [architecture](advanced/architecture.md), a [self-hosting quick start](advanced/self-hosting.md) and a [developer guide](advanced/developer-guide.md).

## What you need to know first

- The client application can run from any browser, from anywhere. But the QSP agent runs on **Linux only**. The guide uses a Raspberry Pi with 64-bit Raspberry Pi OS as its reference setup, but any Debian-based Linux on amd64 or arm64 works the same way.
- Your radio is controlled through [Hamlib](https://hamlib.github.io/), so it must be supported by Hamlib.

## License

QSP is free and open-source software. Each component has its own license:

- the [agent](https://github.com/Ham-QSP/qsp-agent), the [signaling server](https://github.com/Ham-QSP/qsp-signaling-server) and the [authentication server](https://github.com/Ham-QSP/qsp-authentication) are under the [GNU General Public License v3.0](https://www.gnu.org/licenses/gpl-3.0.html) (GPL-3.0-or-later);
- the [web client](https://github.com/Ham-QSP/qsp-web) is under the [GNU Affero General Public License v3.0](https://www.gnu.org/licenses/agpl-3.0.html) (AGPL-3.0-or-later): if you run a modified version as a public service, you must offer its source code to its users;

The full text is in the `COPYING` or `LICENSE` file of each repository.
