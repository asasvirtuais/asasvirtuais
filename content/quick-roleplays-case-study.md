## Software engineering

**The architecture from the first night is the one in production.** Four tables (`characters`, `sessions`, `messages` and `scenes`) carried the whole product through 23 schema changes. Each table is its own package with its own schema, providers and middleware, and each feature has its own component directory, so adding or removing a feature touched a known set of files.

**Half the code was thrown away without a rewrite.** About 17,700 lines were written over 141 commits and nearly 10,000 of them were deleted while the product was being calibrated. The MVP ended at about 5,300 lines of application code and 1,500 lines of tests.

**The generation layer was replaced five times.** Text and image generation moved through five providers. Generation runs in server actions, separate from the forms that save its results, so each swap stayed in that layer and in Settings. I almost gave up when 30% of my budget ($5) went to the wrong AI gateway provider.

**Billing went in at the end.** User authentication and credits sold through Mercado Pago (Pix and card) were added in about an hour.

## Product engineering

**The product was discovered in production.** Every feature was deployed, used, then kept, reshaped or cut, often within the hour. What came out of that process is a character chat with film direction. The user directs the scene: chooses who speaks next, gives the model notes that stay out of the conversation, keeps a character's speech, action and thought apart like a screenplay, goes back to an earlier line to take it elsewhere, and turns any moment into an illustrated frame. Nobody planned it in that form on day one.

**Most of the code was written by OpenAI's Astra.** It removed working features on its own 16 times in five days, with typechecks and tests passing every time, and each of those features had to be restored.

**The business model was decided in production too.** The first checkout sold weekly subscriptions alongside credit packs. The same morning, subscriptions were dropped and the app shipped selling credit packs only.

## The result

On the fifth day the product did what I wanted it to do, and it was ready to take users and payments: accounts, a free tier, credit packs, Pix and card. Everything after that was hosting and launch patches.

There's a lot of noise right now about whether AI can build real products. This is the second production app we've built on asasvirtuais in a matter of days.
