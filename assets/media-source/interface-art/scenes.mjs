// Home, Services-hero and About compositions (interface art, same system as rows/features).
// These replace photographic slots with original interface/editorial artwork; they are not photographs.
import { C, icon, page, li, browser, phone, sk } from './lib.mjs';

export const EXTRA_CSS = `
.laptop{position:absolute}
.laptop .lid{background:#1B1A1A;border-radius:14px 14px 4px 4px;padding:10px 10px 12px;box-shadow:0 30px 60px -28px rgba(8,59,52,.55)}
.laptop .lid .scr{background:#fff;border-radius:4px;overflow:hidden;height:100%}
.laptop .base{height:14px;margin:0 -7%;background:linear-gradient(#D9D5CF,#B9B4AD);border-radius:0 0 14px 14px;position:relative}
.laptop .base:after{content:'';position:absolute;left:42%;right:42%;top:0;height:5px;background:#A9A49D;border-radius:0 0 6px 6px}
.frost{background:rgba(255,255,255,.58);backdrop-filter:blur(18px) saturate(1.1);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.75);border-radius:16px;box-shadow:0 24px 60px -30px rgba(8,59,52,.45)}
.blob{position:absolute;border-radius:50%;filter:blur(2px)}
.paper{position:absolute;background:#FFFEFC;border-radius:4px;box-shadow:0 1px 1px rgba(0,0,0,.06),0 18px 36px -18px rgba(0,0,0,.35)}
.sticky{position:absolute;padding:12px;border-radius:3px;font-size:12px;line-height:1.3;box-shadow:0 10px 20px -12px rgba(0,0,0,.35)}
`;

const tag = (t, cls = '') => `<span class="pill ${cls}">${t}</span>`;
const laptop = (inner, style, h) => `<div class="laptop" style="${style}"><div class="lid" style="height:${h}px"><div class="scr">${inner}</div></div><div class="base"></div></div>`;

// A small generic customer website, reused inside device frames.
export const siteScreen = (s = 1, headline = 'Fast, responsive business website') => `
<div style="padding:${12 * s}px ${16 * s}px 0" class="row"><span style="width:${13 * s}px;height:${13 * s}px;border-radius:4px;background:${C.teal}"></span><span class="t" style="font-size:${11 * s}px">Your business</span><span style="flex:1"></span>
${s < 0.8 ? icon('Menu', 13 * s + 4) : `<span class="s" style="font-size:${9.5 * s}px">Services</span><span class="s" style="font-size:${9.5 * s}px">Work</span><span class="s" style="font-size:${9.5 * s}px">About</span><span class="btn t2" style="height:${20 * s}px;font-size:${7.5 * s}px;padding:0 ${9 * s}px">Contact</span>`}</div>
<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:${16 * s}px;padding:${20 * s}px ${16 * s}px 0;align-items:center">
<div><div class="mono" style="color:${C.teal};font-size:${8.5 * s}px">Welcome</div><div class="disp" style="font-size:${24 * s}px;margin-top:${6 * s}px">${headline}</div>
${sk('90%', `margin-top:${10 * s}px;height:${5 * s}px`)}${sk('66%', `margin-top:${5 * s}px;height:${5 * s}px`)}
<div class="row" style="margin-top:${12 * s}px"><span class="btn t2" style="height:${22 * s}px;font-size:${8 * s}px;white-space:nowrap">Get a quote</span>${s < 0.8 ? '' : `<span class="btn ol" style="height:${22 * s}px;font-size:${8 * s}px">Our work</span>`}</div></div>
<div style="aspect-ratio:4/3;border-radius:${8 * s}px;background:linear-gradient(155deg,${C.tint},${C.soft});position:relative;overflow:hidden"><div class="abs" style="left:16%;right:16%;top:20%;bottom:0;background:#fff;border-radius:6px 6px 0 0"></div><div class="abs" style="left:24%;right:40%;top:32%;height:6%;background:${C.soft};border-radius:3px"></div></div></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:${10 * s}px;padding:${16 * s}px">${[C.tint, C.warm2, '#DDE8E4'].map((b) => `<div style="border:1px solid ${C.line};border-radius:${6 * s}px;padding:${8 * s}px"><div style="height:${34 * s}px;border-radius:${4 * s}px;background:${b}"></div>${sk('80%', `margin-top:${7 * s}px;height:${4 * s}px`)}</div>`).join('')}</div>`;

