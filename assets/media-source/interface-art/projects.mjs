// PROJECT-* artwork: 640×480 CSS px (rendered at 2×). Illustrations of each client's business, not screenshots.
import { C, icon, page, li, browser, sk } from './lib.mjs';

const W = 640, H = 480;

const art = ({ bg, url, brand, nav, eyebrow, headline, cta, visual, tiles, card, note }) => () => page({ w: W, h: H, bg, body: `
<div class="grain"></div>
${browser(url, `
<div class="row" style="padding:13px 18px 0"><span class="ico" style="width:20px;height:20px;border-radius:6px;background:${C.teal};color:#fff">${icon(visual, 12)}</span><span class="t" style="font-size:11.5px">${brand}</span>
<span style="flex:1"></span>${nav.map((n) => `<span class="s" style="font-size:10px">${n}</span>`).join('')}</div>
<div style="padding:24px 18px 0;display:grid;grid-template-columns:1.1fr .9fr;gap:16px;align-items:center">
<div><div class="mono" style="color:${C.teal}">${eyebrow}</div><div class="disp" style="font-size:25px;margin-top:8px">${headline}</div>
<div class="col" style="margin-top:12px">${sk('94%')}${sk('68%', 'margin-top:5px')}</div>
<span class="btn t2" style="margin-top:14px">${cta}</span></div>
<div style="aspect-ratio:1/1;border-radius:14px;background:linear-gradient(155deg,${C.tint},${C.soft});display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden">
<span class="abs" style="width:72%;height:72%;border-radius:50%;background:rgba(255,255,255,.65)"></span><span style="position:relative;color:${C.teal}">${icon(visual, 78, 1.1)}</span></div></div>
<div style="padding:22px 18px 18px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
${tiles.map(([ico, label]) => `<div style="border:1px solid ${C.line};border-radius:8px;padding:10px"><span class="ico" style="width:22px;height:22px">${icon(ico, 12)}</span><div class="t" style="font-size:10.5px;margin-top:8px">${label}</div>${sk('70%', 'margin-top:5px;height:4px')}</div>`).join('')}</div>`,
  'position:absolute;left:36px;top:40px;width:470px;height:392px;overflow:hidden')}
<div class="card abs" style="right:26px;top:96px;width:196px">
<div class="hd"><span class="mono">${card.title}</span>${icon(card.icon, 13, 1.75, C.orange)}</div>
${card.items.map((t) => li(t, '', { check: true })).join('')}</div>
<div class="card dark abs" style="right:44px;bottom:30px;width:214px;padding:12px 14px">
<div class="row"><span class="ico">${icon(note.icon, 14)}</span><div class="col"><span class="t" style="font-size:12px">${note.title}</span><span class="s">${note.sub}</span></div></div></div>` });

