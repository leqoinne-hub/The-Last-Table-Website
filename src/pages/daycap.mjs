// The DayCap at /daycap: happy hour at the bar, from content/daycap.js. Built while dayCap.on is true;
// the home page and the footer link here. Laid out like the printed card: a forest header, then
// The $10 Club beside The $12 Signatures, and Wine & Bubbles beside Beer.
import { html } from '../lib/html.mjs';
import { menuSection } from '../lib/menus.mjs';
import { barMenuHref } from '../lib/components.mjs';
import { dayCap } from '../../content/daycap.js';

export default {
  id: 'daycap',
  file: 'daycap.html',
  path: 'daycap',
  title: 'The DayCap · Happy Hour at the Bar · The Last Table · Chicago',
  description: `The DayCap, happy hour at The Last Table, State & Erie, Chicago: ${dayCap.days.toLowerCase()}, ${dayCap.time}, at the bar. $10 classics, $12 signatures, house wine and beer.`,
  render(ctx) {
    return html`
<section class="daycap-head">
  <div class="container page-header">
    ${ctx.holding ? html`<a class="page-mark" href="./"><img src="assets/vector/primary/tlt-primary-linen-transparent.svg" alt="The Last Table — home" width="1526" height="432"></a>` : ''}
    <p class="kicker">Happy hour · ${dayCap.where}</p>
    <h1 class="h1">${dayCap.name}</h1>
    <p class="lede">${dayCap.tagline}</p>
    <p class="daycap-when">${dayCap.days} · ${dayCap.time} · At the bar</p>
  </div>
</section>
<section class="ground-ink">
  <div class="container menus-body">
    <div class="tlt-sections">${dayCap.sections.map((s) => menuSection(s, 2))}</div>
    <p class="tlt-section-note soft-open-note">${dayCap.note}</p>
    <div class="menus-foot"><span>The DayCap is served at the bar only.</span><span class="menus-foot__links">${ctx.softOpen?.on ? html`<a class="link-cta link-cta--brass" href="menu">This week’s menu</a>` : ''}<a class="link-cta link-cta--brass" href="${barMenuHref(ctx)}">The full bar menu</a></span></div>
  </div>
</section>`;
  },
};
