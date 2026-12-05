/**
 * Single source of truth for the Rotaract Club of Pune Camp Next Gen website.
 * District and Rotary facts live in data/rotary.js. Photos go in public/images (see public/images/README.md).
 *
 * Voice: refined and warm, never exclusive. Membership is open to anyone 18+, so the copy invites rather than gatekeeps.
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
  headline: [['An ', 'invitation'], ['to serve, ', 'beautifully']],
  subline: ['A distinguished circle of young leaders,', 'devoted to Pune and to one another'],
  intro:
    'We are a circle of students and young professionals who believe service deserves the same care as any fine craft: considered, generous and beautifully kept. Our city is our cause; each other, our company.',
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
/** The public address of the site, for sitemap, share links and structured data. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:3000'
).replace(/\/$/, '');

export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/avenues', label: 'Avenues' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

/** Every page, listed in the footer. */
export const ALL_PAGES = [
  ['The Club', [['Our story', '/about'], ['The members', '/teams'], ['Avenues of service', '/avenues'], ['Events', '/events'], ['Journal', '/blog'], ['Gallery', '/gallery']]],
  ['Take part', [['Become a member', '/join'], ['Board candidature', '/bod-application'], ['Patronage', '/sponsorship'], ['Testimonials', '/reviews'], ['Contact', '/contact'], ['Questions', '/faqs']]],
  ['The Rotary family', [['District 3131', '/district-3131'], ['Rotary International', '/rotary-information'], ['Privacy policy', '/privacy-policy'], ['Terms & conditions', '/terms-and-conditions']]],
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
  text: 'We gather as family, serve with grace, and leave every place a little more beautiful than we found it.',
  name: 'Service Above Self',
  role: 'Rotary motto',
};


