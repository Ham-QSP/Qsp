# Self-hosting quick start

You can run a complete QSP instance on one machine with Docker Compose: PostgreSQL, the authentication server, the signaling server and the web client, behind one nginx reverse proxy.

> **This is a trial setup, not a production one.** It uses a single shared database with the PostgreSQL superuser, default passwords, a default admin account and plain HTTP. See [Before you expose it](#before-you-expose-it).

The example lives in the [`self-hosting/` folder](https://github.com/Ham-QSP/Qsp/tree/main/self-hosting) of the repository, with its own README. This page is the short tour; the README has the details and the exact commands.

You need Docker with the Compose plugin.

## 1. Start the stack

From the `self-hosting/` folder:

```shell
cp .env.example .env      # edit QSP_HOST / QSP_PORT if needed
docker compose up -d
```

`QSP_HOST` and `QSP_PORT` are the public address that browsers and agents use to reach the instance. Use a name or address that they can actually reach. Then open `http://QSP_HOST:QSP_PORT` (by default `http://localhost:8080`).

## 2. Sign in as the admin

The authentication server seeds an `admin` user with a default development password. The default password and how to change it are in the README section [Before first use: the admin account](https://github.com/Ham-QSP/Qsp/tree/main/self-hosting#before-first-use-the-admin-account). **Change it before anyone else can reach the instance.**

## 3. Create a station and an agent

**The station.** Someone who [signs up](../getting-started/register-station.md) on your instance gets a [station](../stations/index.md) named after their callsign. Signing up sends a code by email, so it needs an SMTP server: set `SPRING_MAIL_HOST`, `SPRING_MAIL_PORT`, `SPRING_MAIL_USERNAME`, `SPRING_MAIL_PASSWORD` and `QSP_MAIL_FROM` on the `auth` service in `docker-compose.yml`. The seeded `admin` account has no station: create one through the signaling server's REST API, with the copy-and-paste walkthrough of the README, [Create a station and an agent](https://github.com/Ham-QSP/Qsp/tree/main/self-hosting#create-a-station-and-an-agent), which also creates a first agent.

**The agent.** In the web client, open your station in the settings, then its **Agents** tab, and click **New agent**. Copy the **Id** and the **Secret** shown: the secret is only shown at creation.

Either way you end up with an **agent ID** and an **agent secret**.

## 4. Point an agent at your instance

[Install the agent](../getting-started/install-agent.md) as for the hosted service, then in `/etc/qsp-agent/config.toml` use your instance's address. The self-hosted example is plain HTTP, so `serverUrl` uses `http://`:

```toml
[signaling_server]
serverUrl = "http://HOST:PORT"
agentId = "THE_AGENT_ID"
agentSecret = "THE_AGENT_SECRET"
```

`HOST:PORT` is the `QSP_HOST:QSP_PORT` from your `.env`. The agent downloads `http://HOST:PORT/agent-config` to find the signaling server; the file `web/agent-config` is already mounted in the web container, so there is nothing to set up. You can check it with `curl http://HOST:PORT/agent-config`. Then [run the agent as a service](../getting-started/run-as-service.md).

## 5. Operate

Open `http://HOST:PORT` in your browser and sign in. Your station appears once its agent is connected. As always, the audio goes directly between your browser and the agent (see [How QSP works](../how-qsp-works.md)): the proxy only carries sign-in and signaling traffic.

Stop the stack with `docker compose down` (add `-v` to also delete the database).

## Invitations

Station owners can [invite people](../stations/invitations.md) to their station. These are the properties of the signaling server for it (as environment variables, with the usual Spring names, for example `QSP_PORTALURL`):

| Property | Default | Meaning |
|---|---|---|
| `qsp.portal-url` | `http://localhost:3000` | Public address of the web portal. The invitation links are `<portal-url>/invit?code=...`. Set it to the address users browse to. |
| `qsp.invitation.max-validity` | `30d` | Longest validity an owner can give to a link. |
| `qsp.invitation.email-validity` | `7d` | Fixed lifetime of an invitation by email. `max-validity` caps link invitations only. |
| `qsp.invitation.max-uses` | `50` | Largest number of people an owner can allow on a link. |
| `qsp.mail.from` | `noreply@localhost` | Sender address of the invitation emails. |
| `spring.mail.*` | none | SMTP server (`host`, `port`, `username`, `password`, `properties.mail.smtp.*`). |

The signaling server sends the emails itself, with its own SMTP settings: they are not shared with the authentication server. They can point to the same SMTP server, with the same or other credentials. Without `spring.mail.host` the server starts normally and invitations by link work, but creating an invitation by email fails with an error (HTTP 502). Nothing is sent and the invitation is not kept.

In the self-hosting example the SMTP lines of the `signaling` service are commented out in `docker-compose.yml`, and `QSP_PORTALURL` is set to the public address of the instance.

When self-registration is closed (`qsp.registration.enabled: false` on the authentication server), people can still sign up with an invitation. The authentication server asks the signaling server whether the code is valid: if the signaling server cannot be reached, those sign-ups are refused. When registration is open, the code is ignored.

## Before you expose it

Before anyone outside a trusted network can reach the instance:

- Set **strong passwords** in `.env` instead of the defaults.
- **Change the admin password.**
- Use **dedicated database roles** per service instead of the PostgreSQL superuser.
- Put **TLS** in front of the proxy (`https://` for browsers). Agents then use `serverUrl = "https://HOST"`; they check the certificate against the system certificates, so use a certificate from a public authority (Let's Encrypt, for example). This applies to the `/agent-config` download too. Plain `http://` still works, for example on a trusted network.
- Remember that a station is managed by the users in its `grants` (the creator is its `OWNER`), but the signaling server does not look at the roles of the auth server.
- Without a TURN server, peers behind strict NAT may not be able to connect (see [Troubleshooting](../troubleshooting.md)).
