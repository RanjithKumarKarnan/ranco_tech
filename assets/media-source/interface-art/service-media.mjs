// SERVICE-*-HERO (633×633, 1:1) and SERVICE-*-CTA (713×534, 4:3; flush frame may crop sides at md+).
// Interface art in the same system as rows/features; each hero has its own structure.
import { C, icon, page, li, browser, phone, sk } from './lib.mjs';
import { EXTRA_CSS, siteScreen } from './scenes.mjs';

const S = 633;
const tag = (t, cls = '') => `<span class="pill ${cls}">${t}</span>`;
const mini = (s) => siteScreen(s).replace('grid-template-columns:1.1fr 1fr', 'grid-template-columns:1fr').replace('repeat(3,1fr)', 'repeat(2,1fr)');

export const heroes = {
  'web-development': () => page({ w: S, h: S, bg: C.soft, css: EXTRA_CSS, body: `
${browser('yourbusiness.in', siteScreen(1), 'position:absolute;left:40px;top:56px;width:470px;height:350px')}
${phone(`<div style="padding-top:24px">${mini(0.58)}</div>`, 'left:430px;top:220px;width:150px;height:304px')}
<div class="card abs" style="left:40px;top:430px;width:250px">
<div class="hd"><span class="mono">Build progress</span>${tag('Week 2', 'ok')}</div>
${li('Layouts approved', '', { check: true })}${li('Pages built in React', '', { check: true })}${li('CMS and forms', '', { check: false })}</div>
<div class="card dark abs" style="left:306px;top:548px;width:250px;padding:11px 13px"><div class="mono" style="color:#9FD3C7">Navigation</div><div class="row" style="margin-top:7px;gap:6px;font-size:10.5px;flex-wrap:wrap"><span>Home</span>·<span>Services</span>·<span>Work</span>·<span>Contact</span></div></div>` }),

  'mobile-app-development': () => page({ w: S, h: S, bg: C.warm, css: EXTRA_CSS, body: `
<div class="blob" style="left:180px;top:90px;width:300px;height:300px;background:${C.tint};opacity:.7"></div>
${phone(`<div style="padding:32px 14px 0"><div class="row" style="justify-content:space-between"><span class="disp" style="font-size:19px">Book a class</span>${icon('SlidersHorizontal', 14)}</div>
<div class="row" style="margin-top:10px;gap:5px">${['All', 'Yoga', 'Strength', 'Dance'].map((t, i) => `<span class="pill${i === 1 ? ' solid' : ''}" style="font-size:8px">${t}</span>`).join('')}</div>
${[['07:00', 'Morning yoga', '8 spots left', 1], ['09:30', 'Gentle stretch', 'Waitlist', 0], ['18:00', 'Evening flow', '3 spots left', 0]].map(([t, n, s, a]) => `<div class="row" style="margin-top:9px;padding:10px;border-radius:12px;gap:10px;${a ? `background:${C.teal};color:#fff` : `background:#fff;border:1px solid ${C.line}`}"><span class="mono" style="font-size:9px;${a ? 'color:#BFE3DA' : `color:${C.muted}`}">${t}</span><div class="col" style="flex:1"><span style="font-size:11.5px;font-weight:600">${n}</span><span style="font-size:9.5px;opacity:.7">${s}</span></div>${icon('ChevronRight', 12)}</div>`).join('')}
<div class="btn" style="width:100%;margin-top:12px;height:32px">Reserve my spot</div>
<div class="row" style="position:absolute;left:0;right:0;bottom:0;justify-content:space-around;padding:12px 0 16px;border-top:1px solid ${C.line};background:#fff">${['CalendarDays', 'Search', 'Ticket', 'User'].map((i, k) => `<span style="color:${k ? '#A39E99' : C.teal}">${icon(i, 15)}</span>`).join('')}</div></div>`, 'left:200px;top:60px;width:220px;height:450px')}
<div class="card abs" style="left:30px;top:120px;width:176px">
<div class="hd"><span class="mono">Screens</span>${tag('12', 'ok')}</div>
${li('Onboarding', '<span class="dot"></span>')}${li('Class list', '<span class="dot"></span>')}${li('Payment', '<span class="dot o"></span>')}</div>
<div class="card dark abs" style="left:420px;top:300px;width:186px;padding:12px 14px"><div class="mono" style="color:#9FD3C7">Build</div>
<div class="row" style="margin-top:8px;font-size:11.5px">${icon('Layers', 13)}Flutter · one codebase</div><div class="row" style="margin-top:8px;gap:6px">${tag('iOS')}${tag('Android')}</div></div>
<div class="card abs" style="left:30px;top:540px;width:200px;padding:11px 13px"><div class="row"><span class="ico">${icon('Smartphone', 14)}</span><div class="col"><span class="t" style="font-size:12px">Device testing</span><span class="s">Small and large screens</span></div></div></div>` }),

  'ecommerce-development': () => page({ w: S, h: S, bg: C.soft, css: EXTRA_CSS, body: `
<div class="card white abs" style="left:40px;top:50px;width:400px;overflow:hidden">
<div class="chrome"><i></i><i></i><i></i><span class="url">shop.yourbusiness.in/linen-tote</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px">
<div style="aspect-ratio:1/1.1;border-radius:8px;background:linear-gradient(160deg,${C.tint},#EEF5F2);position:relative"><span class="abs" style="left:24%;top:22%;width:52%;height:58%;border-radius:40% 40% 10px 10px;background:#fff;box-shadow:0 10px 20px -12px rgba(0,0,0,.3)"></span><span class="abs" style="left:38%;top:12%;width:24%;height:20%;border:4px solid #fff;border-bottom:0;border-radius:40px 40px 0 0"></span></div>
<div><div class="mono" style="color:${C.muted};font-size:8.5px">Bags</div><div class="disp" style="font-size:20px;margin-top:6px">Linen tote bag</div><div style="font-size:15px;font-weight:600;margin-top:8px">₹890</div>
<div class="row" style="margin-top:10px;gap:5px">${['Natural', 'Teal', 'Black'].map((c, i) => `<span class="pill${i === 0 ? ' ok' : ''}" style="font-size:8px">${c}</span>`).join('')}</div>
<div class="btn" style="width:100%;margin-top:14px;height:30px">Add to cart</div><div class="row" style="margin-top:9px;font-size:10px;color:${C.muted}">${icon('Truck', 12, 1.75, C.teal)}Free delivery over ₹999</div></div></div></div>
<div class="card abs" style="left:380px;top:290px;width:220px">
<div class="hd"><span class="mono">New order</span>${icon('BellRing', 13, 1.75, C.orange)}</div>
${li('Linen tote bag ×1', '<span class="s">₹890</span>')}${li('Paid with UPI', tag('Paid', 'ok'))}
<div style="padding:10px 12px;border-top:1px solid ${C.line}"><div class="btn t2" style="width:100%;height:28px">Print packing slip</div></div></div>
<div class="card dark abs" style="left:56px;top:470px;width:290px;padding:12px 14px"><div class="mono" style="color:#9FD3C7">Inventory</div>
<div class="row" style="margin-top:8px;justify-content:space-between;font-size:11.5px"><span>Linen tote · Natural</span><span class="pill">In stock</span></div>
<div class="row" style="margin-top:7px;justify-content:space-between;font-size:11.5px"><span>Linen tote · Teal</span><span class="pill" style="border-color:rgba(255,111,0,.6);color:#FFB27A">Low stock</span></div></div>` }),

  'custom-software-development': () => page({ w: S, h: S, bg: '#E4EEEB', css: EXTRA_CSS, body: `
<div class="card white abs" style="left:40px;top:44px;width:430px;height:330px;padding:16px;transform:none">
<div class="row" style="justify-content:space-between"><span class="disp" style="font-size:18px">Modules</span>${tag('Your system', 'ok')}</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">
${[['Users', 'Leads'], ['Contact', 'Customers'], ['Boxes', 'Inventory'], ['Receipt', 'Billing'], ['BarChart3', 'Reports'], ['GitBranch', 'Automations']].map(([i, t], k) => `<div style="border:1px solid ${C.line};border-radius:10px;padding:12px;${k === 5 ? `background:${C.soft}` : ''}"><span class="ico">${icon(i, 14)}</span><div style="font-size:12px;font-weight:600;margin-top:10px">${t}</div>${sk('70%', 'margin-top:7px;height:4px')}</div>`).join('')}</div></div>
<div class="card abs" style="left:150px;top:300px;width:440px;padding:16px">
<div class="row" style="justify-content:space-between"><span class="mono">Release pipeline</span>${icon('GitMerge', 13, 1.75, C.teal)}</div>
<div class="row" style="margin-top:14px;gap:0">${[['Plan', 2], ['Build', 2], ['Test', 1], ['Deploy', 0]].map(([t, st], i) => `<div class="col" style="flex:1;gap:8px;align-items:flex-start"><div class="row" style="width:100%;gap:0"><span class="chk${st === 2 ? '' : ' off'}" style="width:20px;height:20px;${st === 1 ? `border-color:${C.orange}` : ''}">${st === 2 ? icon('Check', 11, 3) : ''}</span>${i < 3 ? `<span style="flex:1;height:1.5px;background:${st === 2 ? C.teal : '#DCD7D1'}"></span>` : ''}</div><span style="font-size:12px;font-weight:600">${t}</span><span class="s" style="font-size:10px">${['Scope agreed', 'Sprints', 'In progress', 'Staging → live'][i]}</span></div>`).join('')}</div></div>
<div class="card dark abs" style="left:56px;top:480px;width:250px;padding:12px 14px"><div class="mono" style="color:#9FD3C7">Integrations</div><div class="row" style="margin-top:8px;gap:6px;flex-wrap:wrap">${tag('Payments')}${tag('CRM')}${tag('WhatsApp')}${tag('Accounting')}</div></div>` }),

  'ui-ux-design': () => page({ w: S, h: S, bg: '#EDEBE7', css: EXTRA_CSS + `.canvas{background-image:radial-gradient(rgba(0,0,0,.08) 1px,transparent 1px);background-size:14px 14px}`, body: `
<div class="abs canvas" style="inset:0"></div>
${[['Sketch', 'left:40px;top:100px', 0], ['Wireframe', 'left:228px;top:100px', 1], ['Interface', 'left:416px;top:100px', 2]].map(([n, pos, k]) => `<div class="abs" style="${pos};width:170px"><div class="mono" style="color:${C.muted};margin-bottom:8px">${String(k + 1).padStart(2, '0')} ${n}</div>
<div style="height:330px;border-radius:18px;padding:14px 12px;${k === 0 ? 'background:#FFFEFC;border:1.5px dashed #BDB7AF' : k === 1 ? `background:#fff;border:1px solid ${C.line}` : `background:#fff;border:1px solid ${C.line};box-shadow:0 16px 34px -18px rgba(8,59,52,.45)`}">
${k === 2 ? `<div class="row"><span style="width:12px;height:12px;border-radius:3px;background:${C.teal}"></span><span style="flex:1"></span>${icon('Menu', 12)}</div><div style="margin-top:12px;height:88px;border-radius:10px;background:linear-gradient(150deg,${C.tint},${C.soft})"></div><div class="disp" style="font-size:15px;margin-top:10px">Find a doctor near you</div><div style="margin-top:9px;height:26px;border:1px solid ${C.line};border-radius:999px;font-size:9px;color:${C.muted};display:flex;align-items:center;padding:0 10px;gap:5px">${icon('Search', 10)}Speciality or name</div><div class="btn" style="width:100%;margin-top:8px;height:26px">Search</div><div class="row" style="margin-top:10px;gap:5px"><span class="pill ok" style="font-size:7.5px">Cardiology</span><span class="pill" style="font-size:7.5px">Dental</span></div>`
    : `<div style="height:10px;width:40%;border-radius:3px;background:${k ? '#E4E0DB' : 'transparent'};${k ? '' : 'border-bottom:1.5px solid #9C968E'}"></div><div style="margin-top:14px;height:88px;border-radius:${k ? 8 : 4}px;${k ? 'background:repeating-linear-gradient(45deg,transparent 0 8px,#F1EEEA 8px 9px);border:1.5px solid #D9D4CE' : 'border:1.5px solid #9C968E'}"></div>${[0, 1, 2].map((j) => `<div style="margin-top:${j ? 7 : 12}px;height:6px;width:${[88, 70, 52][j]}%;border-radius:3px;${k ? 'background:#E4E0DB' : 'border-bottom:1.5px solid #9C968E'}"></div>`).join('')}<div style="margin-top:14px;height:26px;border-radius:999px;border:1.5px solid ${k ? '#D9D4CE' : '#9C968E'}"></div><div style="margin-top:8px;height:26px;border-radius:999px;${k ? 'background:#D9D4CE' : 'border:1.5px solid #9C968E'}"></div>`}</div></div>`).join('')}
<svg class="abs" style="left:205px;top:250px" width="30" height="20"><path d="M2 10 H22" stroke="${C.orange}" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M18 5 L24 10 L18 15" stroke="${C.orange}" stroke-width="1.6" fill="none"/></svg>
<svg class="abs" style="left:393px;top:250px" width="30" height="20"><path d="M2 10 H22" stroke="${C.orange}" stroke-width="1.6" stroke-dasharray="3 3"/><path d="M18 5 L24 10 L18 15" stroke="${C.orange}" stroke-width="1.6" fill="none"/></svg>
<div class="card dark abs" style="left:40px;top:486px;width:553px;padding:12px 16px"><div class="row" style="gap:14px"><span class="mono" style="color:#9FD3C7">Prototype</span><span style="font-size:12px">Tap “Search” → results → doctor profile → book</span><span style="flex:1"></span>${icon('MousePointer2', 14, 1.75, '#F4F2EF')}</div></div>` }),

  'seo-services': () => page({ w: S, h: S, bg: C.soft, css: EXTRA_CSS, body: `
<div class="card white abs" style="left:40px;top:50px;width:470px;padding:18px">
<div class="row" style="gap:10px;height:38px;border:1px solid ${C.line};border-radius:999px;padding:0 16px">${icon('Search', 15, 1.75, C.muted)}<span style="font-size:13px">web design company in trichy</span></div>
<div style="margin-top:18px"><div class="row" style="gap:8px"><span style="width:22px;height:22px;border-radius:50%;background:${C.soft};display:flex;align-items:center;justify-content:center;color:${C.teal}">${icon('Globe', 12)}</span><div class="col"><span style="font-size:11.5px">Your business</span><span class="s" style="font-size:10.5px">yourbusiness.in › services</span></div></div>
<div style="font-size:17px;color:#1A4FB0;margin-top:8px;font-weight:500">Website Design &amp; Development in Trichy | Your business</div>
<div class="s" style="font-size:12px;margin-top:5px;line-height:1.45">Fast, mobile-friendly websites for schools, clinics and local businesses. Free quote and a clear timeline.</div>
<div class="col" style="margin-top:10px;border-top:1px solid ${C.line}">${['How long does a website take?', 'Do you offer maintenance?'].map((q) => `<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid ${C.line};font-size:12px">${q}${icon('ChevronDown', 13)}</div>`).join('')}</div></div>
<div class="row s" style="margin-top:10px;font-size:10.5px">${icon('Sparkles', 12, 1.75, C.orange)}Preview of a search listing with FAQ rich result</div></div>
<div class="card abs" style="left:330px;top:350px;width:262px">
<div class="hd"><span class="mono">Website audit</span>${tag('In progress', 'ok')}</div>
${li('Titles and meta', tag('Done', 'ok'), { check: true })}${li('Schema markup', tag('Done', 'ok'), { check: true })}${li('Core Web Vitals', tag('Next'), { check: false })}</div>
<div class="card dark abs" style="left:56px;top:430px;width:250px;padding:12px 14px"><div class="mono" style="color:#9FD3C7">Content plan</div>
${['Location page: Trichy', 'Blog: choosing a website', 'Service page refresh'].map((t, i) => `<div class="row" style="margin-top:8px;font-size:11.5px"><span class="mono" style="font-size:9px;color:#9FD3C7">W${i + 1}</span>${t}</div>`).join('')}</div>` }),

  'hosting-maintenance': () => page({ w: S, h: S, bg: C.tealDeep, css: EXTRA_CSS, body: `
<div class="grain"></div>
<div class="card white abs" style="left:40px;top:48px;width:400px;overflow:hidden">
<div class="hd"><span class="t">System overview</span><span class="row" style="gap:6px;font-size:11px;color:${C.muted}"><span class="dot"></span>All checks passing</span></div>
${[['Globe', 'Website', 'Responding normally'], ['Database', 'Database', 'Backed up last night'], ['Lock', 'SSL certificate', 'Auto-renew on'], ['Mail', 'Business email', 'Delivering'], ['DatabaseBackup', 'Backups', 'Weekly, kept off-site']].map(([i, t, s]) => li(t, tag('OK', 'ok'), { ico: i, sub: s })).join('')}</div>
<div class="card abs" style="left:330px;top:350px;width:262px">
<div class="hd"><span class="mono">Update queue</span>${icon('RefreshCw', 13, 1.75, C.teal)}</div>
${li('WordPress core', tag('Tested', 'ok'), { sub: 'On staging first' })}${li('Plugins ×4', tag('Scheduled'), { sub: 'Sunday 02:00' })}</div>
<div class="card dark abs" style="left:56px;top:438px;width:250px;padding:12px 14px;background:#0F2E29"><div class="mono" style="color:#9FD3C7">Maintenance calendar</div>
<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px">${Array.from({ length: 14 }, (_, d) => `<span style="height:20px;border-radius:4px;${d % 7 === 6 ? `background:${d === 13 ? C.orange : '#9FD3C7'}` : 'background:rgba(255,255,255,.08)'}"></span>`).join('')}</div></div>` }),
};

// CTA images: dark monochrome field (complements the teal split panel), a service-specific brief and a call card.
const briefs = {
  'web-development': ['Website brief', 'Redesign of our school website', [['Pages', 'Home, admissions, gallery, contact'], ['Must have', 'Mobile-first, fast, easy to update'], ['Timeline', '1–3 weeks']], 'Globe'],
  'mobile-app-development': ['App brief', 'Booking app for our studio', [['Platforms', 'iOS and Android'], ['Features', 'Bookings, payments, reminders'], ['Admin', 'Web dashboard for staff']], 'Smartphone'],
  'ecommerce-development': ['Store brief', 'Online shop for handmade goods', [['Platform', 'Shopify or WooCommerce'], ['Payments', 'UPI, cards and COD'], ['Catalogue', 'Around 80 products']], 'ShoppingCart'],
  'custom-software-development': ['Software brief', 'One system for leads and billing', [['Users', 'Admin, managers, staff'], ['Replace', 'Spreadsheets and manual invoices'], ['Connect', 'Payments and WhatsApp']], 'Code2'],
  'ui-ux-design': ['Design brief', 'Simpler sign-up for our app', [['Problem', 'Too many steps to register'], ['Deliver', 'Flows, wireframes, prototype'], ['Tools', 'Figma, handoff to developers']], 'PenTool'],
  'seo-services': ['SEO brief', 'Get found by local customers', [['Focus', 'Local search and service pages'], ['Start with', 'Technical audit'], ['Report', 'Monthly, with next steps']], 'TrendingUp'],
  'hosting-maintenance': ['Care brief', 'Look after our website for us', [['Covers', 'Hosting, SSL, domain, email'], ['Monthly', 'Updates, backups, small edits'], ['Contact', 'WhatsApp for quick changes']], 'ServerCog'],
};

export const ctas = Object.fromEntries(Object.entries(briefs).map(([slug, [label, title, rows, ic]], n) => [slug, () => page({ w: 713, h: 534, bg: '#1C1B1B', css: EXTRA_CSS, body: `
<div class="grain" style="opacity:.25"></div>
<div class="paper" style="left:104px;top:72px;width:284px;height:390px;transform:rotate(${n % 2 ? 2.5 : -2.5}deg);padding:24px">
<div class="row" style="justify-content:space-between"><span class="mono" style="color:${C.muted}">${label}</span><span style="color:#3E3C3D">${icon(ic, 16)}</span></div>
<div class="disp" style="font-size:23px;margin-top:10px">${title}</div>
${rows.map(([k, v]) => `<div style="margin-top:16px;border-top:1px solid ${C.line};padding-top:10px"><div class="mono" style="font-size:8.5px;color:${C.muted}">${k}</div><div style="font-size:13px;margin-top:3px">${v}</div></div>`).join('')}
<div class="row" style="margin-top:20px;gap:8px">${icon('Paperclip', 13, 1.75, C.muted)}<span class="s" style="font-size:11px">Reference sites attached</span></div></div>
<div class="card white abs" style="left:410px;top:${n % 2 ? 290 : 110}px;width:222px;transform:rotate(${n % 2 ? -1.5 : 1.5}deg)">
<div class="hd"><span class="mono">Free consultation</span>${icon('CalendarDays', 14, 1.75, C.teal)}</div>
<div style="padding:12px 14px"><div class="t">30-minute call</div><div class="s">Scope, timeline and quote</div>
<div class="row" style="margin-top:10px;gap:6px">${['Mon', 'Tue', 'Wed'].map((d, i) => `<span style="flex:1;text-align:center;padding:6px 0;border-radius:8px;font-size:11px;${i === n % 3 ? `background:${C.ink};color:#fff` : `border:1px solid ${C.line}`}">${d}</span>`).join('')}</div></div></div>
<div class="abs" style="left:420px;top:${n % 2 ? 160 : 400}px;width:190px;height:9px;border-radius:5px;background:#3A3839;transform:rotate(${n % 2 ? 7 : -7}deg)"></div><div class="abs" style="left:602px;top:${n % 2 ? 182 : 378}px;width:22px;height:9px;border-radius:0 5px 5px 0;background:${C.orange};transform:rotate(${n % 2 ? 7 : -7}deg)"></div>` })]));
