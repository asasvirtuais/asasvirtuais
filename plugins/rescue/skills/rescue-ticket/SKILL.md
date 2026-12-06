---
name: rescue-ticket
description: File a support, feature or bug ticket with Asas Virtuais for a client who already signed the rescue plan. Use when an existing client reports something broken, asks for a change, or needs help with their software.
---

# File a ticket

Follow the rules in `rescue-interview`. Only for clients who have signed. If the person is not a client yet, use
`rescue-interview` instead.

Every request becomes a GitHub Issue, a "ticket", in the client's repository. The client does not need GitHub: send
the ticket by email and we open it.

## Kinds
- **support**: a question or something they cannot do or understand.
- **bug**: something that worked and now fails, or behaves wrongly.
- **feature**: something new or a change in behaviour.

## Steps
1. Work out the kind. Ask only what is missing. For a **bug**: what they did, what they expected, what happened,
   since when, how many users affected, a screenshot or error text, the page link. For a **feature**: the goal in
   business terms, who uses it, what "done" looks like, urgency. For **support**: the question and what they tried.
2. Email, after the person approves the text:
   - **To:** rescue@asasvirtuais.com
   - **Subject:** `[TICKET:support|bug|feature] <business name> - <short title>`
   - **Body:** the fields above, reply-to email, urgency (blocking the business / soon / whenever).
3. Tell them we open the ticket, reply by email with the ticket link and an estimate when it is a feature, and
   that anything blocking the business should say so in the subject (`URGENT`).
4. Never put secrets in the ticket (see `rescue-client-guide`).

The issue templates we use are in `templates/`.
