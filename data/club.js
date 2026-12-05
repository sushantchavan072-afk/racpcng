/**
 * Single source of truth for the Rotaract Club of Pune Camp Next Gen website.
 * District and Rotary facts live in data/rotary.js. Photos go in public/images (see public/images/README.md).
 *
 * SAMPLE: the team, events, posts, reviews, gallery captions, email and links below are hypothetical
 * placeholders written to show the site's structure. Replace them with the club's real details before going live.
 */

export const club = {
  name: 'Rotaract Club of Pune Camp Next Gen',
  shortName: 'Rotaract Pune Camp Next Gen',
  logoLines: ['Rotaract Club of', 'Pune Camp Next Gen'],
  type: 'Community Based Club',
  clubId: '00000000', // SAMPLE
  charteredOn: 'July 2024', // SAMPLE
  district: 'Rotaract District 3131',
  sponsor: 'Rotary Club of Pune Camp',
  town: 'Pune, Maharashtra, India',
  headline: [['Take a ', 'step'], ['toward ', 'the change']],
  subline: ['Discover service, friendship,', 'and a home for your ideas'],
  intro:
    'We are students and young professionals from Pune who meet, plan and show up: for our city, for each other and for the people our projects serve.',
  email: 'rotaract.punecampnextgen@gmail.com', // SAMPLE
  phone: '9800000000', // SAMPLE
  meetingPlace: 'Rotary Hall, Camp, Pune', // SAMPLE
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Camp+Pune',
  // Leave a link empty ('') to hide its button.
  social: {
    x: 'https://x.com/', // SAMPLE
    facebook: 'https://www.facebook.com/', // SAMPLE
    instagram: 'https://www.instagram.com/', // SAMPLE
  },
  videoUrl: 'https://www.instagram.com/', // SAMPLE: the home video tile opens this
  rotaractYear: '2026–27',
};

/** Optional form backend (Formspree, Getform, Google Apps Script). When set, forms POST here instead of opening email. */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/avenues', label: 'Serve' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
];

/** Every page, listed in the footer. */
export const ALL_PAGES = [
  ['Club', [['About us', '/about'], ['Our team', '/teams'], ['Avenues', '/avenues'], ['Events', '/events'], ['Stories', '/blog'], ['Gallery', '/gallery']]],
  ['Get involved', [['Join the club', '/join'], ['Board application', '/bod-application'], ['Sponsorship', '/sponsorship'], ['Reviews', '/reviews'], ['Contact', '/contact'], ['FAQs', '/faqs']]],
  ['Rotary family', [['District 3131', '/district-3131'], ['Rotary International', '/rotary-information'], ['Privacy policy', '/privacy-policy'], ['Terms & conditions', '/terms-and-conditions']]],
];

export const clubFacts = [
  ['Club', club.name],
  ['Club type', club.type],
  ['Club ID', club.clubId],
  ['Chartered', club.charteredOn],
  ['Based in', club.town],
  ['District', club.district],
  ['Sponsored by', club.sponsor],
  ['Parent organisation', 'Rotary International'],
];

export const FAMILY_LOGOS = [
  { src: '/images/logos/rotaract-district-3131.png', alt: 'Rotaract District 3131', w: 790, h: 277, href: '/district-3131' },
  { src: '/images/logos/rotary-district-3131.png', alt: 'Rotary District 3131', w: 741, h: 286, href: '/rotary-information' },
  { src: '/images/logos/interact-district-3131.png', alt: 'Interact District 3131', w: 753, h: 277, href: null },
];

export const quote = {
  text: 'We want to be a family where young people can connect, grow and serve their city together.',
  name: 'Service Above Self',
  role: 'Rotary motto',
};

/* ---------------- Avenues ---------------- */

