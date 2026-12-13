// Shown in this order
export const projects = [
  {
    id: 'watersolutech',
    title: 'Water Solutions Technology',
    category: 'Water advisory',
    description: 'A website for a water advisory firm, presenting services such as efficiency audits, smart water monitoring and meter accuracy.',
    image: '/media/projects/watersolutech.webp',
    url: 'https://www.watersolutech.com/',
    services: ['Web Development'],
  },
  {
    id: 'pech-weg',
    title: 'Pech Weg',
    category: 'Local service business',
    description: 'A website for a scooter and e-bike repair service in the Netherlands, with WhatsApp contact and online booking front and centre.',
    image: '/media/projects/pech-weg.webp',
    url: 'https://pech-weg.nl/',
    services: ['Web Development'],
  },
  {
    id: '18-siddhars-research',
    title: '18 Siddhars Research',
    category: 'Research institution',
    description: 'A bilingual research website exploring the medicinal knowledge of the 18 Siddhars for modern health applications.',
    image: '/media/projects/18-siddhars-research.webp',
    url: 'https://www.18siddharsresearch.com/',
    services: ['Web Development'],
  },
  {
    id: 'labrain',
    title: 'LaBrain',
    category: 'Engineering and contracting',
    description: 'A website for a Riyadh-based engineering and contracting company delivering civil, electrical, mechanical and smart-building systems.',
    image: '/media/projects/labrain.webp',
    url: 'https://labrain.co/',
    services: ['Web Development'],
  },
  {
    id: 'school-of-hepatology',
    title: 'School of Hepatology',
    category: 'Medical education',
    description: 'The website of the Department of Hepatology at SGPGIMS, Lucknow, covering academics, events, collaborations and patient OPD information.',
    image: '/media/projects/school-of-hepatology.webp',
    url: 'https://schoolofhepatology.com/',
    services: ['Web Development'],
  },
  {
    id: 'vairam',
    title: 'Vairam Jewellery',
    category: 'Jewellery store',
    description: 'A website for a diamond jewellery store, with its collections, saving scheme and appointment booking.',
    image: '/media/projects/vairam.webp',
    url: 'https://vairam.in/',
    services: ['Web Development'],
  },
  {
    id: 'primeselfdrivingcars',
    title: 'Prime Self Driving Cars',
    category: 'Car rental',
    description: 'A website for self-drive and chauffeur-driven car rental in Coimbatore, Salem and Harur, with booking on WhatsApp.',
    image: '/media/projects/primeselfdrivingcars.webp',
    url: 'https://primeselfdrivingcars.com/',
    services: ['Web Development'],
  },
  {
    id: 'mathisnestladieshostel',
    title: 'Mathi’s Nest Ladies Hostel',
    category: 'Hostel accommodation',
    description: 'A website for a ladies hostel in Trichy, highlighting safe accommodation with food and CCTV.',
    image: '/media/projects/mathisnestladieshostel.webp',
    url: 'https://mathisnestladieshostel.com/',
    services: ['Web Development'],
  },
];

export const getProjects = (ids) => projects.filter((p) => ids.includes(p.id));

// Client logo files in public/clients with their intrinsic sizes (prevents layout shift).
// name is set only where the client is known (client1's artwork reads "Bharath First School"); others use generic alt text.
export const clientLogos = [
  { src: '/clients/client1.webp', w: 160, h: 160, name: 'Bharath First School' },
  { src: '/clients/client2.webp', w: 168, h: 160, name: null },
  { src: '/clients/client3.webp', w: 193, h: 160, name: null },
  { src: '/clients/client4.webp', w: 160, h: 160, name: null },
  { src: '/clients/client5.webp', w: 160, h: 160, name: null },
  { src: '/clients/client6.webp', w: 160, h: 160, name: null },
  { src: '/clients/client7.webp', w: 160, h: 160, name: null },
  { src: '/clients/client8.webp', w: 160, h: 160, name: null },
];

