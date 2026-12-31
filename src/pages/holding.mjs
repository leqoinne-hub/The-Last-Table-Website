// The public site until launch: the coming-soon page alone, with no menu and no links into the rest
// of the site. Built in place of every other page while content/site.js → launch.holding is true.
import { html } from '../lib/html.mjs';
import { primaryMark, comingSoon, opensStrip, opensOn, bookButton, softOpenHours, barMenuHref, newsletterForm } from '../lib/components.mjs';
import { site } from '../../content/site.js';

// Once the doors are open and the bar photo is in place (src/assets/photos/bar-lineup.webp), the top of
// the page is a stage, revealed when the curtain opens: the photo fills the screen, the logo and
// "Open now" sit in the dark above the glasses, the booking button and the DayCap below them. The
// DayCap's own section and everything else follow underneath.
function stage(ctx, file) {
  const { site, dayCap, photos, event } = ctx;
  const live = event?.live;
  const until = live ? event.date : '';
  const small = file.replace(/(\.\w+)$/, '-1280$1');
  const srcset = ctx.photoNames.includes(small) ? `assets/photos/${small} 1280w, assets/photos/${file} 2400w` : '';
  return html`
<section class="stage">
  <img class="stage__photo" src="assets/photos/${file}"${srcset ? html` srcset="${srcset}" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"` : ''} alt="${photos['bar-lineup'].alt}" width="2400" height="1600" fetchpriority="high" decoding="async">
  <div class="stage__top">
    <h1 class="hero__title stage__mark">${primaryMark(ctx.primarySvg, site.flicker)}</h1>
    ${live
      ? html`<div class="stage__event" data-until="${until}"><p class="hero__soon-title">${event.name}</p><p class="stage__event-when">${event.when}</p></div>
    <p class="hero__soon-title" data-after="${until}" hidden>Open now</p>`
      : html`<p class="hero__soon-title">Open now</p>`}
  </div>
  <div class="stage__bottom">
    ${live && site.reservations.url
      ? html`<a class="btn btn--fill" href="${site.reservations.url}" target="_blank" rel="noopener"><span data-until="${until}">${event.cta}</span><span data-after="${until}" hidden>Book your reservations</span></a>`
      : bookButton(ctx, 'Book your reservations')}
    ${site.reservations.url ? html`<p class="hero__book-note">Reservations through ${site.reservations.provider}</p>` : ''}
    ${dayCap.on ? html`<a class="stage__daycap" href="daycap"><span class="stage__daycap-kicker">Happy hour</span> <span>${dayCap.name} ·</span> <span>${dayCap.days}, ${dayCap.time} at the bar</span></a>` : ''}
  </div>
</section>
${live && event.description?.length ? html`<section class="event-band" data-until="${until}">
  <p class="kicker">Tonight · ${event.name}</p>
  <h2 class="event-band__title">${event.description[0]}</h2>
  ${event.description.slice(1).map((para) => html`<p class="event-band__text">${para}</p>`)}
  <p class="event-band__when">${event.when}</p>
  ${site.reservations.url ? html`<a class="btn btn--fill" href="${site.reservations.url}" target="_blank" rel="noopener">${event.cta}</a>` : ''}
</section>` : ''}
${dayCap.on ? html`<section class="daycap-band">
  <p class="kicker">Happy hour · ${dayCap.where}</p>
  <h2 class="daycap-band__title">${dayCap.name}</h2>
  <p class="daycap-band__tag">${dayCap.tagline}</p>
  <p class="daycap-band__when">${dayCap.days} · ${dayCap.time} · At the bar</p>
  <p class="daycap-band__offer">${dayCap.summary.map((line) => html`<span>${line}</span>`)}</p>
  <a class="btn btn--outline" href="daycap">See the DayCap menu</a>
</section>` : ''}
<section class="hero-more ground-ink">
  <div class="hero__soon">
    ${softOpenHours(ctx)}
    <div class="hero__book">
      ${ctx.softOpen?.on ? html`<a class="btn btn--ghost" href="menu">See the menu</a>
      <a class="btn btn--ghost" href="${barMenuHref(ctx)}">See the full bar menu</a>` : html`<a class="btn btn--ghost" href="${barMenuHref(ctx)}">See the bar menu</a>`}
    </div>
    ${newsletterForm(ctx, 'hero', { list: 'waitlist', done: "You're on the waitlist. First word comes to you." })}
  </div>
</section>`;
}

function render(ctx) {
  const { site } = ctx;
  const file = ctx.photoFiles['bar-lineup'];
  if (file && site.launch.nowOpen) return stage(ctx, file);
  return html`
<section class="hero hero--holding ground-ink">
  <h1 class="hero__title">${primaryMark(ctx.primarySvg, site.flicker)}</h1>
  <div class="hero__soon">${comingSoon(ctx)}</div>
  ${opensStrip(site)}
</section>`;
}

export const holding = {
  id: 'home',
  file: 'index.html',
  holding: true,
  title: `The Last Table — ${site.launch.nowOpen ? 'Now Open' : site.launch.showDate ? `Opening ${site.launch.date}` : 'Opening Soon'} · Supper Club at State & Erie, Chicago`,
  description: site.launch.nowOpen
    ? `A supper club at State & Erie, Chicago, now open. Book your reservations at ${site.reservations.provider}.`
    : `A supper club at State & Erie, Chicago, ${site.launch.showDate ? `opening ${opensOn(site)}` : 'opening soon'}. Join the waitlist for first word.`,
  render,
};

// Served at every other address, so old links and guesses land on the countdown too.
export const holdingMissing = {
  ...holding,
  id: '404',
  file: '404.html',
  noindex: true,
  title: `${site.launch.nowOpen ? 'Now Open' : 'Opening Soon'} · The Last Table · Chicago`,
  description: site.launch.nowOpen ? 'The Last Table, a supper club at State & Erie, Chicago, is now open.'
    : site.launch.showDate ? `The Last Table opens at State & Erie, Chicago, on ${opensOn(site)}.` : 'The Last Table, a supper club at State & Erie, Chicago, is opening soon.',
};
