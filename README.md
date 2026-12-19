# Home Bucks

A maths practice page for Grade 7 (IB MYP Year 2) and Grade 9 (IB MYP Year 4).
Right answers earn pocket money; a parent area behind a PIN tracks what's owed,
runs a payday check and flags signs of getting outside help.

Everything is saved on the phone itself (no accounts, nothing sent anywhere).
Open the page in Safari and use Share → Add to Home Screen.

- `index.html`: the app
- `questions.js`: question generators by topic

## Chores and reminders

Parents add chores under Parent (name, pay, days, optional reminder time). The child ticks a chore
when it's done; it pays once a parent checks it and taps Pay with the PIN.

Reminders are web push notifications sent by a small Cloudflare Worker in `server/` (cron every
minute, D1 database). It stores, per phone: a random id, the push address, the time zone, chore
names, days, times and amounts, and which chores were ticked today. No names of people.

    cd server
    npx wrangler login
    npx wrangler d1 create home-bucks          # put the id in wrangler.toml
    npx wrangler d1 execute home-bucks --remote --file schema.sql
    npx wrangler secret put VAPID_PRIVATE_JWK  # the private key, kept out of git
    npx wrangler deploy                        # then set SERVER in index.html

On iPhone, push only works when Home Bucks is opened from the Home Screen (iOS 16.4 or later).
