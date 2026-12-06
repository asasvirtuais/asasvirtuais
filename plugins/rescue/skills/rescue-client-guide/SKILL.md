---
name: rescue-client-guide
description: Guide a signed Asas Virtuais rescue client through what we need from them (Stripe account, domain, hosting, content, access, keys) and how to work with us. Use after signup, or when the client asks what to do next or how to open a Stripe account or hand over a key.
---

# Guide the client

Follow the rules in `rescue-interview`. Explain every step in plain words and one step at a time.

## How we work
Every request goes by email as a ticket (`rescue-ticket`). We build on our Next.js solution in a repository we
prepare, hosted on Vercel. We support it while the plan is active and paid. Hosting and other third-party costs are the client's. We read every ticket and answer by email.

## What we usually need from the client
- **Business content**: logo, texts, photos, prices, legal pages. Help them gather and organize it.
- **Domain**: if they have one, who holds it and where; if not, help them decide a name. We tell them what to change in the DNS.
- **Payments (Stripe)**: explain how to open a Stripe account in their own name (stripe.com, business details,
  bank account, identity check), why it must be theirs, and which Stripe values we will ask for. Walk them through
  the screens they describe. Never ask for their Stripe password.
- **Access to the old system**: what they use today (admin logins of a previous site, exports, a repository). We
  tell them how to hand it over.

## Secrets (keys, passwords, tokens)
Do not email them, paste them into a ticket, or keep them in the chat longer than needed. When we need a key we send
the client a safe way to deliver it. Until then, explain which key is needed and where to find it, and stop there.

## Keep them informed
Summarize what we have asked for, what is pending on their side and what is pending on ours. Remind them that
contact is mostly by email and meetings are booked through `rescue-meeting`.
