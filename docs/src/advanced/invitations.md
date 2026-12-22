# Invitations

A station owner can invite other people to the station, including people who have no QSP account yet, and even when self-registration is closed on the instance. An invitation gives access to one station with a role, and the right to sign up.

## Create an invitation

Owners see an **Invite** button on the station's **Access control** page. A short wizard asks which kind of invitation to create.

- **By email**: for a given callsign. Enter the callsign, the email address and the role. The invitation is valid for a fixed time (7 days by default) and an email with a link is sent to that address.
- **By link**: a link you share yourself. Choose how long it stays valid, how many people can use it, and the role. The wizard shows the link at the end, with a **Copy** button. You can find the link again later in the list of invitations.

The role is `OWNER` or `MEMBER`: it is the role the guest gets on the station. Accepting an invitation never lowers the role of someone who already has a higher one.

The **Access control** page lists the active invitations (type, guest or places taken, role, expiry). **Revoke** an invitation to make it unusable at once.

## What the guest does

The link opens the `/invit` page of the portal. The guest signs in, or creates an account, and then sees the station, the role and who invites them. **Accept** gives the access, **Decline** refuses it.

An invitation by email is also shown, to the account with that callsign, at the top of the station settings page (`/settings/station`), where it can be accepted or declined without the link.

## Sign up with an invitation

When the instance does not allow self-registration (`qsp.registration.enabled: false` on the authentication server), the **Create an account** button of the `/invit` page still works. The authentication server asks the signaling server whether the code is valid, and refuses the sign-up if the invitation was revoked, expired or full. For an invitation by email, the callsign is imposed and cannot be edited. The code travels from page to page: nobody has to type it. If the signaling server cannot be reached, sign-ups by invitation are refused while registration is closed. When registration is open, the code is ignored.

## Configuration

These are properties of the signaling server (as environment variables, with the usual Spring names, for example `QSP_PORTALURL`):

| Property | Default | Meaning |
|---|---|---|
| `qsp.portal-url` | `http://localhost:3000` | Public address of the web portal. The invitation links are `<portal-url>/invit?code=...`. Set it to the address users browse to. |
| `qsp.invitation.max-validity` | `30d` | Longest validity an owner can give to a link. |
| `qsp.invitation.email-validity` | `7d` | Fixed lifetime of an invitation by email. `max-validity` caps link invitations only. |
| `qsp.invitation.max-uses` | `50` | Largest number of people an owner can allow on a link. |
| `qsp.mail.from` | `noreply@localhost` | Sender address of the invitation emails. |
| `spring.mail.*` | none | SMTP server (`host`, `port`, `username`, `password`, `properties.mail.smtp.*`). |

The signaling server sends the emails itself, with its own SMTP settings: they are not shared with the authentication server. They can point to the same SMTP server, with the same or other credentials. Without `spring.mail.host` the server starts normally and invitations by link work, but creating an invitation by email fails with an error (HTTP 502). Nothing is sent and the invitation is not kept.

In the [self-hosting example](self-hosting.md) the SMTP lines of the `signaling` service are commented out in `docker-compose.yml`, and `QSP_PORTALURL` is set to the public address of the instance.

## Good to know

- An invitation by email is tied to the **callsign** only. Whoever gets the link can sign up under that callsign, with any email address. QSP does not check that someone owns a callsign, for self-registration either.
- The uses of a link are counted when the invitation is **accepted**, not at sign-up. A link for 5 people can therefore lead to more than 5 accounts as long as it is valid and not full. Revoke it if needed.
- The code is long and random. For an invitation by link it is stored so that owners can copy the link again. For an invitation by email it exists only in the email.
