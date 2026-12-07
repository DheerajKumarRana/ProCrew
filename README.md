# Dheeraj Kumar Rana: freelance portfolio + outreach dashboard

One Next.js project with two parts:

| Part | URL | Where it runs |
|---|---|---|
| **Portfolio**: premium freelance site (Montserrat + Poppins, midnight & champagne-gold) | `/` | Deploy publicly (Vercel) |
| **Outreach dashboard**: sends cold emails automatically, follows up, detects replies & bounces | `/dashboard` | **Your computer only** |
| **Playbook**: how to find brands and turn replies into clients | `/dashboard/playbook` or [PLAYBOOK.md](PLAYBOOK.md) | — |

## 1. First-time setup

```bash
npm install
cp .env.example .env.local     # Windows PowerShell: Copy-Item .env.example .env.local
```

Fill in `.env.local`:

1. **Gmail App Password.** Turn on 2-Step Verification on your Google account, open
   https://myaccount.google.com/apppasswords, create one called "Outreach", and paste the 16 characters into `SMTP_PASS`.
   Put your Gmail address in `SMTP_USER`.
2. **Enable IMAP in Gmail** (Settings → See all settings → Forwarding and POP/IMAP → Enable IMAP). Reply tracking needs it.
3. Set a long `DASHBOARD_PASSWORD`.

## 2. Run it

```bash
npm run build
npm run start          # http://localhost:3000  ·  dashboard at http://localhost:3000/dashboard
```

(`npm run dev` works too, for editing.)

**Automation runs while this server is running.** Every minute it checks whether an email is due, and every 10 minutes it reads
your inbox for replies. Leave the terminal open during your sending window. To have it start with Windows, add a Task
Scheduler task that runs `npm run start` in this folder at logon.

## 3. Using the dashboard

1. **Settings → Test connection** to confirm sending and inbox access work.
2. **Email templates → Send me a test** to see exactly what brands will receive. Edit the 3-step sequence if you like.
3. **Leads → Add lead** (or import a CSV). Write a specific **personal note** for each brand; it becomes the first line of the email.
4. Queue the leads, then turn **Automation on** in Overview.

What happens automatically:

- The first email goes out during your sending window (default Mon–Fri, 10:00–18:00 IST), at most `dailyLimit` per day (default 20), with a random 6–14 minute gap between emails.
- Follow-up 1 goes out 3 days later and follow-up 2 five days after that, as replies in the same thread.
- **Any reply stops the sequence.** The lead is marked *Replied* and shows up in Overview with a snippet. Replies like "no", "not interested" or "unsubscribe" are marked *Not interested* and never emailed again.
- Bounces are detected and marked; out-of-office replies are logged without stopping the sequence.
- Contact-form enquiries from your website show up as *Inbound enquiry* leads.

Your data lives in `data/outreach.db` (SQLite, git-ignored). Back it up by copying that file.

## 4. Deploy the portfolio (Vercel)

1. Push this folder to a GitHub repo and import it in Vercel.
2. Add environment variables: `SMTP_USER`, `SMTP_PASS`, `SENDER_NAME`, `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_BOOKING_URL`, `OWNER_EMAIL`).
3. **Don't set `OUTREACH_ENABLED` on Vercel.** The dashboard then returns 404 publicly, and the contact form simply emails you.

## Editing content

All portfolio copy (services, projects, stats, FAQ, contact details) is in [src/content/profile.ts](src/content/profile.ts).