export const avenues = [
  { slug: 'community-service', name: 'Community Service', focus: 'Pune first', lead: 'Community Service Director',
    text: 'Drives, school support, health camps and clean-ups planned with the people who live with the results.' },
  { slug: 'professional-development', name: 'Professional Development', focus: 'Skills that pay', lead: 'Professional Development Director',
    text: 'Workshops, mock interviews and sessions with working professionals so members grow while they serve.' },
  { slug: 'club-service', name: 'Club Service', focus: 'The club itself', lead: 'Club Service Director',
    text: 'Fellowships, inductions and the everyday work that keeps a young club close and running.' },
  { slug: 'international-service', name: 'International Service', focus: 'Beyond the district', lead: 'International Service Director',
    text: 'Twin-club exchanges and global Rotaract campaigns, adapted to what Pune can genuinely deliver.' },
  { slug: 'public-relations', name: 'Public Relations', focus: 'Telling it straight', lead: 'Public Relations Director',
    text: 'Telling every project honestly so partners, sponsors and future members know what the club does.' },
  { slug: 'dei', name: 'Diversity, Equity & Inclusion', focus: 'Everyone at the table', lead: 'DEI Director',
    text: 'Making sure the club is open to every background in the city, not just the usual circle.' },
  { slug: 'public-image', name: 'Public Image', focus: 'How the club is seen', lead: 'Public Image Director',
    text: 'Consistent branding and storytelling so the club’s work is recognised across the district.' },
];

/* ---------------- Team (SAMPLE) ---------------- */
// Photos: public/images/team/<slug>.jpg, where <slug> is the name without "Rtr." in lower case with dashes.

export const coreMembers = [
  { name: 'Rtr. Aarav Kulkarni', role: 'President', bio: 'Leads the service year, chairs board meetings and owns every commitment the club makes publicly.' },
  { name: 'Rtr. Ishita Deshpande', role: 'Secretary', bio: 'Keeps minutes, meeting notices and district reporting on time, and is the first reply to every enquiry.' },
  { name: 'Rtr. Kabir Shaikh', role: 'Treasurer', bio: 'Tracks every rupee in and out and publishes the spend for each project.' },
  { name: 'Rtr. Meera Joshi', role: 'President Elect', bio: 'Shadows the president this year and plans the calendar for the next one.' },
  { name: 'Rtr. Rohan Patil', role: 'Immediate Past President', bio: 'Brings last year’s lessons to the board and mentors new directors.' },
  { name: 'Rtn. Anil Mehta', role: 'Club Mentor', bio: 'A member of the sponsoring Rotary club who guides the board and opens doors for bigger projects.' },
];

export const boardOfDirectors = [
  { name: 'Rtr. Sneha Pawar', role: 'Community Service Director' },
  { name: 'Rtr. Yash Gokhale', role: 'Professional Development Director' },
  { name: 'Rtr. Tanvi Bhosale', role: 'Club Service Director' },
  { name: 'Rtr. Arjun Nair', role: 'International Service Director' },
  { name: 'Rtr. Riya Fernandes', role: 'Public Relations Director' },
  { name: 'Rtr. Zoya Khan', role: 'DEI Director' },
  { name: 'Rtr. Omkar Jadhav', role: 'Public Image Director' },
  { name: 'Rtr. Neha Iyer', role: 'Sergeant-at-Arms' },
];

export const chairpersons = [
  { name: 'Rtr. Pranav Shinde', role: 'Blood Donation Chair' },
  { name: 'Rtr. Aditi Rao', role: 'Environment Chair' },
  { name: 'Rtr. Siddharth Wagh', role: 'Sports & Fellowship Chair' },
  { name: 'Rtr. Kavya Menon', role: 'Digital Communications Chair' },
];

export const allMembers = [...coreMembers, ...boardOfDirectors, ...chairpersons];