// Shown in place of the headline numbers (src/data/site.js) until they are verified: facts anyone can check on this site
export const trackRecord = [
  { key: 'live', label: 'Live work', caption: 'Sites you can visit', text: 'Every project on our work page links to the live website, so you can judge the work yourself.' },
  { key: 'reach', label: 'Clients', caption: 'India and abroad', text: 'From a repair service in the Netherlands to an engineering firm in Riyadh.' },
  { key: 'scope', label: 'Delivery', caption: 'Timelines in writing', text: 'Scope, timeline and quote are agreed in writing before development starts.' },
  { key: 'contact', label: 'Communication', caption: 'Direct contact', text: 'Email, WhatsApp and video calls, worked around your time zone.' },
];

// "Standards we work to": how projects are built. 'practice' = part of the documented process and service scope;
// 'objective' = what we aim for, not a verified achievement. No certifications are claimed here.
export const engineeringPractices = [
  { key: 'security', title: 'Secure development', status: 'practice', text: 'HTTPS by default, secure authentication on APIs and security monitoring on maintenance plans.' },
  { key: 'quality', title: 'Code quality', status: 'practice', text: 'Clean, maintainable code, with progress you review at every stage.' },
  { key: 'responsive', title: 'Responsive engineering', status: 'practice', text: 'Layouts built for phones, tablets and desktops, and tested across devices and browsers.' },
  { key: 'performance', title: 'Performance', status: 'practice', text: 'Fast load times, part of the SEO foundations in every website we build.' },
  { key: 'accessibility', title: 'Accessibility', status: 'objective', text: 'We aim for keyboard-friendly, readable interfaces with clear contrast in every design.' },
  { key: 'reliability', title: 'Testing & reliability', status: 'practice', text: 'Testing before launch, then backups, updates and uptime monitoring on maintenance plans.' },
];

export const processSteps = [
  { title: 'Discover', text: 'A free call to understand your goals, audience and requirements. You get a clear scope, timeline and quote.' },
  { title: 'Design', text: 'Wireframes and polished designs you review and approve before development starts.' },
  { title: 'Build & test', text: 'Clean, fast code with regular progress updates and testing across devices and browsers.' },
  { title: 'Launch & support', text: 'We deploy, set up analytics and stay on hand for updates, fixes and growth.' },
];

export const faqs = [
  {
    q: 'What services does RanCoTech offer?',
    a: 'We build websites, e-commerce stores, mobile apps and custom web software, and we provide UI/UX design, SEO, hosting and ongoing maintenance — everything a business needs to grow online.',
  },
  {
    q: 'How much does a website or app cost?',
    a: 'Every project is quoted individually based on scope, number of pages or screens, and integrations. Share your requirements through our contact form and we’ll send a clear, itemised quote — the consultation is free.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'A basic website takes around 5 days, standard websites about 7 days, e-commerce stores 10–14 days, mobile apps 2–4 weeks and custom web applications 4–6 weeks. We confirm timelines in writing before we start.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. We work with clients in India and abroad — our published work includes a repair service in the Netherlands. We communicate by email, WhatsApp and video calls and work around your time zone.',
  },
  {
    q: 'What is your development process?',
    a: 'Discovery and planning, UI/UX design, development, testing and quality assurance, deployment, and ongoing support. You review progress at each stage, so there are no surprises at launch.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'React and Next.js, Node.js, Django and Laravel for the web; Flutter and React Native for mobile; MySQL, PostgreSQL, MongoDB and Firebase for data; and AWS, Google Cloud and Docker for infrastructure. We choose the stack that best fits your project.',
  },
  {
    q: 'Will my website be optimised for Google?',
    a: 'Yes. Every website we build includes on-page SEO foundations: fast load times, mobile-friendly design, clean page titles and meta descriptions, structured data and a sitemap. Ongoing SEO campaigns are available separately.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. We offer monthly maintenance covering updates, backups, monitoring, fixes and small changes, and we’re reachable by WhatsApp and email.',
  },
  {
    q: 'What industries do you work with?',
    a: 'Healthcare, education, e-commerce, retail, logistics, finance, events and professional services, among others.',
  },
  {
    q: 'How do I get started?',
    a: 'Fill in the contact form or message us on WhatsApp with a short description of your project. We reply with next steps during business hours, Monday to Saturday (IST).',
  },
];
