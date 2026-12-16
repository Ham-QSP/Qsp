# Register your station

{{#include ../../includes/service-host.md}}

Registration is done online, on the QSP portal at [qspradio.top](https://qspradio.top). At the end you have an **agent ID** and an **agent secret**, the two values the agent needs to connect as your station.

## 1. Create your account

1. On [qspradio.top](https://qspradio.top), click **Sign up** in the *Get started* box.
2. Fill thes fileds like your **callsign**, your **email** and your **password**. Your callsign is your login.
3. A 6-digit code is sent to your email address. Enter it on the *Verify your email* page. The code is valid for 15 minutes. If nothing arrives, check your spam folder, then use **Send a new code** (once a minute).

Once the code is accepted, your account is ready and a **station** named after your callsign is created for you.

## 2. Create your agent

1. Sign in on [qspradio.top](https://qspradio.top) with your callsign and password.
2. In the *Get started* box, click **Add an agent**. You can also open the settings, choose your station, then the **Agents** tab, and click **New agent**.
3. Give the agent a **Display name**, for example the name of the rig or of the place, and click **Create**.
4. The page now shows the agent's **Id** and its **Secret**. Copy both now: the secret **is only shown at creation**.

Keep the agent secret private, like a password. Anyone who has it can connect an agent as your station.

If you lose the secret, or think someone else has it, open the agent's page and click **Regenerate secret**. The old secret stops working: put the new one in the agent's configuration so it can connect again.

You will put these two values in the agent's configuration file in [Configure the agent](configure-agent.md). Once the agent is running, its page in the portal shows it as **Online**.
