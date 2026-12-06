---
name: rescue-request
description: Send a business's technology problems to Asas Virtuais by email and ask for a rescue quote. Use after the rescue interview, when the person agrees to contact Asas Virtuais or asks for a quote.
---

# Request a rescue quote

Follow the rules in `rescue-interview` (consent before sending, no secrets, no invented facts or prices).

## Steps
1. Make sure you have the person's name, the business name and the email we should reply to. Ask only for what is missing.
2. Write the email, in the person's language (we read English and Portuguese):
   - **To:** rescue@asasvirtuais.com
   - **Subject:** `[RESCUE-REQUEST] <business name>`
   - **Body**, in this order:
     ```
     Name:
     Business:
     Country / language:
     Reply-to email:
     Website / repository / app links:

     The business (2-3 lines):

     The technology today:

     What is going wrong:

     What they need:

     Deadline / budget / who decides (if known):

     Sent by: <your assistant name> on behalf of the person, with their approval.
     ```
3. **Show the whole email to the person and ask for approval.** Edit until they say yes.
4. Send it, using the first way that works:
   - an email tool you have (Gmail connector, etc.): send it, or create a draft if sending is not allowed;
   - otherwise give a `mailto:rescue@asasvirtuais.com?subject=...&body=...` link (URL-encoded) or the text ready to paste.
5. Tell the person what happens next: we read it, usually reply by email within one business day with a quote (or
   questions), and meet only if it helps. Offer `rescue-meeting` if they prefer a conversation.
