// Tonight's event, at the top of the home page where the curtain opens: its name and hours in place
// of "Open now", "Join us" on the booking button, and OpenTable's description of it underneath when
// there is one. It shows through its night (the night runs until 4 AM) and then the page goes back
// to "Open now" by itself, rebuilt or not. Set `on` to false to take it down early.
export const event = {
  on: true,
  date: '2026-12-31',
  name: 'New Year’s Eve',
  when: 'Tonight · 5 PM – 2 AM',
  // OpenTable's description of the event, as it reads there. Left empty, the page leaves it out.
  description: '',
  cta: 'Join us',
};
