# In Loving Memory — Engineer Samuel Abiodun Idowu, MNSE

The memorial website for Engr. Samuel Abiodun Idowu (30 October 1943 – 30 September 2026), built as a full-stack **Next.js 16** app with **MongoDB**.

- **Home**, **Life & Memories**, **Tributes** and **Legacy** pages, with the v2 "Dawn" design.
- Visitors can **light a candle**, **hold a memory** and **share a tribute** (with an optional photo). Everything is saved in MongoDB.
- Every shared tribute waits for review. The family **publishes or declines** each one in a password-protected **admin dashboard** at `/admin`.
- Sign-in is **email + password only**. Passwords are hashed with bcrypt and sessions are stored in MongoDB. There is no third-party auth service.

---

## 1. Requirements

- **Node.js 20.9+** (22 LTS recommended)
- **MongoDB 6+**: run it locally with Docker (below), or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.

## 2. Set up

```bash
npm install
cp .env.example .env.local     # then edit .env.local
```

In `.env.local`:

| Variable | What it is |
| --- | --- |
| `MONGODB_URI` | Your MongoDB connection string |
| `AUTH_SECRET` | 32+ random characters for signing session cookies. Generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The first admin account, created by `npm run seed` (password: 10+ characters) |
| `NEXT_PUBLIC_SITE_URL` | The public address of the site (used for link previews) |

If you don't have MongoDB yet, start one with Docker:

```bash
docker compose up -d
```

## 3. Load the tributes and create the admin

```bash
npm run seed
```

This loads the family's 23 tributes as **published** and creates the admin from `.env.local`. Rerunning it refreshes the family tributes that haven't been edited in the admin dashboard and preserves admin edits and visitor tributes.

## 4. Run

```bash
npm run dev          # development  → http://localhost:3000
npm run build        # production build
npm start            # serve the production build
```

Admin: **http://localhost:3000/admin**

## 5. Managing admins

```bash
npm run create-admin -- --email tolu@example.com --name "Tolu Idowu"
```

The script asks for the password, and hides it as you type. Running it for an existing email **resets that password** and signs the person out on every device.

## 6. Checks

```bash
npm test            # validation, sessions, passwords, uploads, seed data
npm run lint
npm run typecheck
```

---

## How it's built

```
src/
├── app/
│   ├── (site)/            Public pages (/, /life, /tributes, /legacy) + shared memorial layout
│   ├── admin/             Sign-in page, moderation dashboard, server actions
│   ├── api/
│   │   ├── candles/               GET totals · POST light a candle
│   │   ├── tributes/              POST share a tribute (multipart, optional photo)
│   │   ├── tributes/[id]/hold/    POST "Hold this memory"
│   │   └── media/[id]/            GET a photo (public once its tribute is published)
│   └── layout.tsx         Fonts, metadata, theme
├── components/            UI, grouped by page (home, life, tributes, legacy, candles, admin)
├── content/               All site wording, the timeline, values, photos and the seed tributes
├── lib/
│   ├── auth/              Password hashing, signed session token, DB sessions, data access layer
│   ├── models/            Mongoose models: Tribute, Candle, User, Session, RateLimit
│   ├── data.ts            Server-side queries
│   ├── media.ts           Photo storage in MongoDB GridFS
│   ├── rate-limit.ts      MongoDB-backed rate limiting
│   └── validation.ts      Zod schemas shared by the browser and the server
├── proxy.ts               Fast redirect of signed-out visitors away from /admin
└── styles/                The v2 design (base + "Dawn" theme + app additions)
```

### Security
- **Passwords** are hashed with bcrypt (cost 12). Unknown emails take the same time to check as real ones, so the response doesn't reveal which addresses have accounts.
- **Sessions** are stored in MongoDB and expire automatically after 7 days. The browser holds only a signed, `httpOnly`, `SameSite=Lax` cookie with the session id. Signing out deletes the session on the server.
- **Two layers of protection for admin:**
  - `proxy.ts` checks the cookie on every `/admin` request.
  - Every admin page and action also confirms the session in the database (`lib/auth/dal.ts`).
- **Rate limits** (stored in MongoDB, so they work across servers):
  - sign-in: 6 tries per email and 20 per IP, every 15 minutes
  - tributes: 5 per hour
  - candles: 20 per hour
  - "Hold this memory": once per tribute per visitor per day
- **Uploads:**
  - The image type is checked from the file's actual bytes, not its name.
  - Only JPG, PNG, WebP and GIF are accepted, up to 5 MB.
  - Photos stay private until the admin publishes the tribute.
- **Other protections:**
  - Visitor emails are never sent to the public site.
  - The public API refuses requests from other websites.
  - The tribute form has a hidden "honeypot" field that catches spam bots.
  - Admin pages carry `noindex`.

### Content
- **Wording, timeline, values, "little things" and photos:** edit the files in `src/content/`.
- **Replacing a placeholder photo:** put the image in `public/images/`, then in `src/content/life.ts` set its `src` in `MOMENTS` and remove `placeholder: true`. Four placeholders remain: Family, Faith · Church, Community · New-Dawn, and Grandfather.
- **Fonts** are served from the app itself, with no requests to Google. They include the characters Yoruba needs (ẹ, ọ, ṣ).

## Deploying

- **Vercel:** import the repo, add the environment variables, deploy. Photos live in MongoDB, so nothing needs a writable disk.
- **A VPS or your own server:** run `npm run build && npm start` behind Nginx or Caddy with HTTPS. Pass the real client IP in `X-Forwarded-For` so rate limiting works.
- **MongoDB Atlas:** allow your host's IP under *Network Access*.