/* ---------------- Avenues of service (team names, aims and initiatives: SAMPLE) ---------------- */
export const avenues = [
  { slug: 'community-service', name: 'Community Service', focus: 'Pune, first and always', lead: 'Community Service Director',
    text: 'Health camps, school partnerships and restorations of shared spaces, conceived alongside the very people they serve.',
    intro: [
      'Community Service is the heart of the club. We begin every project by listening: to residents, teachers, doctors and the volunteers already at work in the neighbourhood.',
      'Only then do we commit. Fewer projects, done properly and returned to year after year, mean more to Pune than a crowded calendar of one-day events.',
    ],
    aim: 'Four recurring projects, each with a partner who stays with us beyond this year.',
    focusAreas: [
      { title: 'Health', body: 'Blood donation, eye and dental camps run with licensed partners and published outcomes.' },
      { title: 'Education', body: 'Reading corners and mentoring in municipal schools, visited every month rather than once.' },
      { title: 'Shared spaces', body: 'Hills, lanes and public gardens planted, cleaned and cared for with the people who use them.' },
    ],
    signature: [
      { name: 'The Gift of Life', body: 'A twice-yearly blood donation drive with a hospital blood bank, open to every donor in Pune Camp.' },
      { name: 'Warmth for All', body: 'A winter collection of blankets and clothing, sorted by size and handed over in person at the station.' },
    ],
    team: [{ name: 'Rtr. Pranav Shinde', role: 'Blood Donation Chair' }, { name: 'Rtr. Aditi Rao', role: 'Environment Chair' }, { name: 'Rtr. Devika Sathe', role: 'Avenue Member' }] },
  { slug: 'professional-development', name: 'Professional Development', focus: 'Mastery, shared', lead: 'Professional Development Director',
    text: 'Intimate masterclasses, mentorship and candid conversations with accomplished professionals.',
    intro: [
      'Professional Development brings members face to face with people who are very good at what they do, in rooms small enough for real questions.',
      'Sessions are practical by design. Every member should leave with a sharper résumé, a clearer pitch or a new mentor, not just a certificate.',
    ],
    aim: 'Six masterclasses and a mentor for every member who asks for one.',
    focusAreas: [
      { title: 'Craft', body: 'Writing, presenting and negotiating, taught by people who do it for a living.' },
      { title: 'Mentorship', body: 'One-to-one pairings with Rotarians and alumni across law, medicine, design and finance.' },
      { title: 'Careers', body: 'Résumé reviews, mock interviews and honest talks about first jobs and second chances.' },
    ],
    signature: [
      { name: 'Résumé Atelier', body: 'A morning of one-to-one résumé reviews with hiring managers, open to students across Pune.' },
    ],
    team: [{ name: 'Rtr. Nikhil Bapat', role: 'Mentorship Chair' }, { name: 'Rtr. Saloni Kapoor', role: 'Avenue Member' }] },
  { slug: 'club-service', name: 'Club Service', focus: 'The art of belonging', lead: 'Club Service Director',
    text: 'Fellowship evenings, inductions and the quiet stewardship that keeps a close-knit circle thriving.',
    intro: [
      'Club Service looks after the people who do the work. A member who feels at home stays, and a member who stays brings a friend.',
      'We plan the assemblies, the inductions and the evenings that have nothing to do with business, from sunrise treks to quiet dinners.',
    ],
    aim: 'Every member at two fellowship events a quarter, and every new member welcomed in person.',
    focusAreas: [
      { title: 'Fellowship', body: 'Treks, dinners and game nights that turn a membership list into friends.' },
      { title: 'Induction', body: 'A guided first month for every new member, with a buddy from the board.' },
      { title: 'Assemblies', body: 'Well-run club meetings that start on time and end with decisions.' },
    ],
    signature: [
      { name: 'Sunrise at Sinhagad', body: 'Our winter trek to the fort, followed by breakfast together at the top.' },
      { name: 'Installation Evening', body: 'The night a new board takes office, with families and our sponsoring Rotary club.' },
    ],
    team: [{ name: 'Rtr. Siddharth Wagh', role: 'Sports & Fellowship Chair' }, { name: 'Rtr. Ananya Kelkar', role: 'Avenue Member' }] },
  { slug: 'international-service', name: 'International Service', focus: 'A world of friends', lead: 'International Service Director',
    text: 'Twin-club exchanges and global Rotaract initiatives, thoughtfully adapted to what Pune can deliver with excellence.',
    intro: [
      'International Service connects the club with Rotaractors in other countries, through twin clubs, joint projects and letters that turn into friendships.',
      'We choose partners carefully and keep our promises small enough to keep. One project done together beats ten announced.',
    ],
    aim: 'One twin club abroad and one joint project delivered before June.',
    focusAreas: [
      { title: 'Twin clubs', body: 'A formal partnership with a club abroad, with meetings online every quarter.' },
      { title: 'Global causes', body: 'Rotary International campaigns adapted to what Pune needs and can deliver.' },
      { title: 'Exchange', body: 'Hosting visiting Rotaractors and helping members attend district and international events.' },
    ],
    signature: [
      { name: 'Letters Across Borders', body: 'Pen-pal pairings between our members and a twin club, ending in a joint service day.' },
    ],
    team: [{ name: 'Rtr. Farhan Qureshi', role: 'Twin Club Chair' }, { name: 'Rtr. Leah D’Souza', role: 'Avenue Member' }] },
  { slug: 'public-relations', name: 'Public Relations', focus: 'Stories told with care', lead: 'Public Relations Director',
    text: 'Every project chronicled with honesty and elegance, so partners and future members see our work as it truly is.',
    intro: [
      'Public Relations tells the club’s story outside the club: to the press, to partners and to the students who might join us next year.',
      'We report what happened, with numbers and names, and we never overstate it. Good work told plainly is the best invitation we have.',
    ],
    aim: 'A published report for every project within a week of it ending.',
    focusAreas: [
      { title: 'Press', body: 'Clear releases to Pune newspapers and district bulletins.' },
      { title: 'Partners', body: 'Thank-you reports for every sponsor and host, with photos and outcomes.' },
      { title: 'Campus', body: 'Talks at colleges across Pune for students curious about Rotaract.' },
    ],
    signature: [
      { name: 'The Journal', body: 'The club’s own stories on this website, written by members after each project.' },
    ],
    team: [{ name: 'Rtr. Kavya Menon', role: 'Digital Communications Chair' }, { name: 'Rtr. Ritika Ghosh', role: 'Avenue Member' }] },
  { slug: 'dei', name: 'Diversity, Equity & Inclusion', focus: 'A seat for everyone', lead: 'DEI Director',
    text: 'Ensuring every background in the city finds a warm welcome at our table.',
    intro: [
      'Diversity, Equity and Inclusion makes sure the club looks like Pune: every language, faith, ability and income at the same table.',
      'That means practical things. Venues with ramps, events that cost nothing to attend, and meetings that switch languages when someone needs it.',
    ],
    aim: 'Every event accessible, and fee waivers for any member who asks.',
    focusAreas: [
      { title: 'Access', body: 'Step-free venues, captioned videos and clear directions for every event.' },
      { title: 'Affordability', body: 'Quiet fee waivers so cost never decides who belongs.' },
      { title: 'Voices', body: 'Members from every background on the board and on stage.' },
    ],
    signature: [
      { name: 'Open Table', body: 'A free monthly evening where members bring a friend who has never been to a Rotaract event.' },
    ],
    team: [{ name: 'Rtr. Imran Pathan', role: 'Accessibility Chair' }, { name: 'Rtr. Gauri Naik', role: 'Avenue Member' }] },
  { slug: 'public-image', name: 'Public Image', focus: 'The signature', lead: 'Public Image Director',
    text: 'A consistent, considered identity that lets the club’s work be recognised across the district.',
    intro: [
      'Public Image keeps the club looking like itself, in every poster, post, banner and badge.',
      'We follow Rotary’s brand guidelines to the letter and look after the photographs, so the club’s work is recognised at a glance.',
    ],
    aim: 'Every club material on brand, and a photo library the whole club can use.',
    focusAreas: [
      { title: 'Brand', body: 'The official Rotaract logo and colours used correctly, everywhere.' },
      { title: 'Photography', body: 'A shared library of event photos, captioned and credited.' },
      { title: 'Templates', body: 'Ready-made posters and social posts any member can use.' },
    ],
    signature: [
      { name: 'The Brand Kit', body: 'A single folder with our logo, colours and templates, kept current for every member.' },
    ],
    team: [{ name: 'Rtr. Varun Joshi', role: 'Photography Chair' }, { name: 'Rtr. Sana Mirza', role: 'Avenue Member' }] },
];

