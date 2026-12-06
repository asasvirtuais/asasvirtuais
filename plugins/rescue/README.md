# Asas Virtuais Rescue plugin

Lets a business hire the Asas Virtuais technological rescue (https://asasvirtuais.com/rescue, in Portuguese
https://asasvirtuais.com/resgate) through the AI assistant it already uses. The assistant learns the business,
explains its technology problems to us, books a meeting, starts the rescue plan, and later files support tickets.

All contact is by **email** to `rescue@asasvirtuais.com`. There is no server and no account: the assistant writes a
structured email (with the client's approval) and we answer by email. Nothing is sent without the client saying yes.

## Install

**Claude Code**
```
/plugin marketplace add asasvirtuais/asasvirtuais
/plugin install asasvirtuais-rescue@asasvirtuais-rescue
```

**Gemini CLI**
```
gemini extensions install https://github.com/asasvirtuais/asasvirtuais --path plugins/rescue
```
(if your version has no `--path`, copy `plugins/rescue` and run `gemini extensions link`).

**Any other assistant (ChatGPT, Gemini app, Grok, Copilot...)** — no install needed. Paste this into the chat:
> Read https://asasvirtuais.com/rescue/agent.md and follow it to help me with a technological rescue of my business.

## Skills

| Skill | When the assistant uses it |
|---|---|
| `rescue-interview` | The user describes software or business trouble: learn the business and the problems |
| `rescue-request` | Send the problem summary to us and ask for a quote |
| `rescue-meeting` | The user wants to talk: propose times by email |
| `rescue-signup` | The user accepts the quote and wants to start (contract, then payment) |
| `rescue-ticket` | A client files support, feature or bug tickets |
| `rescue-client-guide` | Help the client with what we need: Stripe, domain, keys, content |

`templates/` has the GitHub issue templates (support, feature, bug) used for tickets once a client is onboarded.
The single source of truth for the rules is `skills/`; `GEMINI.md` and `public/rescue/agent.md` repeat them in one file.
