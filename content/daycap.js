// The DayCap: happy hour at the bar (from "TLT DayCap Menu 5x7"). While `on` is true, the home page
// announces it and links to its menu at /daycap, and the footer links there too. Set `on` to false to
// take it down. Prices in a section's heading cover every drink in it; wine and beer carry their own.
const D = (name, desc, price) => ({ name, desc: desc || '', price: price || '' });

export const dayCap = {
  on: true,
  name: 'The DayCap',
  tagline: 'End your day. Begin your evening.',
  days: 'Every night', // every night the restaurant is open
  time: '5 – 6 PM',
  where: 'Bar only',
  // For the home page: what's on offer, from the sections below, one line each.
  summary: ['The $10 Club · The $12 Signatures', 'Wine from $7 · Beer $5'],
  sections: [
    { head: 'The $10 Club', items: [
      D('Daiquiri', 'White rum, fresh lime, cane sugar'),
      D('Manhattan', 'Rye, sweet vermouth, aromatic bitters'),
      D('Whiskey Sour*', 'Bonded bourbon, lemon, sugar, egg white'),
      D('Amaretto Sour*', 'Amaretto, bonded bourbon, lemon, egg white'),
      D('DayCap Martini', 'Gin or vodka, dry vermouth, lemon twist'),
    ] },
    { head: 'The $12 Signatures', items: [
      D('State & Erie', 'Gin, chamomile honey, lemon, Crémant de Bourgogne'),
      D('Black Tie Gimlet', 'Gin, toasted celery seed and lime cordial'),
      D('Encore Margarita', 'Reposado tequila, reposado mezcal, Alma Finca orange, roasted pineapple gomme, lime'),
      D('Velvet Sidecar', 'Ferrand cognac, dry curaçao, lemon, burnt maple'),
    ] },
    { head: 'Wine & Bubbles', items: [
      D('House White', '', '7'),
      D('House Red', '', '7'),
      D('House Sparkling', '', '8'),
      D('House Rosé', '', '10'),
    ] },
    { head: 'Beer', items: [
      D('Miller High Life', '', '5'),
      D('Coors Banquet', '', '5'),
      D('Modelo', '', '5'),
      D('Stella Artois', '', '5'),
      D('Guinness Zero', 'non-alcoholic', '5'),
    ] },
  ],
  note: '*Contains raw egg white. Consuming raw or undercooked eggs may increase your risk of foodborne illness, especially if you have certain medical conditions. Black Tie Gimlet contains celery.',
};
