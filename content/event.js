// Tonight's event, at the top of the home page where the curtain opens: its name and hours in place
// of "Open now", "Join us" on the booking button, and OpenTable's description of it underneath when
// there is one. It shows through its night (the night runs until 4 AM) and then the page goes back
// to "Open now" by itself, rebuilt or not. Set `on` to false to take it down early.
export const event = {
  on: true,
  date: '2026-12-31',
  name: 'New Year’s Eve',
  when: 'Tonight · 5 PM – 2 AM',
  // OpenTable's description of the event, as it reads there, a paragraph at a time: the first one
  // is the headline. Left empty, the page leaves the section out.
  description: [
    'Spend the last night of 2026 with us.',
    'From 5 PM – 10 PM, we’re serving our dinner menu. From 10 PM until close, passed bites make their way around the room, the band plays, and at midnight we raise a glass to 2027.',
    'Champagne is included with every reservation. Cocktails are à la carte.',
  ],
  cta: 'Join us',
};
