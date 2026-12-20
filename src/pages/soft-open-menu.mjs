// This week's soft-open menu at /menu: "First Pours" and "From the Kitchen", with this week's hours and
// the booking button. Built while content/soft-open.js → on is true; Home and the footer link here.
import { html } from '../lib/html.mjs';
import { menuSection } from '../lib/menus.mjs';
import { bookButton, softOpenHours, barMenuHref } from '../lib/components.mjs';
import { softOpen } from '../../content/soft-open.js';

// Splits a group's sections into two columns of about the same height, keeping the reading order
// (left column top to bottom, then the right). One column on phones.
function columns(sections) {
  const weight = (s) => 2 + s.items.reduce((n, it) => n + 1 + (it.desc || '').length / 50, 0) + (s.note || '').length / 80;
  const w = sections.map(weight);
  const total = w.reduce((a, b) => a + b, 0);
  let best = 1, bestGap = Infinity, left = 0;
  for (let k = 1; k < sections.length; k++) {
    left += w[k - 1];
    const gap = Math.abs(total - 2 * left);
    if (gap < bestGap) { bestGap = gap; best = k; }
  }
  return [sections.slice(0, best), sections.slice(best)];
}

export default {
  id: 'menu',
  file: 'menu.html',
  path: 'menu',
  title: 'This Week’s Menu · The Last Table · Supper Club · Chicago',
  description: `The soft-opening menu at The Last Table, State & Erie, Chicago: cocktails, supper-club classics and a short kitchen menu. Open ${softOpen.hours.map((h) => `${h.days} ${h.time}`).join(', ')}.`,
  render(ctx) {
    return html`
<section class="ground-ink">
  <div class="container page-header">
    ${ctx.holding ? html`<a class="page-mark" href="./"><img src="assets/vector/primary/tlt-primary-linen-transparent.svg" alt="The Last Table — home" width="1526" height="432"></a>` : ''}
    <p class="kicker">Soft opening</p>
    <h1 class="h1">This week’s menu.</h1>
    <p class="lede">${softOpen.tagline}</p>
    <div class="soft-open-head">
      ${softOpenHours(ctx)}
      <div class="soft-open-head__book">${bookButton(ctx, 'Book your reservations')}<a class="btn btn--ghost" href="${barMenuHref(ctx)}">See the full bar menu</a></div>
    </div>
  </div>
  <div class="container menus-body">
    ${softOpen.menu.map((g) => html`<div class="tlt-group">
      <div class="tlt-group-head"><p class="tlt-group-kicker">${g.kicker}</p><h2 class="tlt-group-title tlt-group-title--lg">${g.title}</h2></div>
      <div class="tlt-sections">${columns(g.sections).map((col) => html`<div class="tlt-col">${col.map((s) => menuSection(s, 3))}</div>`)}</div>
      ${g.note ? html`<p class="tlt-section-note soft-open-note">${g.note}</p>` : ''}
      ${g.more ? html`<p class="soft-open-more"><a class="link-cta link-cta--brass" href="${barMenuHref(ctx)}">${g.more}</a></p>` : ''}
    </div>`)}
    <div class="menus-foot"><span>The menu changes through soft opening. Please tell your captain about any allergies.</span></div>
  </div>
</section>`;
  },
};
