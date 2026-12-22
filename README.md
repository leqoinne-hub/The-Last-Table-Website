# The Last Table — website

Supper club at 663 N. State St (State & Erie), Chicago · L&A Core Hospitality.

This repository holds three things, all fed by the same content:

1. **The website**: a fast static site with all 11 pages, plus Privacy, Terms and a 404 page, built from the final design. You can preview it, share it, or host it as is.
2. **The Squarespace kit** in `squarespace/`: paste-in code for a Squarespace 7.1 build, including pre-rendered menus generated from the same data.
3. **The design handoff** in `design/handoff/`: the original prototype, spec and logo package, kept unchanged for reference.

**New to the team?** Read [docs/The-Last-Table-Website-Guide.pdf](docs/The-Last-Table-Website-Guide.pdf), a plain-English guide to requesting changes on GitHub. To ask for a change, open an issue and choose **Website change request**.

## Preview it

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing else to install.

```sh
npm run dev          # the whole site, served at http://localhost:8080
npm run dev:public   # exactly what the public gets right now
```

- Add `?launch=open` to any page to see the site as it will look after opening. Until the opening (December 3 at 4 PM CT; `launch` in `content/site.js`) the home page shows the countdown, and then it switches on its own.
- `npm run check` builds both versions and checks every page for broken links, missing alt text, duplicate IDs, a single H1 and structured-data errors.

## Coming soon only

Until launch, the public site is two pages:

- **The coming-soon page**: the logo, "Coming soon" and the waitlist signup. With `showDate: false` under `launch` in `content/site.js`, no date or countdown appears anywhere. Set it to `true` once the opening date is firm, and the countdown and "Doors open…" line come back.
- **The waitlist at [thelasttablechicago.com/waitlist](https://www.thelasttablechicago.com/waitlist)**: first name and email for first word on opening night. Use this address on Instagram, flyers and QR codes.

Both pages share a footer with the address, email, private-events email and Instagram. There is no menu and no link into the rest of the site. The other pages aren't published at all, so they can't be browsed or found in search. Any other address, such as an old `/menus.html` link, lands on the coming-soon page.

Signups from both pages go to `forms.newsletter` in `content/site.js`. Until that's set, they open the guest's email app addressed to info@thelasttablechicago.com.

To publish the full site, set `holding: false` under `launch` in `content/site.js` and push to `main`.

## Change content

Edit the files in `content/`, then run `npm run build`. Every page and the Squarespace kit update together.

| To change… | Edit |
|---|---|
| Hours, address, phone, email, OpenTable/Toast links, form endpoints, launch time, private-dining spaces, the inKind popup (`inkind`) | `content/site.js` |
| This week's soft-opening menu at /menu, its dates and hours (shown on the home page and sent to Google; the hours hide themselves once their last date has passed). Set `on: false` to take it down; the home page then links to the bar menu again | `content/soft-open.js` |
| The DayCap (happy hour at the bar): its menu at /daycap, the home-page section and footer link. Set `on: false` to take it down | `content/daycap.js` |
| Dinner, bar and brunch menus (also the source for the print menus) | `content/menu-data.js` |
| Live music calendar | `content/events.js` (past nights hide themselves) |
| FAQ / house notes | `content/faq.js` |
| Open roles | `content/careers.js` |
| Photos | Save to `src/assets/photos/`; see the README there |
| Menu PDFs, events packet, brand PDF | Save to `src/assets/downloads/`; their links appear once the file exists |
| Page copy | `src/pages/*.mjs` |

Each build ends with a **"Still needed before launch"** list. It reads the content and tells you exactly what is still missing.

## Put it online

- **Netlify** (easiest): connect this repository and it builds itself (`netlify.toml`). Point `thelasttablechicago.com` at it when you're ready.
- **GitHub Pages** (live now): every push to `main` publishes to https://www.thelasttablechicago.com. It's set up under Settings → Pages: Source *GitHub Actions*, Custom domain `www.thelasttablechicago.com`, Enforce HTTPS on.
  - DNS lives in Squarespace (Domains → thelasttablechicago.com → DNS). There are four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and one CNAME, `www` → `leqoinne-hub.github.io`.
  - Leave the Google Workspace records alone; they carry the email.
- **Squarespace**: follow `squarespace/README.md`.

### Forms
Squarespace handles forms natively. On the static site, set `forms.newsletter` and `forms.inquiry` in `content/site.js` to a form service endpoint such as Formspree, Basin or Getform. Until then, the signup and private-dining forms still validate, then open the guest's email app with everything filled in: signups go to info@thelasttablechicago.com and private dining inquiries to events@thelasttablechicago.com.

## Still needed from ownership
The build lists these live. The full list is:

- Phone number · OpenTable link (and widget code, optional) · Toast gift-card link
- Room capacities (fire-marshal numbers) · events packet PDF · dinner, bar and brand PDFs
- Photography (10 slots; `src/assets/photos/README.md` lists the shots) · brunch food menu · food prices
- Live music schedule (the calendar holds sample nights) · open roles (placeholders, confirm with HR)
- Valet and parking details · kitchen closing time · holiday-hours process
- **Approval of the draft policies**: dress code wording · 21+ after 10 PM · $25 no-show fee and 24-hour window · 30-day booking window and 15-minute hold · $50 corkage (two bottles) · no cover for dinner guests · walk-in bar · two-business-day reply on inquiries
- **Counsel review** of the draft Privacy and Terms pages

## Decisions made during the build

These are places where the build departs from, or fills a gap in, the handoff. Each one is easy to reverse.

- **Footer fine print.** The copyright row uses `#8E846F` instead of `#6B5A3E`. The original measures 2.9:1 on the footer background, which fails WCAG AA; the new color measures 5.3:1.
- **Chicago time.** "Tonight" hours and past-event hiding use Chicago time, and the night rolls over at 4 AM. At 1 AM Saturday the site still shows Friday's hours. The handoff used the visitor's own clock.
- **Ready for the public.** Anything still missing degrades gracefully instead of showing a placeholder:
  - The prototype's sample music nights stay off the site; the calendar says "The next lineup is on its way" until real dates are added.
  - Photo slots show a quiet bulb mark until the photo arrives, and the "From the room" grid shows only real photos.
  - Without an OpenTable link, the booking buttons stay hidden and the Reservations panel invites guests to join the list. Without a Toast link, Gift Cards says they go on sale soon.
- **Bar allergen notes.** The bar menus' footer lines, such as "Green Room: milk and egg…", aren't shown, because the prototype doesn't show them. Consider moving allergen lines into section notes so guests see them online.
- **Downloads.** Download links stay hidden until the file exists, so the site never shows a broken link.
- **Email consent.** The consent line ("News and invitations only. Unsubscribe anytime.") also appears under the coming-soon signup, per the launch checklist.
- **New copy.** The Privacy and Terms drafts, the 404 page and the "next lineup is on its way" empty state are new. Please review them.