/* ---------------- Team (SAMPLE) ---------------- */
// Photos: public/images/team/<slug>.jpg, where <slug> is the name without "Rtr." in lower case with dashes.

export const coreMembers = [
  { name: 'Rtr. Aarav Kulkarni', role: 'President', bio: 'Sets the tone for the year, presides over the board and holds the club to every promise it makes.' },
  { name: 'Rtr. Ishita Deshpande', role: 'Secretary', bio: 'Keeper of the record and the first gracious reply to every enquiry.' },
  { name: 'Rtr. Kabir Shaikh', role: 'Treasurer', bio: 'Stewards every rupee with care and publishes the account of each project in full.' },
  { name: 'Rtr. Meera Joshi', role: 'President Elect', bio: 'Shadows the presidency this year and composes the calendar for the next.' },
  { name: 'Rtr. Rohan Patil', role: 'Immediate Past President', bio: 'Brings the wisdom of last year to the table and mentors new directors.' },
  { name: 'Rtn. Anil Mehta', role: 'Club Mentor', bio: 'A member of our sponsoring Rotary club who guides the board and opens doors to larger ambitions.' },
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
  { slug: 'installation-ceremony', date: '2026-07-12', title: 'Installation Evening | A New Board Takes Office', time: '6:00 - 9:00 pm', place: 'Rotary Hall, Camp', avenue: 'Club Service',
    summary: 'An evening of ceremony as the 2026–27 board took office before members, families and our sponsoring Rotary club.',
    outcomes: [['120', 'Guests'], ['14', 'Board members installed']],
    report: 'The evening opened with the outgoing president’s address and closed with the new board’s vision for the year. Two new members were welcomed into the circle that night.' },
  { slug: 'tree-plantation-drive', date: '2026-08-15', title: 'Roots For Pune | A Morning On The Hills', time: '7:00 - 11:00 am', place: 'Vetal Tekdi', avenue: 'Community Service',
    summary: 'Members and friends planted native saplings on the hillside and pledged to tend them through the dry season.',
    outcomes: [['350', 'Saplings planted'], ['60', 'Volunteers']],
    report: 'Each sapling was selected with the forest department for its resilience on rocky soil. A weekend watering roster continues until the monsoon returns.' },
  { slug: 'resume-workshop', date: '2026-09-20', title: 'Slide & Story | A Presentation Masterclass', time: '10:30 - 1:00 pm', place: 'Online', avenue: 'Professional Development',
    summary: 'An intimate masterclass on composing clear slides and telling the story behind the numbers.',
    outcomes: [['85', 'Participants'], ['4.7/5', 'Average rating']],
    report: 'Participants refined one of their own decks during the session. A recording was shared privately with members unable to attend.' },
  { slug: 'diwali-donation-drive', date: '2026-10-25', title: 'The Joy Of Giving | A Diwali Collection', time: '4:00 - 8:00 pm', place: 'Pune Camp', avenue: 'Community Service',
    summary: 'Garments, sweets and stationery, gathered from members and neighbours and delivered with care to two partner shelters.',
    outcomes: [['600+', 'Gifts gathered'], ['2', 'Shelters supported']],
    report: 'Collection boxes rested for a fortnight at three cafés in Camp. Every gift was sorted by size and age before it was delivered.' },
  { slug: 'club-assembly', date: '2026-12-14', title: 'Club Assembly | Composing The New Year', time: '6:30 - 8:00 pm', place: 'Rotary Hall, Camp', avenue: 'Club Service',
    summary: 'Each avenue director unveils the plan for January to June, and members choose the projects they wish to lead.' },
  { slug: 'blood-donation-drive', date: '2026-12-21', title: 'The Gift Of Life | Blood Donation', time: '8:30 - 1:00 pm', place: 'Pune Camp', avenue: 'Community Service',
    summary: 'A blood donation camp hosted with a city blood bank. Walk-ins warmly welcome; kindly bring a photo ID.' },
  { slug: 'winter-clothes-drive', date: '2026-12-28', title: 'Warmth For All | A Winter Offering', time: '5:30 - 7:00 pm', place: 'Pune Station', avenue: 'Community Service',
    summary: 'Blankets and winter garments presented to families near the station, in partnership with a local NGO.' },
  { slug: 'career-talk', date: '2027-01-11', title: 'The First Impression | Résumé Atelier', time: '10:30 - 12:00 pm', place: 'Online', avenue: 'Professional Development',
    summary: 'Recruiters from three distinguished Pune firms review résumés live and answer your questions.' },
  { slug: 'sinhagad-trek', date: '2027-01-25', title: 'Fellowship | Sunrise At Sinhagad', time: '5:00 - 11:00 am', place: 'Sinhagad Fort', avenue: 'Club Service',
    summary: 'A dawn ascent of Sinhagad with three partner clubs, followed by breakfast above the clouds.' },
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

/** The avenue's director (from the board) and the rest of its team. */
export function avenueTeam(avenue) {
  return { director: allMembers.find((m) => m.role === avenue.lead), members: avenue.team };
}

/** An avenue's events: upcoming soonest first, past newest first. */
export function avenueEvents(avenue, now = Date.now()) {
  const own = (e) => e.avenue === avenue.name;
  return { upcoming: upcomingEvents(now).filter(own), past: pastEvents(now).filter(own) };
}

/* ---------------- Home and About sections ---------------- */

export const stats = [
  { value: '2024', label: 'The year of our charter' }, // SAMPLE
  { value: '40+', label: 'Members and friends' }, // SAMPLE
  { value: String(events.length), label: 'Projects this Rotaract year' },
  { value: String(avenues.length), label: 'Avenues of service' },
];

export const values = [
  { title: 'Service above self', body: 'Every project is conceived with the people it honours, never around a photograph.' },
  { title: 'Integrity', body: 'Each initiative has a single steward and an honest account of what truly happened.' },
  { title: 'Fellowship', body: 'Students, young professionals and founders from across Pune, gathered at one table.' },
];

export const waysToHelp = [
  { title: 'Become a member', body: 'Join a circle of young leaders. Open to anyone 18 and over in Pune.', cta: 'Request an invitation', href: '/join' },
  { title: 'Lend your hands', body: 'Most of our projects welcome volunteers. Begin with a single morning.', cta: 'Volunteer', href: '/contact' },
  { title: 'Become a patron', body: 'Underwrite a project or an entire avenue, with a full account of every rupee.', cta: 'Explore patronage', href: '/sponsorship' },
  { title: 'Share your mastery', body: 'Professionals may host a masterclass for members and the communities we serve.', cta: 'Host a session', href: '/contact' },
  { title: 'Give in kind', body: 'Venues, printing, transport and materials are as treasured as funds.', cta: 'Offer support', href: '/sponsorship' },
  { title: 'Carry the word', body: 'Share our work and help more young people in Pune discover the club.', cta: 'View the calendar', href: '/events' },
];

export const joinCommitments = [
  { title: 'Be present', body: 'Attend our twice-monthly gatherings and at least one project each quarter.' },
  { title: 'Take ownership', body: 'Choose an avenue and lead, or co-lead, at least one project in the year.' },
  { title: 'Account honestly', body: 'Every project is recorded with real numbers: lives touched, funds spent and lessons learned.' },
];

export const sponsorTiers = [
  { name: 'Project Patron', scope: 'A single project', perks: ['Your name and mark on project creatives and banners', 'Recognition in the report shared with the district', 'A curated set of photographs for your own use'] },
  { name: 'Avenue Patron', scope: 'One avenue, for the year', perks: ['Every privilege of a Project Patron, across the whole avenue', 'Named association with the avenue in club communications', 'An invitation to the club’s annual report evening'] },
  { name: 'Founding Patron', scope: 'The full Rotaract year', perks: ['A presence across the club’s entire calendar', 'Your mark on this website and club stationery', 'A bespoke year-end impact portfolio'] },
];

/* ---------------- Reviews and gallery (SAMPLE) ---------------- */

export const reviews = [
  { quote: 'I came for a single blood donation camp and stayed for the people. A year later, I had the privilege of leading the next one.', name: 'Rtr. Pranav Shinde', role: 'Member since 2025' },
  { quote: 'The team arrived on time, knew precisely what to do, and sent us a beautifully kept report within the week.', name: 'Shelter coordinator', role: 'Joy of Giving partner' },
  { quote: 'The masterclass was the most valuable two hours of my semester.', name: 'Masterclass participant', role: 'Slide & Story, 2026' },
];

export const gallery = [
  { src: 'events/installation-ceremony.jpg', caption: 'Installation Evening, July 2026' },
  { src: 'events/tree-plantation-drive.jpg', caption: 'Roots For Pune, Vetal Tekdi' },
  { src: 'events/resume-workshop.jpg', caption: 'Slide & Story masterclass' },
  { src: 'events/diwali-donation-drive.jpg', caption: 'The Joy of Giving, Diwali' },
  { src: 'together.jpg', caption: 'An evening of planning' },
  { src: 'member.jpg', caption: 'A quiet moment with a member' },
];

/* ---------------- FAQs ---------------- */

export const faqGroups = [
  { title: 'About the club', items: [
    { q: 'What is Rotaract Club of Pune Camp Next Gen?', a: `A community based Rotaract club in Pune, sponsored by the ${club.sponsor} and part of ${club.district} under Rotary International.` },
    { q: 'What does “community based” mean?', a: 'We are not bound to a single campus. Students, professionals and young entrepreneurs from across Pune are all welcome.' },
    { q: 'Where and how often does the club gather?', a: `Twice a month at ${club.meetingPlace}, usually on a weekend evening, with project meetings called by each avenue director.` },
    { q: 'Who leads the club?', a: 'A core team of President, Secretary, Treasurer and President Elect, guided by a Club Mentor and supported by a Board of Directors, each entrusted with an avenue.' },
  ] },
  { title: 'Membership', items: [
    { q: 'Who may join?', a: 'Anyone 18 and over who lives, studies or works in Pune and wishes to give their time to service. Rotaract has no upper age limit.' },
    { q: 'How do I apply?', a: 'Complete the form on the membership page. The secretary will call you personally, and you are invited to two gatherings before your induction.' },
    { q: 'Is there a membership fee?', a: 'A modest annual subscription covers district and Rotary International dues. Projects are funded separately.' },
    { q: 'How much time does membership ask of me?', a: 'Around four to six hours a month: two gatherings and one project.' },
    { q: 'May I stand for the board?', a: 'Members who have completed a full year with good attendance are warmly encouraged to apply through Board candidature.' },
  ] },
  { title: 'Events and patrons', items: [
    { q: 'May guests attend events?', a: 'Most community projects and masterclasses welcome volunteers. Business meetings and inductions are reserved for members and invited guests.' },
    { q: 'How may my organisation partner with the club?', a: 'Visit our patronage page or write to the concierge. We work with schools, hospitals, NGOs and businesses of every size.' },
  ] },
];
export const allFaqs = faqGroups.flatMap((g) => g.items);

/* ---------------- Journal (blog, SAMPLE) ---------------- */
// Body blocks: { p }, { h2 }, { quote }, { list: [...] }

export const posts = [
  { slug: 'why-next-gen', title: 'Why “Next Gen”: the story behind our name', date: '2026-11-28', tag: 'The Club', image: 'together.jpg',
    excerpt: 'A young club in the most storied corner of the city, and our vision for the next generation of Rotaract in Pune.',
    body: [
      { p: 'The club was chartered in 2024 by a handful of friends who gathered at the same café in Camp and kept returning to one question: why do so few people our age know what Rotaract is?' },
      { h2: 'A club for those just beginning' },
      { p: 'Most of our members are in their first role or final year of study. We plan around exams and office hours, keep our gatherings brief, and place every new member on a project within their first month.' },
      { quote: 'Be present, take ownership, account honestly.' },
      { p: 'That is the whole of it. Our name is a promise to keep making room for whoever comes next.' },
    ] },
  { slug: 'seven-avenues-of-service', title: 'The seven avenues of service, explained', date: '2026-11-12', tag: 'Avenues', image: 'events/resume-workshop.jpg',
    excerpt: 'Community, professional, club and international service, with public relations, inclusion and public image: what each means to us.',
    body: [
      { p: 'Every member chooses an avenue, and every project belongs to one. Here is what each of the seven represents in our club.' },
      { list: avenues.map((a) => `${a.name}: ${a.text}`) },
      { h2: 'Choose one, and make it yours' },
      { p: 'Each member leads or co-leads at least one project in their avenue every year. That is how we cultivate leaders, not merely volunteers.' },
    ] },
  { slug: 'roots-for-pune', title: 'Three hundred and fifty saplings, and a promise to tend them', date: '2026-08-20', tag: 'Projects', image: 'events/tree-plantation-drive.jpg',
    excerpt: 'Planting is the graceful part. What we learned about keeping saplings alive on Vetal Tekdi.',
    body: [
      { p: 'Sixty of us planted 350 native saplings on Independence Day. The quieter, more meaningful work began the following week.' },
      { h2: 'What we refined' },
      { list: ['Native species, chosen with the forest department.', 'A weekend watering roster, shared among four clubs.', 'A monthly survival count, published openly.'] },
    ] },
  { slug: 'how-to-join', title: 'Becoming a member of Rotaract Club of Pune Camp Next Gen', date: '2026-10-05', tag: 'Membership', image: 'member.jpg',
    excerpt: 'Who may join, what membership asks, and the four steps from application to induction.',
    body: [
      { p: 'Membership is open to anyone 18 and over who lives, studies or works in Pune. There is no campus requirement and no upper age limit.' },
      { h2: 'Four graceful steps' },
      { list: ['Send your application from the membership page.', 'Enjoy a short call with the secretary.', 'Attend two gatherings to see how the club works.', 'Be inducted, choose your avenue and join a project team.'] },
    ] },
  { slug: 'what-is-district-3131', title: 'An introduction to Rotaract District 3131', date: '2026-09-22', tag: 'District', image: 'hero.jpg',
    excerpt: 'The district we proudly belong to: 100+ clubs and 2,700+ Rotaractors across Pune and Raigad.',
    body: [
      { p: 'Rotaract District 3131 brings together the Rotaract clubs of the Pune and Raigad revenue districts of Maharashtra. It was formed in 2008-09 when the former District 3130 was divided in two.' },
      { quote: 'Greater ambitions than any one club could realise alone.' },
    ] },
];
export const postsNewestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/* ---------------- Form fields shared by several pages ---------------- */
export const PERSON_FIELDS = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', pattern: '[0-9]{10}', title: 'Enter a 10-digit mobile number', autoComplete: 'tel-national' },
];
