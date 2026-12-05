/**
 * Single source of truth for the Rotaract Club of Pune Camp Next Gen website.
 * Edit text, events and links here. Photos go in public/images (see public/images/README.md).
 *
 * Anything marked SAMPLE is placeholder content: replace it with the club's real details before going live.
 */

export const club = {
  name: 'Rotaract Club of Pune Camp Next Gen',
  logoLines: ['Rotaract Club of', 'Pune Camp Next Gen'],
  district: 'Rotaract District 3131',
  sponsor: 'Rotary Club of Pune Camp',
  town: 'Pune, Maharashtra, India',
  headline: [['Take a ', 'step'], ['toward ', 'the change']],
  subline: ['Discover service, friendship,', 'and a home for your ideas'],
  intro:
    'We are students and young professionals from Pune who meet, plan and show up: for our city, for each other and for the people our projects serve.',
  // SAMPLE: replace with the club's inbox.
  email: 'rotaract.punecampnextgen@gmail.com',
  meetingPlace: 'Pune Camp, Pune', // SAMPLE
  // Leave a link empty ('') to hide its button.
  social: {
    x: '',
    facebook: '',
    instagram: 'https://www.instagram.com/', // SAMPLE
  },
  // The video tile on the home page opens this link (a reel or YouTube video). Empty hides the play button.
  videoUrl: 'https://www.instagram.com/', // SAMPLE
};

/** Optional form backend (Formspree, Getform, etc.). When set, the join form POSTs here instead of opening email. */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Serve' },
  { href: '/events', label: 'Events' },
];

export const quote = {
  text: 'We want to be a family where young people can connect, grow and serve their city together.',
  name: 'Service Above Self',
  role: 'Rotary motto',
};

/** The seven Rotaract avenues of service, shown on the Serve page. */
export const avenues = [
  { name: 'Community Service', text: 'Drives, school support, health camps and clean-ups planned with the people who live with the results.' },
  { name: 'Professional Development', text: 'Workshops, mock interviews and sessions with working professionals so members grow while they serve.' },
  { name: 'Club Service', text: 'Fellowships, inductions and the everyday work that keeps a young club close and running.' },
  { name: 'International Service', text: 'Twin-club exchanges and global Rotaract campaigns, adapted to what Pune can genuinely deliver.' },
  { name: 'Public Relations', text: 'Telling every project honestly so partners, sponsors and future members know what the club does.' },
  { name: 'Diversity, Equity & Inclusion', text: 'Making sure the club is open to every background in the city, not just the usual circle.' },
  { name: 'Public Image', text: 'Consistent branding and storytelling so the club’s work is recognised across the district.' },
];

/** SAMPLE team: replace names and roles. Photos: public/images/team/<photo>.jpg (initials show until added). */
export const team = [
  { name: 'Club President', role: 'President', photo: 'president' },
  { name: 'Club Secretary', role: 'Secretary', photo: 'secretary' },
  { name: 'Club Treasurer', role: 'Treasurer', photo: 'treasurer' },
  { name: 'Community Service Director', role: 'Director', photo: 'csd' },
];

/**
 * SAMPLE events: replace with the club's calendar. Dates are 'YYYY-MM-DD'.
 * Past events drop off the Upcoming list automatically and show under Past events.
 */
export const events = [
  { date: '2026-12-14', title: 'Club Assembly | Planning the New Year', time: '6:30 - 8:00 pm', place: 'Pune Camp' },
  { date: '2026-12-21', title: 'Blood Donation Drive | Give Life', time: '8:30 - 1:00 pm', place: 'Pune Camp' },
  { date: '2026-12-28', title: 'Winter Clothes Drive | Warmth For All', time: '5:30 - 7:00 pm', place: 'Pune Station' },
  { date: '2027-01-11', title: 'Career Talk | Building Your First Résumé', time: '10:30 - 12:00 pm', place: 'Online' },
  { date: '2027-01-25', title: 'Fellowship | Sinhagad Sunrise Trek', time: '5:00 - 11:00 am', place: 'Sinhagad Fort' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-12-14' -> { day: 14, month: 'Dec', year: 2026 } */
export function dateParts(iso) {
  const [year, m, day] = iso.split('-').map(Number);
  return { day, month: MONTHS[m - 1], year };
}

/** Days end at midnight in Pune (IST), whatever the server's time zone. */
export function isPast(event, now = Date.now()) {
  return new Date(`${event.date}T23:59:59+05:30`).getTime() < now;
}

export function upcomingEvents(now = Date.now()) {
  return events.filter((e) => !isPast(e, now)).sort((a, b) => a.date.localeCompare(b.date));
}

export function pastEvents(now = Date.now()) {
  return events.filter((e) => isPast(e, now)).sort((a, b) => b.date.localeCompare(a.date));
}

export function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}
