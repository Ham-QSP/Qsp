# Invitations

A [station](index.md) owner can invite other people to the station, including people who have no QSP account yet, and even when self-registration is closed on the instance. An invitation gives access to one station with a role, and the right to sign up.

## Create an invitation

Owners see an **Invite** button on the station's **Access control** page. A short wizard asks which kind of invitation to create.

- **By email**: for a given callsign. Enter the callsign, the email address and the role. The invitation is valid for a fixed time (7 days by default) and an email with a link is sent to that address.
- **By link**: a link you share yourself. Choose how long it stays valid, how many people can use it, and the role. The wizard shows the link at the end, with a **Copy** button. You can find the link again later in the list of invitations.

The role is `OWNER`, `TRANSMITTER` or `MEMBER`: it is the role the guest gets on the station (see [Roles](index.md#roles)). Accepting an invitation never lowers the role of someone who already has a higher one: a `TRANSMITTER` invitation accepted by an owner leaves them owner.

The **Access control** page lists the active invitations (type, guest or places taken, role, expiry). **Revoke** an invitation to make it unusable at once.

## What the guest does

The link opens the invitation page of the portal, which names the station and who invites. The guest signs in, or signs up, and then also sees the role. **Accept** gives the access, **Decline** refuses it.

An invitation by email is also shown, to the account with that callsign, at the top of the station settings page (`/settings/station`), where it can be accepted or declined without the link.

## Sign up with an invitation

An invitation also works when the instance does not allow anyone to create an account: the **Sign up** button of the invitation page is enough, and there is no code to type. The sign-up is refused if the invitation was revoked, has expired or has no place left. For an invitation by email, the callsign is already filled in and cannot be changed.

## Good to know

- An invitation by email is tied to the **callsign** only. Whoever gets the link can sign up under that callsign, with any email address. QSP does not check that someone owns a callsign, for self-registration either.
- The uses of a link are counted when the invitation is **accepted**, not at sign-up. A link for 5 people can therefore lead to more than 5 accounts as long as it is valid and not full. Revoke it if needed.
- An invitation keeps the role it was created with, even if the person who made it is no longer an owner. It stays valid until it is revoked or expires: if an owner leaves, check the list of invitations and revoke the ones you do not want.
- The code is long and random. For an invitation by link it is stored so that owners can copy the link again. For an invitation by email it exists only in the email.