const flowRow = (i, t, sub, st, cls) => `<div class="row" style="background:#fff;border:1px solid ${C.line};border-radius:12px;padding:12px 14px;gap:12px">
<span class="ico" style="width:34px;height:34px;border-radius:9px">${icon(i, 17)}</span><div class="col" style="flex:1"><span style="font-size:14px;font-weight:600">${t}</span><span class="s" style="font-size:12px">${sub}</span></div>${tag(st, cls)}</div>`;

export const scenes = {
  // 01 HOME-HERO 1425×724: devices on the left, frosted workflow panel on the right (replaces DemoPanel).
  'home-hero': () => page({ w: 1425, h: 724, bg: '#ECE6DE', css: EXTRA_CSS + `.field{position:absolute;inset:0;background:radial-gradient(90% 120% at 18% 20%,#F6F2EC 0%,#ECE6DE 48%,#DCE9E4 100%)}`, body: `
<div class="field"></div><div class="grain" style="opacity:.55"></div>
<div class="blob" style="left:1010px;top:110px;width:300px;height:300px;background:${C.tint}"></div>
<div class="blob" style="left:1180px;top:430px;width:200px;height:200px;background:#F6C9A4;opacity:.7"></div>
${laptop(siteScreen(1.32), 'left:96px;top:92px;width:700px', 452)}
${phone(`<div style="padding-top:26px">${siteScreen(0.62).replace('grid-template-columns:1.1fr 1fr', 'grid-template-columns:1fr').replace('repeat(3,1fr)', 'repeat(2,1fr)')}</div>`, 'left:700px;top:250px;width:172px;height:350px')}
<div class="frost abs" style="left:944px;top:64px;width:404px;padding:20px">
<div class="row" style="justify-content:space-between"><span class="mono" style="color:${C.teal};font-size:10.5px">Project workflow</span><span class="row" style="gap:6px;font-size:11px;color:${C.muted}"><span class="dot"></span>Live</span></div>
<div class="col" style="gap:9px;margin-top:14px">
${flowRow('Globe', 'Website Development', 'Page design', 'Review', 'accent')}
${flowRow('Smartphone', 'Mobile App', 'Prototype', 'In progress', 'ok')}
${flowRow('ShoppingCart', 'E-commerce', 'Checkout flow', 'Testing', '')}
${flowRow('Code2', 'Custom Software', 'Admin dashboard', 'Build', 'ok')}
${flowRow('ServerCog', 'Hosting & Maintenance', 'Updates and backups', 'Scheduled', '')}</div>
<div style="margin:8px auto;width:0;height:18px;border-left:1.5px dashed rgba(22,22,22,.3)"></div>
<div class="row" style="background:#fff;border:1px solid ${C.line};border-radius:12px;padding:12px 14px;gap:12px"><span class="chk" style="width:34px;height:34px">${icon('Check', 17, 2.5)}</span><div class="col" style="flex:1"><span style="font-size:14px;font-weight:600">Ready for launch</span><span class="s" style="font-size:12px">Signed off with you</span></div><span class="btn" style="height:30px">Go live</span></div></div>` }),

  // HOME-HERO below 768px: 4:3, simplified, larger type.
  'home-hero-mobile': () => page({ w: 375, h: 281, bg: '#ECE6DE', css: EXTRA_CSS + `.field{position:absolute;inset:0;background:radial-gradient(100% 120% at 10% 10%,#F6F2EC 0%,#ECE6DE 50%,#DCE9E4 100%)}`, body: `
<div class="field"></div><div class="blob" style="left:190px;top:30px;width:160px;height:160px;background:${C.tint}"></div>
${phone(`<div style="padding-top:22px">${siteScreen(0.5).replace('grid-template-columns:1.1fr 1fr', 'grid-template-columns:1fr').replace('repeat(3,1fr)', 'repeat(2,1fr)')}</div>`, 'left:22px;top:22px;width:124px;height:252px;border-radius:22px')}
<div class="frost abs" style="left:132px;top:34px;width:222px;padding:11px">
<div class="mono" style="color:${C.teal};font-size:8.5px">Project workflow</div>
${[['Globe', 'Website', 'Review', 'accent'], ['Smartphone', 'Mobile app', 'In progress', 'ok'], ['ShoppingCart', 'E-commerce', 'Testing', '']].map(([i, t, st, c]) => `<div class="row" style="background:#fff;border:1px solid ${C.line};border-radius:9px;padding:7px 8px;margin-top:6px;gap:7px"><span class="ico" style="width:22px;height:22px;border-radius:6px">${icon(i, 12)}</span><span style="flex:1;font-size:11px;font-weight:600">${t}</span><span class="pill ${c}" style="height:17px;font-size:7.5px;padding:0 6px">${st}</span></div>`).join('')}
<div class="row" style="background:#fff;border:1px solid ${C.line};border-radius:9px;padding:7px 8px;margin-top:6px;gap:7px"><span class="chk" style="width:22px;height:22px">${icon('Check', 12, 2.5)}</span><span style="flex:1;font-size:11px;font-weight:600">Ready for launch</span></div></div>` }),

  // 02 HOME-ROW-WEB 641×480: landscape tablet, sitemap card, launch-prep card.
  'home-row-web': () => page({ w: 641, h: 480, bg: C.warm, css: EXTRA_CSS, body: `
<div class="abs" style="left:34px;top:70px;width:440px;height:310px;background:#1B1A1A;border-radius:22px;padding:12px;box-shadow:0 26px 50px -24px rgba(8,59,52,.5)"><div style="background:#fff;border-radius:11px;height:100%;overflow:hidden">${siteScreen(0.9, 'Websites that bring in customers')}</div></div>
<div class="card abs" style="left:398px;top:40px;width:212px">
<div class="hd"><span class="mono">Page structure</span>${icon('Network', 13, 1.75, C.teal)}</div>
<div style="padding:12px 14px;font-size:11.5px"><div class="row"><span class="ico" style="width:22px;height:22px">${icon('House', 12)}</span><b style="font-weight:600">Home</b></div>
${['Services', 'Our work', 'About', 'Contact'].map((t, i) => `<div class="row" style="margin:6px 0 0 10px;padding-left:12px;border-left:1.5px solid ${C.tint}"><span style="width:6px;height:6px;border-radius:50%;background:${i === 3 ? C.orange : C.teal}"></span>${t}</div>`).join('')}</div></div>
<div class="card dark abs" style="left:420px;top:300px;width:190px;padding:12px 14px">
<div class="mono" style="color:#9FD3C7">Launch preparation</div>
${['Responsive check', 'Speed and SEO', 'Forms tested'].map((t, i) => `<div class="row" style="margin-top:8px;font-size:11.5px"><span class="chk${i < 2 ? '' : ' off'}" style="width:15px;height:15px;${i < 2 ? '' : 'border-color:rgba(255,255,255,.35)'}">${i < 2 ? icon('Check', 9, 3) : ''}</span>${t}</div>`).join('')}</div>
<div class="card abs" style="left:58px;top:400px;width:250px;padding:10px 12px"><div class="row" style="gap:6px">${tag('Desktop', 'ok')}${tag('Tablet')}${tag('Phone')}</div></div>` }),

  // 03 HOME-ROW-APP 641×480: hero phone with prototype links to two smaller screens and UX notes.
  'home-row-app': () => page({ w: 641, h: 480, bg: C.soft, css: EXTRA_CSS + `.canvas{background-image:radial-gradient(rgba(13,95,83,.12) 1px,transparent 1px);background-size:16px 16px}`, body: `
<div class="abs canvas" style="inset:0"></div>
<div class="abs mono" style="left:236px;top:22px;color:${C.teal}">Prototype · v2</div>
${phone(`<div style="padding:30px 13px 0"><div class="row" style="justify-content:space-between"><span class="mono" style="font-size:7.5px;color:${C.muted}">Good morning</span>${icon('Bell', 12)}</div>
<div class="disp" style="font-size:18px;margin-top:6px">Your orders</div>
<div style="margin-top:10px;border-radius:12px;background:${C.teal};color:#fff;padding:12px"><div class="mono" style="font-size:7.5px;color:#BFE3DA">Arriving today</div><div style="font-size:13px;font-weight:600;margin-top:4px">Order #2048</div><div style="margin-top:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.25)"><div style="width:70%;height:100%;border-radius:2px;background:#fff"></div></div></div>
${[['Repeat last order', 'RotateCcw'], ['Track a delivery', 'MapPin'], ['Help and support', 'MessageCircle']].map(([t, i]) => `<div class="row" style="margin-top:8px;padding:9px;border-radius:10px;background:#fff;border:1px solid ${C.line};font-size:10.5px"><span style="color:${C.teal}">${icon(i, 13)}</span><span style="flex:1">${t}</span>${icon('ChevronRight', 11)}</div>`).join('')}
<div class="row" style="position:absolute;left:0;right:0;bottom:0;justify-content:space-around;padding:10px 0 12px;border-top:1px solid ${C.line};background:#fff">${['House', 'Search', 'ShoppingBag', 'User'].map((i, k) => `<span style="color:${k ? '#A39E99' : C.teal}">${icon(i, 14)}</span>`).join('')}</div></div>`, 'left:226px;top:44px;width:190px;height:400px')}
${[['left:44px;top:96px', 'Sign in'], ['left:470px;top:96px', 'Order detail']].map(([pos, t]) => `<div class="abs" style="${pos};width:126px"><div class="mono" style="color:${C.muted};font-size:8.5px;margin-bottom:6px">${t}</div><div style="height:250px;background:#fff;border-radius:16px;border:1px solid ${C.line};padding:14px 10px;box-shadow:0 12px 26px -18px rgba(8,59,52,.4)">
<div style="width:26px;height:26px;border-radius:8px;background:${C.soft}"></div>${sk('80%', 'margin-top:12px')}${sk('55%', 'margin-top:6px')}<div style="margin-top:14px;height:24px;border-radius:999px;border:1px solid ${C.line}"></div><div style="margin-top:8px;height:24px;border-radius:999px;background:${C.ink}"></div>${sk('70%', 'margin-top:14px')}${sk('45%', 'margin-top:6px')}</div></div>`).join('')}
<svg class="abs" style="left:170px;top:210px" width="56" height="30"><path d="M4 15 H46" stroke="${C.orange}" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/><path d="M42 10 L49 15 L42 20" stroke="${C.orange}" stroke-width="1.6" fill="none"/></svg>
<svg class="abs" style="left:416px;top:210px" width="56" height="30"><path d="M4 15 H46" stroke="${C.orange}" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/><path d="M42 10 L49 15 L42 20" stroke="${C.orange}" stroke-width="1.6" fill="none"/></svg>
<div class="sticky" style="left:30px;top:372px;width:160px;background:#FFF1E6;transform:rotate(-2deg)"><b style="font-weight:600">UX note</b><br>Bigger tap targets on the order list</div>
<div class="sticky" style="left:446px;top:372px;width:172px;background:#fff;transform:rotate(1.5deg)"><span class="mono" style="font-size:8px;color:${C.teal}">Build</span><br>Flutter · iOS and Android</div>` }),

  // 04 HOME-CTA 713×534 (frame can crop at the sides at md+; key content kept central).
  'home-cta': () => page({ w: 713, h: 534, bg: '#E7E4DF', css: EXTRA_CSS, body: `
<div class="grain" style="opacity:.7"></div>
<div class="paper" style="left:96px;top:70px;width:282px;height:400px;transform:rotate(-3deg);padding:24px">
<div class="mono" style="color:${C.muted}">Project brief</div><div class="disp" style="font-size:22px;margin-top:8px">New website for our clinic</div>
${[['Goal', 'More appointment enquiries'], ['Pages', 'Home, services, doctors, contact'], ['Must have', 'WhatsApp, Google Maps, booking form'], ['Timeline', 'Within a month']].map(([k, v]) => `<div style="margin-top:14px;border-top:1px solid ${C.line};padding-top:9px"><div class="mono" style="font-size:8.5px;color:${C.muted}">${k}</div><div style="font-size:13px;margin-top:3px">${v}</div></div>`).join('')}</div>
<div class="card white abs" style="left:400px;top:96px;width:232px;transform:rotate(1.5deg)">
<div class="hd"><span class="mono">Free consultation</span>${icon('CalendarDays', 14, 1.75, C.teal)}</div>
<div style="padding:12px 14px"><div class="t">Discovery call</div><div class="s">30 minutes · video or phone</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px">${['10:00', '11:30', '15:00'].map((t, i) => `<span style="text-align:center;padding:6px 0;border-radius:8px;font-size:11px;${i === 1 ? `background:${C.ink};color:#fff` : `border:1px solid ${C.line}`}">${t}</span>`).join('')}</div></div></div>
<div class="card abs" style="left:384px;top:316px;width:262px;padding:12px 14px;transform:rotate(-1deg)">
<div class="row"><span class="ico" style="background:#E8F7EE;color:#1F8A4C">${icon('MessageCircle', 14)}</span><div class="col" style="flex:1"><span class="t" style="font-size:12px">WhatsApp</span><span class="s">“Hi, I’d like a quote for a website.”</span></div></div></div>
<div class="abs" style="left:420px;top:430px;width:200px;height:9px;border-radius:5px;background:#2A2829;transform:rotate(-8deg)"></div><div class="abs" style="left:612px;top:418px;width:22px;height:9px;border-radius:0 5px 5px 0;background:${C.orange};transform:rotate(-8deg)"></div>` }),

  // 05 SERVICES-HERO 1297×478: planning wall across the four process steps, all seven services represented.
  'services-hero': () => page({ w: 1297, h: 478, bg: '#EDEAE5', css: EXTRA_CSS + `.wall{position:absolute;inset:0;background-image:radial-gradient(rgba(0,0,0,.07) 1px,transparent 1px);background-size:16px 16px}`, body: `
<div class="wall"></div>
${[['Discover', 'Search', [['Website goals and pages', '#fff', 'Website'], ['Store: products and payments', C.soft, 'E-commerce']]], ['Design', 'PenTool', [['Wireframes for the app', '#FFF1E6', 'Mobile app'], ['Design system and colours', '#fff', 'UI/UX'], ['Checkout flow review', C.soft, 'E-commerce']]], ['Build & test', 'Code2', [['Admin dashboard and APIs', '#fff', 'Software'], ['Flutter app on test devices', C.soft, 'Mobile app'], ['Speed and SEO checks', '#fff', 'SEO']]], ['Launch & support', 'Rocket', [['Hosting, SSL and email', C.soft, 'Hosting'], ['Monthly updates and backups', '#fff', 'Maintenance']]]].map(([h, i, cards], k) => `
<div class="abs" style="left:${64 + k * 300}px;top:52px;width:278px">
<div class="row" style="gap:10px"><span class="ico" style="${k === 3 ? `background:#FFF1E6;color:${C.orange}` : ''}">${icon(i, 14)}</span><span class="mono" style="font-size:11px">${String(k + 1).padStart(2, '0')} ${h}</span></div>
<div style="height:1.5px;background:${C.teal};opacity:.25;margin:14px 0 4px"></div>
${cards.map(([t, bg, tg], j) => `<div class="sticky" style="position:relative;margin-top:12px;background:${bg};border:1px solid ${C.line};transform:rotate(${((k + j) % 3) - 1}deg);font-size:14px;padding:14px 14px 16px"><span style="font-weight:600">${t}</span><div class="row" style="margin-top:10px;gap:6px">${tag(tg, j === 0 ? 'ok' : '')}</div></div>`).join('')}</div>`).join('')}
<div class="card dark abs" style="left:964px;top:352px;width:270px;padding:14px 16px"><div class="row"><span class="ico">${icon('Users', 14)}</span><div class="col"><span class="t" style="font-size:13px">One team, start to finish</span><span class="s">Designers and developers you talk to directly</span></div></div></div>` }),

  // SERVICES-HERO mobile variant 375×281 (4:3): the four stages as a 2×2 board, one card each, legible at phone width.
  'services-hero-mobile': () => page({ w: 375, h: 281, bg: '#EDEAE5', css: EXTRA_CSS + `.wall{position:absolute;inset:0;background-image:radial-gradient(rgba(0,0,0,.07) 1px,transparent 1px);background-size:12px 12px}`, body: `
<div class="wall"></div>
${[['Discover', 'Search', 'Website goals and pages', '#fff', 'Website'], ['Design', 'PenTool', 'Wireframes for the app', '#FFF1E6', 'Mobile app'], ['Build & test', 'Code2', 'Admin dashboard and APIs', '#fff', 'Software'], ['Launch & support', 'Rocket', 'Hosting, SSL and email', C.soft, 'Hosting']].map(([h, i, t, bg, tg], k) => `
<div class="abs" style="left:${18 + (k % 2) * 174}px;top:${20 + Math.floor(k / 2) * 126}px;width:165px">
<div class="row" style="gap:6px"><span class="ico" style="width:20px;height:20px;${k === 3 ? `background:#FFF1E6;color:${C.orange}` : ''}">${icon(i, 11)}</span><span class="mono" style="font-size:8px">${String(k + 1).padStart(2, '0')} ${h}</span></div>
<div style="height:1px;background:${C.teal};opacity:.25;margin:8px 0 0"></div>
<div class="sticky" style="position:relative;margin-top:8px;background:${bg};border:1px solid ${C.line};transform:rotate(${(k % 3) - 1}deg);font-size:11.5px;padding:10px 10px 11px"><span style="font-weight:600">${t}</span><div class="row" style="margin-top:7px;gap:5px">${tag(tg, k === 0 ? 'ok' : '')}</div></div></div>`).join('')}` }),

  // 13 ABOUT-HERO 705×705 (frame is square at md+, edges may trim): desk flat-lay of process artefacts, monochrome with teal.
  'about-hero': () => page({ w: 705, h: 705, bg: '#E9E6E1', css: EXTRA_CSS, body: `
<div class="grain" style="opacity:.8"></div>
<div class="paper" style="left:110px;top:90px;width:300px;height:400px;transform:rotate(-6deg);padding:22px">
<div class="mono" style="color:${C.muted}">Wireframe · Home</div>
<div style="margin-top:14px;height:110px;border:1.5px solid #CFCAC3;border-radius:6px;background:repeating-linear-gradient(45deg,transparent 0 9px,#F1EEEA 9px 10px)"></div>
${sk('85%', 'margin-top:14px;background:#DDD8D1')}${sk('60%', 'margin-top:7px;background:#DDD8D1')}
<div style="margin-top:14px;width:46%;height:26px;border:1.5px solid #CFCAC3;border-radius:999px"></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px">${[0, 1, 2].map(() => '<div style="height:60px;border:1.5px solid #CFCAC3;border-radius:5px"></div>').join('')}</div>
<svg class="abs" style="left:150px;top:150px" width="120" height="60"><path d="M6 40 C 30 8, 70 8, 104 30" stroke="${C.teal}" stroke-width="2" fill="none"/><path d="M96 22 L106 31 L94 35" stroke="${C.teal}" stroke-width="2" fill="none"/></svg></div>
<div class="paper" style="left:360px;top:150px;width:236px;height:300px;transform:rotate(4deg);padding:18px;background:#fff">
<div class="mono" style="color:${C.muted}">Brand palette</div>
<div class="col" style="gap:8px;margin-top:12px">${[[C.teal, 'Teal', '#0D5F53'], [C.tint, 'Tint', '#CFE5E0'], ['#3E3C3D', 'Graphite', '#3E3C3D'], [C.orange, 'Accent', '#FF6F00']].map(([c, n, h]) => `<div class="row"><span style="width:44px;height:30px;border-radius:5px;background:${c}"></span><div class="col"><span style="font-size:12px;font-weight:600">${n}</span><span class="mono" style="font-size:8px;color:${C.muted};letter-spacing:.02em">${h}</span></div></div>`).join('')}</div>
<div class="mono" style="color:${C.muted};margin-top:16px">Type</div><div class="disp" style="font-size:30px;margin-top:4px">Aa</div></div>
${phone(`<div style="padding-top:22px">${siteScreen(0.5).replace('grid-template-columns:1.1fr 1fr', 'grid-template-columns:1fr').replace('repeat(3,1fr)', 'repeat(2,1fr)')}</div>`, 'left:400px;top:400px;width:132px;height:268px;transform:rotate(-8deg)')}
<div class="sticky" style="left:140px;top:500px;width:236px;background:#FFFEFC;transform:rotate(3deg);font-size:13px"><span class="mono" style="font-size:8px;color:${C.teal}">Our rule</span><br><b style="font-weight:600">Talk to the people building it.</b></div>
<div class="abs" style="left:90px;top:610px;width:250px;height:10px;border-radius:5px;background:#2A2829;transform:rotate(-14deg)"></div><div class="abs" style="left:330px;top:556px;width:24px;height:10px;border-radius:0 5px 5px 0;background:${C.orange};transform:rotate(-14deg)"></div>` }),

  // 14 ABOUT-MEDIA 933×700: a remote planning session (non-identifying initials) beside the project timeline.
  'about-media': () => page({ w: 933, h: 700, bg: C.soft, css: EXTRA_CSS, body: `
<div class="grain"></div>
<div class="card white abs" style="left:64px;top:96px;width:500px;overflow:hidden">
<div class="hd"><span class="t">Weekly project check-in</span><span class="row" style="gap:6px;font-size:11px;color:${C.muted}"><span class="dot o"></span>Video call</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:14px">
${[['You', 'Project owner', '#3E3C3D'], ['D', 'Designer', C.teal], ['DV', 'Developer', '#5B6E6A'], ['PM', 'Project lead', '#7A7579']].map(([i, r, c]) => `<div style="height:132px;border-radius:10px;background:linear-gradient(160deg,#F1EFEC,#E2DED8);position:relative"><div style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:${c};color:#fff;display:flex;align-items:center;justify-content:center;font-family:'DM Mono',monospace;font-size:14px">${i}</div><span class="pill" style="position:absolute;left:8px;bottom:8px">${r}</span></div>`).join('')}</div>
<div class="row" style="justify-content:center;gap:10px;padding:0 0 14px">${['Mic', 'Video', 'MonitorUp', 'MessageSquare'].map((i) => `<span style="width:32px;height:32px;border-radius:50%;border:1px solid ${C.line};display:flex;align-items:center;justify-content:center">${icon(i, 14)}</span>`).join('')}<span style="width:32px;height:32px;border-radius:50%;background:#D93025;color:#fff;display:flex;align-items:center;justify-content:center">${icon('PhoneOff', 14)}</span></div></div>
<div class="card abs" style="left:520px;top:150px;width:350px">
<div class="hd"><span class="mono">Agenda</span>${icon('ListChecks', 13, 1.75, C.teal)}</div>
${li('Review the new home page design', '', { check: true })}${li('Agree the launch checklist', '', { check: true })}${li('Next: content for the services pages', '', { check: false })}</div>
<div class="card dark abs" style="left:520px;top:372px;width:350px;padding:16px">
<div class="mono" style="color:#9FD3C7">Timeline</div>
<div class="row" style="margin-top:14px;gap:0">${['Discover', 'Design', 'Build', 'Launch'].map((t, i) => `<div class="col" style="flex:1;gap:7px"><div style="height:6px;border-radius:3px;margin-right:4px;background:${i < 2 ? '#9FD3C7' : i === 2 ? 'rgba(159,211,199,.45)' : 'rgba(255,255,255,.15)'}"></div><span style="font-size:11px;${i < 3 ? '' : 'opacity:.6'}">${t}</span></div>`).join('')}</div>
<div class="row" style="margin-top:14px;font-size:11.5px;color:rgba(244,242,239,.75)">${icon('MessageCircle', 13)}Updates on WhatsApp after every milestone</div></div>
<div class="sticky" style="left:560px;top:560px;width:250px;background:#FFFEFC;transform:rotate(-2deg);font-size:13px"><span class="mono" style="font-size:8px;color:${C.teal}">Decision</span><br>Launch after the content review</div>` }),
};
