// Soft opening: this week's hours and the soft-open menu (from "The Last Table Menu - Tue Dec 15").
// While `on` is true, Home shows these hours under the booking button, its menu button and the footer
// point to /menu, and Google gets these dated hours instead of the regular schedule in site.js.
// Swap the hours and menu here each week; set `on` to false when the full menu and hours take over.
// The hours hide themselves on the site once their last date has passed, until new ones are added.
const I = (name, desc) => ({ name, desc: desc || '', price: '' });
const S = (head, items, note) => ({ head, items, note: note || '' });

export const softOpen = {
  on: true,
  // The heading over the hours: "Holiday hours · New Year’s Eve". Without `hoursTitle` it reads "Soft opening hours".
  hoursTitle: 'Holiday hours',
  dates: 'New Year’s Eve',
  // `dates` are the calendar days each line covers, for Google's opening hours. A closing time
  // earlier than the opening time is the next morning.
  hours: [
    { days: 'Thursday, December 31', time: '5 PM – 2 AM', opens: '17:00', closes: '02:00', dates: ['2026-12-31'] },
  ],
  tagline: 'You’re early. We like that.',
  menu: [
    {
      kicker: 'The bar',
      more: 'See the full bar menu: wine, beer, spirits and after-dinner pours', // links to the full bar menu
      title: 'First Pours',
      sections: [
        S('House Cocktails', [
          I('The Last Table Martini', 'fords gin, chopin potato vodka, dry vermouth, manzanilla, castelvetrano brine'),
          I('State & Erie', 'gin, chamomile honey, lemon, crémant de bourgogne'),
          I('Velvet Sidecar', 'ferrand cognac, dry curaçao, lemon, burnt maple'),
          I('Black Tie Gimlet', 'gin, toasted celery seed and lime cordial'),
          I('Silk Panties', 'coconut-washed gin, strawberry campari, cacao vermouth'),
          I('Encore Margarita', 'reposado tequila, reposado mezcal, alma finca orange, roasted pineapple gomme, lime'),
          I('State After Dark', 'blanco tequila, mezcal, grapefruit oleo, celery-lime cordial, grapefruit soda'),
          I('One More Song', 'brown-butter zacapa xo, house coffee liqueur, espresso, roasted chicory'),
          I('Green Room', 'jamaican rum, white cacao, crème de menthe, peppermint, clarified with vanilla ice cream'),
          I('Last Flight', 'butter-washed bonded bourbon, roasted sweet corn, burnt maple, aromatic bitters'),
        ]),
        S('The Season', [
          I('Room 663', 'rye, cognac, cacao vermouth, bénédictine, two bitters'),
          I('Orchard After Hours', 'calvados, pear eau-de-vie, chamomile honey, lemon, fino'),
          I('Silk & Smoke', 'mezcal, reposado tequila, roasted sweet potato, amontillado, lemon, clarified with milk'),
        ]),
        S('Supper-Club Classics', [
          I('Manhattan', 'rye, sweet vermouth, aromatic bitters'),
          I('Sazerac', 'rye, demerara, peychaud’s, absinthe, lemon'),
          I('Boulevardier', 'bourbon, campari, sweet vermouth'),
          I('Daiquiri', 'white rum, fresh lime, cane sugar'),
          I('Whiskey Sour', 'bonded bourbon, lemon, sugar, egg white'),
          I('Amaretto Sour', 'amaretto, bonded bourbon, lemon, egg white'),
        ], 'Your favorite classic is always welcome.'),
      ],
      note: 'Green Room contains milk and egg. One More Song, Last Flight and Silk & Smoke contain milk. State After Dark contains egg and celery. Whiskey Sour and Amaretto Sour contain egg. Silk Panties contains coconut. Black Tie Gimlet contains celery.',
    },
    {
      kicker: 'The kitchen',
      title: 'From the Kitchen',
      sections: [
        S('Small', [
          I('PB&J', 'chicken liver mousse, chai cherry jam, duck fat brioche'),
          I('Bread Service', 'selection of sourdough, baguette, sweet rolls, lavash, whipped herb garlic butter'),
          I('House Cut Fries', 'house salt & pepper, garlic aioli, Heinz'),
        ]),
        S('Greens', [
          I('Baby Romaine', 'mixed Werp gems, aged parmesan & gouda Caesar, herbs, brioche croutons'),
        ]),
        S('Pasta', [
          I('Lumache', 'oven roasted & sun dried tomatoes, cream, toasted garlic, Calabrian chiles, pecorino romano, basil oil'),
        ]),
        S('Meat', [
          I('Flat Iron 10 oz', 'house salt & pepper blend, shallot herb butter, fresh greens, lemon, olive oil, peppercorn demi'),
          I('Burger', '4 oz patties, American cheese, last sauce, pickled mixed peppers, fresh and fried onions, brioche'),
        ]),
        S('Seafood', [
          I('Salmon', 'calamansi miso, brown butter kohlrabi, chive truffle aioli, micro arugula, crispy leeks'),
        ]),
        S('Sides', [
          I('Mash', 'roasted garlic, crème fraîche, local butter'),
          I('Cipollini Onions', 'demi braised, Madeira, roasted garlic'),
        ]),
      ],
      note: 'Please tell your captain about any allergies.',
    },
  ],
};
