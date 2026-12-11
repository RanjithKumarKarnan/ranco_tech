export const projects = [
  {
    id: 'pech-weg',
    title: 'Pech Weg',
    category: 'Local service business',
    description: 'A website for a scooter and e-bike repair service in the Netherlands, with WhatsApp contact and online booking front and centre.',
    image: '/projects/pech-weg.webp',
    url: 'https://pech-weg.nl/',
    services: ['Web Development'],
  },
  {
    id: 'sol-sprint',
    title: 'Sol Sprint',
    category: 'Web3 game website',
    description: 'A playful, fully illustrated landing site for a Solana-based racing game, where players race in real time and climb the leaderboards.',
    image: '/projects/sol-sprint.webp',
    url: 'https://solsprint.xyz/',
    services: ['UI/UX Design', 'Web Development'],
  },
  {
    id: 'school-of-hepatology',
    title: 'School of Hepatology',
    category: 'Medical education',
    description: 'The website of the Department of Hepatology at SGPGIMS, Lucknow, covering academics, events, collaborations and patient OPD information.',
    image: '/projects/school-of-hepatology.webp',
    url: 'https://schoolofhepatology.com/',
    services: ['Web Development'],
  },
  {
    id: 'bharath-first-school',
    title: 'Bharath First School',
    category: 'School website',
    description: 'A website for a school in Perambalur, Tamil Nadu, with admissions, facilities, student information and a photo gallery.',
    image: '/projects/bharath-first-school.webp',
    url: 'https://bharathfirstschool.com/',
    services: ['Web Development'],
  },
  {
    id: '18-siddhars-research',
    title: '18 Siddhars Research',
    category: 'Research institution',
    description: 'A bilingual research website exploring the medicinal knowledge of the 18 Siddhars for modern health applications.',
    image: '/projects/18-siddhars-research.webp',
    url: 'https://18siddharsresearch.com/',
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
  { key: 'reach', label: 'Clients', caption: 'India and abroad', text: 'From a school in Perambalur to a repair service in the Netherlands.' },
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

export const testimonials = [
  { name: 'Robert Nicholl', country: 'United States', text: 'Excellent collaborative style and easy communication. Very amenable and willing to drive the solution. Initiated design improvements and insisted on quality. Got it done extremely fast.' },
  { name: 'oscarhiemcke2', country: 'Netherlands', text: 'Very skilled and even exceeded my expectations with the quality of the work. Communication was also great, always responds fast. The work was often done in just a day.' },
  { name: 'WF Media', country: 'Germany', text: 'Absolutely thrilled with the website redesign! The attention to detail and professionalism displayed throughout the project was top-notch.' },
  { name: 'willamkelbert', country: 'Singapore', text: 'I had a fantastic experience — a top-notch e-commerce solution. Communication was seamless, with prompt responses and crystal-clear explanations.' },
  { name: 'adam_dreja', country: 'Libya', text: 'Third project with Ranjith — all 3 ended satisfactorily. Instant replies, unlimited editing, well-behaved and skilled. 100% would ask again.' },
  { name: 'Jachin Rupe', country: 'United States', text: 'Ranjith communicated a lot about the progress of the project. He also responded to my feedback when I needed things changed.' },
  { name: 'talenbekova07', country: 'Kyrgyzstan', text: 'Our project was a resounding success! Completed on time, with impressive creativity and new ideas. Highly recommend for fast, quality, and innovative solutions.' },
  { name: 'Cyranodd', country: 'Netherlands', text: 'Lovely working with Ranjith. I sure do recommend! Very fast reply as well. Could wish for a better experience to be honest.' },
  { name: 'jacobluke0', country: 'Ireland', text: 'Utmost satisfaction! Profound expertise in design, coding, UX. Translated complex ideas smoothly.' },
  { name: 'Anjalee Anuththa', country: 'Sri Lanka', text: 'Glad to work with him. Submitted the Project according to my expectations with required time. Recommend for others. You will never disappoint with his work.' },
  { name: 'jillenrique', country: 'United Kingdom', text: 'Delivery was done well with no issues whatsoever! 100% highly recommended.' },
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