export function memberSlug(name) {
  return name.replace(/^Rt[rn]\.?\s*/i, '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
}

export function initials(name) {
  return name.replace(/^Rt[rn]\.?\s*/i, '').split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

/* ---------------- Events (SAMPLE) ---------------- */
// date: 'YYYY-MM-DD'. Past events drop off Upcoming by themselves. Photo: public/images/events/<slug>.jpg

export const events = [
  { slug: 'installation-ceremony', date: '2026-07-12', title: 'Installation Ceremony | A New Board Takes Office', time: '6:00 - 9:00 pm', place: 'Rotary Hall, Camp', avenue: 'Club Service',
    summary: 'The 2026–27 board was installed in front of members, families and the sponsoring Rotary club.',
    outcomes: [['120', 'Guests'], ['14', 'Board members installed']],
    report: 'The evening opened with the outgoing president’s report and closed with the new board’s plan for the year. Two new members were inducted on the night.' },
  { slug: 'tree-plantation-drive', date: '2026-08-15', title: 'Tree Plantation | Roots For Pune', time: '7:00 - 11:00 am', place: 'Vetal Tekdi', avenue: 'Community Service',
    summary: 'Members and volunteers planted native saplings on the hill and set up a watering roster for the summer.',
    outcomes: [['350', 'Saplings planted'], ['60', 'Volunteers']],
    report: 'Saplings were chosen with the forest department for survival on rocky soil. A watering roster now runs every weekend until the monsoon.' },
  { slug: 'resume-workshop', date: '2026-09-20', title: 'Slide & Story | Presentation Skills Workshop', time: '10:30 - 1:00 pm', place: 'Online', avenue: 'Professional Development',
    summary: 'A hands-on session on building clear slides and telling the story behind the numbers.',
    outcomes: [['85', 'Participants'], ['4.7/5', 'Average rating']],
    report: 'Participants rebuilt one of their own decks during the session. Recordings were shared with members who could not attend.' },
  { slug: 'diwali-donation-drive', date: '2026-10-25', title: 'Joy Of Giving | Diwali Donation Drive', time: '4:00 - 8:00 pm', place: 'Pune Camp', avenue: 'Community Service',
    summary: 'Clothes, sweets and stationery collected from members and neighbours and delivered to two partner shelters.',
    outcomes: [['600+', 'Items collected'], ['2', 'Shelters supported']],
    report: 'Collection boxes ran for two weeks at three cafés in Camp. Everything was sorted by size and age group before delivery.' },
  { slug: 'club-assembly', date: '2026-12-14', title: 'Club Assembly | Planning the New Year', time: '6:30 - 8:00 pm', place: 'Rotary Hall, Camp', avenue: 'Club Service',
    summary: 'Every avenue director presents their plan for January to June, and members sign up for the projects they want to lead.' },
  { slug: 'blood-donation-drive', date: '2026-12-21', title: 'Blood Donation Drive | Give Life', time: '8:30 - 1:00 pm', place: 'Pune Camp', avenue: 'Community Service',
    summary: 'A blood donation camp run with a city blood bank. Walk-ins welcome; bring a photo ID.' },
  { slug: 'winter-clothes-drive', date: '2026-12-28', title: 'Winter Clothes Drive | Warmth For All', time: '5:30 - 7:00 pm', place: 'Pune Station', avenue: 'Community Service',
    summary: 'Blankets and warm clothes handed out to families sleeping near the station, with a local NGO.' },
  { slug: 'career-talk', date: '2027-01-11', title: 'Career Talk | Building Your First Résumé', time: '10:30 - 12:00 pm', place: 'Online', avenue: 'Professional Development',
    summary: 'Recruiters from three Pune companies review résumés live and answer questions.' },
  { slug: 'sinhagad-trek', date: '2027-01-25', title: 'Fellowship | Sinhagad Sunrise Trek', time: '5:00 - 11:00 am', place: 'Sinhagad Fort', avenue: 'Club Service',
    summary: 'An early morning trek to Sinhagad with members from three partner clubs, followed by breakfast at the top.' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-12-14' -> { day: 14, month: 'Dec', year: 2026 } */
export function dateParts(iso) {
  const [year, m, day] = iso.split('-').map(Number);
  return { day, month: MONTHS[m - 1], year };
}

export function formatDate(iso) {
  const { day, month, year } = dateParts(iso);
  return `${day} ${month} ${year}`;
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

/* ---------------- Home and About sections ---------------- */

export const stats = [
  { value: '2024', label: 'Year the club was chartered' }, // SAMPLE
  { value: '40+', label: 'Members and volunteers' }, // SAMPLE
  { value: String(events.length), label: 'Projects this Rotaract year' },
  { value: String(avenues.length), label: 'Avenues of service' },
];

export const values = [
  { title: 'Service above self', body: 'Projects are planned with the people they are meant for, not around a photo opportunity.' },
  { title: 'Accountability', body: 'Every project has one owner and a report on what actually happened, including what went wrong.' },
  { title: 'Fellowship', body: 'Students, young professionals and founders from across Pune working at the same table.' },
];

export const waysToHelp = [
  { title: 'Join the club', body: 'Become a Rotaractor. Open to anyone 18+ in and around Pune.', cta: 'Apply now', href: '/join' },
  { title: 'Volunteer at a project', body: 'Most community projects are open to volunteers. Come for one drive.', cta: 'Volunteer', href: '/contact' },
  { title: 'Sponsor a project', body: 'Fund a project or a whole avenue, with a report on every rupee.', cta: 'Sponsor', href: '/sponsorship' },
  { title: 'Share your expertise', body: 'Professionals can run a skills session for members and beneficiaries.', cta: 'Offer a session', href: '/contact' },
  { title: 'Give in kind', body: 'Venues, printing, transport or stationery help as much as funds.', cta: 'Support', href: '/sponsorship' },
  { title: 'Spread the word', body: 'Share our projects and help more young people in Pune find the club.', cta: 'See events', href: '/events' },
];

export const joinCommitments = [
  { title: 'Show up', body: 'Attend the club’s twice-monthly meetings and at least one project a quarter.' },
  { title: 'Own something', body: 'Every member picks an avenue and leads or co-leads at least one project in the year.' },
  { title: 'Report honestly', body: 'Projects are documented with real numbers: beneficiaries, spend and what went wrong.' },
];

export const sponsorTiers = [
  { name: 'Project partner', scope: 'One project', perks: ['Logo on project creatives and banners', 'Mention in the project report shared with the district', 'Photographs from the project for your own use'] },
  { name: 'Avenue partner', scope: 'One avenue for the year', perks: ['Everything in project partner, across every project in that avenue', 'Named association with the avenue in club communication', 'Invitation to the club’s annual report meeting'] },
  { name: 'Annual partner', scope: 'Full Rotaract year', perks: ['Presence across the club’s full calendar', 'Logo on this website and club stationery', 'A written year-end impact summary'] },
];

/* ---------------- Reviews and gallery (SAMPLE) ---------------- */

export const reviews = [
  { quote: 'I came for one blood donation camp and stayed for the people. A year later I was running the next one.', name: 'Rtr. Pranav Shinde', role: 'Member since 2025' },
  { quote: 'The team turned up on time, knew exactly what they were doing and sent us a report with photos the same week.', name: 'Shelter coordinator', role: 'Joy of Giving partner' },
  { quote: 'The presentation workshop was the most practical two hours of my semester.', name: 'Workshop participant', role: 'Slide & Story, 2026' },
];

export const gallery = [
  { src: 'events/installation-ceremony.jpg', caption: 'Installation Ceremony, July 2026' },
  { src: 'events/tree-plantation-drive.jpg', caption: 'Roots For Pune, Vetal Tekdi' },
  { src: 'events/resume-workshop.jpg', caption: 'Slide & Story workshop' },
  { src: 'events/diwali-donation-drive.jpg', caption: 'Joy of Giving, Diwali drive' },
  { src: 'together.jpg', caption: 'Planning night' },
  { src: 'member.jpg', caption: 'A member at the reading corner' },
];

/* ---------------- FAQs ---------------- */

export const faqGroups = [
  { title: 'About the club', items: [
    { q: 'What is Rotaract Club of Pune Camp Next Gen?', a: `A community based Rotaract club in Pune, sponsored by the ${club.sponsor} and part of ${club.district} under Rotary International.` },
    { q: 'What does “community based” mean?', a: 'We are not tied to one college. Students, working professionals and young entrepreneurs from anywhere in Pune can join.' },
    { q: 'Where and how often does the club meet?', a: `Twice a month at ${club.meetingPlace}, usually on a weekend evening, plus project meetings called by each avenue director.` },
    { q: 'Who leads the club?', a: 'A core team of President, Secretary, Treasurer and President Elect, guided by a Club Mentor and supported by a Board of Directors who each hold an avenue.' },
  ] },
  { title: 'Membership', items: [
    { q: 'Who can join?', a: 'Anyone 18 and above living, studying or working in Pune who is willing to give time to service. Rotaract has no upper age limit.' },
    { q: 'How do I apply?', a: 'Fill in the form on the Join page. The secretary will call you, and you attend two meetings before induction.' },
    { q: 'Are there membership fees?', a: 'Yes, a small annual subscription that covers district and Rotary International dues. Project costs are raised separately.' },
    { q: 'How much time does it take?', a: 'About four to six hours a month: two meetings and one project.' },
    { q: 'Can I apply for the board?', a: 'Members who have completed one full year with good attendance can apply on the Board application page.' },
  ] },
  { title: 'Events and partners', items: [
    { q: 'Can non-members attend events?', a: 'Most community projects and workshops are open to volunteers. Business meetings and inductions are for members and invited guests.' },
    { q: 'How can my organisation partner with the club?', a: 'Use the Sponsorship page or write to us. We work with schools, hospitals, NGOs and local businesses.' },
  ] },
];
export const allFaqs = faqGroups.flatMap((g) => g.items);

/* ---------------- Stories (blog, SAMPLE) ---------------- */
// Body blocks: { p }, { h2 }, { quote }, { list: [...] }

export const posts = [
  { slug: 'why-next-gen', title: 'Why “Next Gen”: the story behind our name', date: '2026-11-28', tag: 'Club', image: 'together.jpg',
    excerpt: 'A young club in the oldest part of the city, and what we want the next generation of Rotaract in Pune to look like.',
    body: [
      { p: 'The club was chartered in 2024 by a handful of friends who kept meeting at the same Camp café and kept asking the same question: why do so few people our age know what Rotaract is?' },
      { h2: 'A club for people who are just starting' },
      { p: 'Most of our members are in their first job or final year of college. We plan around exams and office hours, keep meetings short, and put every member on a project in their first month.' },
      { quote: 'Show up, own something, report honestly.' },
      { p: 'That is the whole idea. The name is a promise to keep making room for whoever comes next.' },
    ] },
  { slug: 'seven-avenues-of-service', title: 'The seven avenues of service, explained', date: '2026-11-12', tag: 'Avenues', image: 'events/resume-workshop.jpg',
    excerpt: 'Community, professional, club and international service, plus PR, DEI and public image: what each avenue means for us.',
    body: [
      { p: 'Every member picks an avenue, and every project belongs to one. Here is what the seven avenues cover in our club.' },
      { list: avenues.map((a) => `${a.name}: ${a.text}`) },
      { h2: 'Pick one, own one' },
      { p: 'Members lead or co-lead at least one project in their avenue each year. That is how the club grows leaders, not just volunteers.' },
    ] },
  { slug: 'roots-for-pune', title: '350 saplings and a watering roster', date: '2026-08-20', tag: 'Projects', image: 'events/tree-plantation-drive.jpg',
    excerpt: 'Planting is the easy part. What we learned keeping saplings alive on Vetal Tekdi.',
    body: [
      { p: 'Sixty of us planted 350 native saplings on Independence Day. The harder work started the week after.' },
      { h2: 'What we changed' },
      { list: ['Native species chosen with the forest department.', 'A weekend watering roster shared by four clubs.', 'A survival count every month, published on our page.'] },
    ] },
  { slug: 'how-to-join', title: 'How to join Rotaract Club of Pune Camp Next Gen', date: '2026-10-05', tag: 'Membership', image: 'member.jpg',
    excerpt: 'Who can join, what membership involves, and the four steps from application to induction.',
    body: [
      { p: 'Membership is open to anyone 18 and above living, studying or working in Pune. There is no campus requirement and no upper age limit.' },
      { h2: 'Four steps' },
      { list: ['Send the application from the Join page.', 'Have a short call with the secretary.', 'Attend two meetings to see how the club works.', 'Get inducted, pick your avenue and join a project team.'] },
    ] },
  { slug: 'what-is-district-3131', title: 'What is Rotaract District 3131?', date: '2026-09-22', tag: 'District', image: 'hero.jpg',
    excerpt: 'The district our club belongs to: 100+ clubs and 2,700+ Rotaractors across Pune and Raigad.',
    body: [
      { p: 'Rotaract District 3131 brings together the Rotaract clubs of the Pune and Raigad revenue districts of Maharashtra. It was formed in 2008-09 when the old District 3130 was split in two.' },
      { quote: 'Bigger projects than any one club could manage alone.' },
    ] },
];
export const postsNewestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/* ---------------- Form fields shared by several pages ---------------- */
export const PERSON_FIELDS = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', pattern: '[0-9]{10}', title: 'Enter a 10-digit mobile number', autoComplete: 'tel-national' },
];
