// The Last Table — site facts. One source for the website, the Squarespace kit and the structured data.
// `null` means "still needed from ownership": the build lists every one of them when it runs.

export const site = {
  name: 'The Last Table',
  descriptor: 'Supper Club · Chicago',
  url: 'https://www.thelasttablechicago.com', // overridden by the SITE_URL env var (e.g. a staging preview)
  email: 'info@thelasttablechicago.com',
  eventsEmail: 'events@thelasttablechicago.com', // private dining inquiries and event questions
  phone: null, // e.g. '(312) 555-0100'; shows on Hours & Contact and in the structured data
  instagram: { handle: 'thelasttablechicago', url: 'https://instagram.com/thelasttablechicago' },

  address: {
    street: '663 N. State St',
    streetLong: '663 N. State Street',
    city: 'Chicago',
    region: 'IL',
    postal: '60654',
    cross: 'State & Erie',
    maps: 'https://maps.google.com/?q=663+N+State+St+Chicago+IL+60654',
    mapEmbed: 'https://maps.google.com/maps?q=663%20N%20State%20St%2C%20Chicago%2C%20IL%2060654&z=16&output=embed',
  },

  owner: 'L&A Core Hospitality',
  // Signed on Our Story and listed on the Press fact sheet, in this order.
  founders: [
    { name: 'LeQoinne Rice', title: 'Co-Founder' },
    { name: 'Azeez Yusuf', title: 'Co-Founder' },
  ],

  // Coming-soon countdown. mode: 'auto' (count down, then open) · 'coming-soon' · 'open'.
  // Preview either state on any page with ?launch=open or ?launch=coming-soon.
  // holding: while true, the public site is the coming-soon page alone (no menu, no links) and
  // every other page stays unpublished. Set it to false to publish the full site.
  // openAt is the exact opening moment in Chicago time (-06:00 in winter, -05:00 in summer); `date` and
  // `time` are how it reads on the site. Change all three together.
  // showDate: false keeps the date off the site entirely: no countdown, no date, just "Opening soon".
  // nowOpen: true turns "Opening soon" into "Open now" (and overrides showDate).
  launch: { mode: 'auto', openAt: '2026-12-03T16:00:00-06:00', date: 'December 3', time: '4 PM', showDate: false, nowOpen: true, holding: true },
  flicker: true,

  // Hours, as shown on the site. `schema` feeds the Google structured data.
  hours: [
    { days: 'Monday – Thursday', time: '4 PM – 2 AM', schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '16:00', closes: '02:00' }] },
    { days: 'Friday – Saturday', time: '4 PM – 4 AM', schema: [{ days: ['Friday', 'Saturday'], opens: '16:00', closes: '04:00' }] },
    { days: 'Sunday', time: 'Jazz brunch 9 AM – 3 PM · Dinner 4 PM – 2 AM', schema: [{ days: ['Sunday'], opens: '09:00', closes: '15:00' }, { days: ['Sunday'], opens: '16:00', closes: '02:00' }] },
  ],
  hoursShort: 'Mon–Thu 4 PM–2 AM · Fri–Sat 4 PM–4 AM · Sun jazz brunch 9 AM–3 PM, dinner 4 PM–2 AM',
  // "Tonight" line, indexed by day of week (0 = Sunday). Read on Chicago time; until 4 AM it is still last night.
  tonight: [
    'Jazz brunch 9 AM – 3 PM · 4 PM – 2 AM',
    '4 PM – 2 AM', '4 PM – 2 AM', '4 PM – 2 AM', '4 PM – 2 AM',
    '4 PM – 4 AM', '4 PM – 4 AM',
  ],

  // Reservations. url: the restaurant's OpenTable page; every "Reserve on OpenTable" button links there,
  // including the one on the coming-soon page. The buttons stay hidden until it's set.
  reservations: {
    provider: 'OpenTable',
    promote: true, // "Book your reservations at OpenTable." on the home page, even before `url` is set
    // The Last Table's booking page on OpenTable (restaurant 1563961). Every booking button links here.
    url: 'https://www.opentable.com/restref/client/?rid=1563961&restref=1563961&lang=en-US&ot_source=Restaurant%20website&ot_campaign=Website%20Reservations',
    widgetHtml: `<script type='text/javascript' src='https://www.opentable.com/widget/reservation/loader?rid=1563961&type=button&theme=standard&color=2&dark=true&iframe=true&domain=com&lang=en-US&newtab=true&ot_source=Restaurant%20website&ot_campaign=Website%20Reservations&logo_pid=99616294&background_pid=99616355&cfe=true'></script>`, // OpenTable's booking widget, shown on the full Reservations page after launch. The home page uses the gold button instead.
  },
  toast: { giftCardUrl: null }, // the Toast gift-card page; both gift-card buttons use it

  // Form endpoints that accept a POST of form fields (Formspree, Basin, Getform…).
  // newsletter: the Google Sheet waitlist's web-app URL (integrations/google-sheets/README.md).
  // Without one, the form opens the guest's email app: the newsletter to `email`, inquiries to `eventsEmail`.
  forms: { newsletter: null, inquiry: null },

  // Files that live in src/assets/downloads/. Links to them stay hidden until the file is there.
  downloads: {
    dinnerMenu: 'tlt-dinner-menu.pdf',
    barMenu: 'tlt-bar-menu.pdf',
    brandIdentity: 'tlt-brand-identity.pdf',
    eventsPacket: 'tlt-events-packet.pdf',
  },

  // Private-dining spaces. Capacities are still needed: use the fire-marshal occupancy numbers.
  spaces: [
    { name: 'Full buyout', seated: null, standing: null, desc: 'The whole room, the bar and the stage. Your menu, your music, your night.' },
    { name: 'Semi-private dining', seated: null, desc: 'A section of the dining room set apart for one long table.' },
    { name: 'After-ten reception', standing: null, desc: 'Cocktails, passed bites and the late set, from ten until close.' },
  ],

  inkind: true, // inKind's popup (dining-credit offers), loaded from inkindscript.com on every page. false removes it.
  curtain: true, // The green velvet curtain that opens over the home page, once per visit. false removes it.
  googleAnalyticsId: null, // e.g. 'G-XXXXXXX'. Add a cookie banner before turning on analytics or ad pixels.
};