export const projectArt = {
  watersolutech: art({
    bg: C.soft, url: 'watersolutech.com', brand: 'Water Solutions', nav: ['Services', 'Industries', 'Resources'], visual: 'Droplets',
    eyebrow: 'Water advisory', headline: 'Smarter water for every property', cta: 'Explore services',
    tiles: [['ClipboardCheck', 'Efficiency audits'], ['Gauge', 'Meter accuracy'], ['Activity', 'Monitoring']],
    card: { title: 'Services', icon: 'Layers', items: ['Feasibility review', 'Utility intelligence', 'Water recovery'] },
    note: { icon: 'ChartLine', title: 'Usage insights', sub: 'For owners and managers' },
  }),
  'pech-weg': art({
    bg: C.warm, url: 'pech-weg.nl', brand: 'Pech Weg', nav: ['Repairs', 'Booking', 'Contact'], visual: 'Bike',
    eyebrow: 'Scooter and e-bike repair', headline: 'Back on the road, fast', cta: 'Book a repair',
    tiles: [['Wrench', 'Repairs'], ['BatteryCharging', 'E-bikes'], ['CalendarCheck', 'Booking']],
    card: { title: 'Book online', icon: 'CalendarCheck', items: ['Choose a service', 'Pick a time', 'Confirm booking'] },
    note: { icon: 'MessageCircle', title: 'WhatsApp contact', sub: 'One tap from any page' },
  }),
  '18-siddhars-research': art({
    bg: C.soft, url: '18siddharsresearch.com', brand: '18 Siddhars', nav: ['Research', 'Siddhars', 'Contact'], visual: 'Leaf',
    eyebrow: 'Research institute', headline: 'Ancient knowledge, modern health', cta: 'Read the research',
    tiles: [['BookOpen', 'Studies'], ['Sprout', 'Herbal medicine'], ['Users', 'Siddhars']],
    card: { title: 'Bilingual site', icon: 'Languages', items: ['English', 'தமிழ்', 'Research library'] },
    note: { icon: 'FlaskConical', title: 'Medicinal knowledge', sub: 'Studied for today' },
  }),
  labrain: art({
    bg: C.warm, url: 'labrain.co', brand: 'LaBrain', nav: ['Services', 'Projects', 'Contact'], visual: 'Building2',
    eyebrow: 'Engineering and contracting', headline: 'From first drawing to handover', cta: 'Our services',
    tiles: [['HardHat', 'Civil'], ['Zap', 'Electrical'], ['Fan', 'Mechanical']],
    card: { title: 'Delivery', icon: 'DraftingCompass', items: ['Design', 'Installation', 'Commissioning'] },
    note: { icon: 'Cpu', title: 'Smart buildings', sub: 'Integrated systems, Riyadh' },
  }),
  'school-of-hepatology': art({
    bg: C.soft, url: 'schoolofhepatology.com', brand: 'School of Hepatology', nav: ['Academics', 'Events', 'OPD'], visual: 'Stethoscope',
    eyebrow: 'Medical education', headline: 'Learning and care for liver health', cta: 'Academics',
    tiles: [['GraduationCap', 'Courses'], ['CalendarDays', 'Events'], ['Handshake', 'Collaborations']],
    card: { title: 'For patients', icon: 'HeartPulse', items: ['OPD timings', 'Department info', 'Contact details'] },
    note: { icon: 'Presentation', title: 'Academic events', sub: 'Programmes and updates' },
  }),
  vairam: art({
    bg: C.warm, url: 'vairam.in', brand: 'Vairam Jewellery', nav: ['About', 'Jewels', 'Contact'], visual: 'Gem',
    eyebrow: 'Fine diamond jewellery', headline: 'Crafted for timeless elegance', cta: 'Explore collection',
    tiles: [['Gem', 'Diamonds'], ['Sparkles', 'Bridal'], ['PiggyBank', 'Saving scheme']],
    card: { title: 'In the store', icon: 'Store', items: ['Jewel catalogue', 'Saving scheme', 'Appointments'] },
    note: { icon: 'CalendarCheck', title: 'Book an appointment', sub: 'Visit the showroom' },
  }),
  primeselfdrivingcars: art({
    bg: C.soft, url: 'primeselfdrivingcars.com', brand: 'Prime Self Drive', nav: ['Cars', 'Locations', 'Contact'], visual: 'Car',
    eyebrow: 'Car rental', headline: 'Self drive cars, your way', cta: 'Book on WhatsApp',
    tiles: [['Car', 'Hatchbacks'], ['CarFront', 'Sedans'], ['Users', 'SUVs and 7 seaters']],
    card: { title: 'Locations', icon: 'MapPin', items: ['Coimbatore', 'Salem', 'Harur'] },
    note: { icon: 'KeyRound', title: 'Doorstep delivery', sub: 'Self drive or with driver' },
  }),
  mathisnestladieshostel: art({
    bg: C.warm, url: 'mathisnestladieshostel.com', brand: 'Mathi’s Nest', nav: ['Rooms', 'Facilities', 'Contact'], visual: 'BedDouble',
    eyebrow: 'Ladies hostel, Trichy', headline: 'A safe place to call home', cta: 'Enquire now',
    tiles: [['BedDouble', 'Rooms'], ['Utensils', 'Food'], ['Cctv', 'CCTV']],
    card: { title: 'Facilities', icon: 'ShieldCheck', items: ['Meals provided', 'CCTV coverage', 'Secure stay'] },
    note: { icon: 'MapPin', title: 'In Trichy', sub: 'For students and working women' },
  }),
};
