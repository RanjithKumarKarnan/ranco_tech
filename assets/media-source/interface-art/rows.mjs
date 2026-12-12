// SERVICES-ROW-* artwork: 609×456 CSS px (rendered at 2× = 1218×912).
// Every label comes from the service's own offerings/includes in src/data/services.js.
import { C, icon, page, li, browser, phone, sk } from './lib.mjs';

const W = 609, H = 456;

const miniSite = (h = 'Fast, responsive business website') => `
<div style="padding:12px 16px 0" class="row"><span style="width:14px;height:14px;border-radius:4px;background:${C.teal}"></span><span class="t" style="font-size:11px">Your business</span>
<span style="flex:1"></span><span class="s" style="font-size:10px">Home</span><span class="s" style="font-size:10px">Services</span><span class="s" style="font-size:10px">About</span><span class="btn" style="height:20px;font-size:8px;padding:0 9px">Contact</span></div>
<div style="padding:22px 16px 0;display:grid;grid-template-columns:1.1fr .9fr;gap:14px;align-items:center">
<div><div class="mono" style="color:${C.teal}">Welcome</div><div class="disp" style="font-size:22px;margin-top:6px">${h}</div>
<div style="margin-top:10px" class="col">${sk('92%')}${sk('74%', 'margin-top:5px')}</div>
<div class="row" style="margin-top:12px"><span class="btn t2" style="height:22px">Get a quote</span><span class="btn ol" style="height:22px">Our work</span></div></div>
<div style="aspect-ratio:4/3;border-radius:8px;background:linear-gradient(160deg,${C.tint},${C.soft});position:relative;overflow:hidden">
<div class="abs" style="left:14%;top:22%;right:14%;bottom:0;background:#fff;border-radius:6px 6px 0 0;box-shadow:0 6px 16px -8px rgba(0,0,0,.2)"></div></div></div>
<div style="padding:18px 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
${[0, 1, 2].map(() => `<div style="border:1px solid ${C.line};border-radius:6px;padding:9px"><div style="width:16px;height:16px;border-radius:4px;background:${C.soft}"></div>${sk('80%', 'margin-top:8px')}${sk('55%', 'margin-top:4px')}</div>`).join('')}</div>`;

export const rows = {
  'web-development': () => page({ w: W, h: H, bg: C.soft, body: `
${browser('yourbusiness.in', miniSite(), `position:absolute;left:24px;top:30px;width:446px;height:340px`)}
${phone(`<div style="padding:26px 10px 0"><div class="row"><span style="width:10px;height:10px;border-radius:3px;background:${C.teal}"></span><span style="flex:1"></span>${icon('Menu', 12)}</div>
<div class="mono" style="color:${C.teal};margin-top:14px;font-size:7.5px">Welcome</div><div class="disp" style="font-size:15px;margin-top:4px">Fast, responsive business website</div>
${sk('90%', 'margin-top:8px;height:4px')}${sk('70%', 'margin-top:4px;height:4px')}<span class="btn t2" style="height:18px;font-size:7px;margin-top:9px">Get a quote</span>
<div style="margin-top:12px;aspect-ratio:4/3;border-radius:6px;background:linear-gradient(160deg,${C.tint},${C.soft})"></div></div>`, 'left:446px;top:62px;width:136px;height:276px')}
<div class="card abs" style="left:236px;top:268px;width:200px">
<div class="hd"><span class="mono">Launch checklist</span>${icon('Rocket', 13, 1.75, C.orange)}</div>
${li('Mobile-first layout', '', { check: true })}${li('On-page SEO setup', '', { check: true })}${li('Analytics connected', '', { check: true })}${li('SSL and domain', '', { check: false })}</div>` }),

  'mobile-app-development': () => page({ w: W, h: H, bg: C.warm, body: `
${phone(`<div style="padding:28px 12px 0"><div class="mono" style="font-size:7.5px;color:${C.muted}">Tue, 12 Dec</div><div class="disp" style="font-size:17px;margin-top:4px">Book a visit</div>
<div style="margin-top:12px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => `<div style="border-radius:7px;padding:6px 0;text-align:center;font-size:8px;${i === 1 ? `background:${C.teal};color:#fff` : `background:#fff;border:1px solid ${C.line}`}">${d}</div>`).join('')}</div>
<div class="mono" style="font-size:7.5px;margin-top:14px;color:${C.muted}">Available</div>
${['09:30', '11:00', '14:30', '16:00'].map((t, i) => `<div style="margin-top:6px;border-radius:8px;padding:8px 9px;font-size:10px;display:flex;justify-content:space-between;${i === 2 ? `border:1.5px solid ${C.teal};background:${C.soft}` : `background:#fff;border:1px solid ${C.line}`}"><span>${t}</span><span class="s" style="font-size:8.5px">30 min</span></div>`).join('')}
<div class="btn" style="width:100%;margin-top:12px;height:26px">Confirm</div></div>`, 'left:70px;top:36px;width:170px;height:350px')}
${phone(`<div style="padding:28px 12px 0"><div class="row">${icon('ChevronLeft', 12)}<span class="t" style="font-size:11px">Order</span></div>
<div style="margin-top:12px;border-radius:10px;background:${C.soft};height:96px;position:relative;overflow:hidden"><svg class="abs" style="inset:0" viewBox="0 0 136 96" preserveAspectRatio="none"><path d="M12 70 C 40 70, 40 30, 70 34 S 110 20, 124 18" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="124" cy="18" r="4" fill="${C.orange}"/><circle cx="12" cy="70" r="3.5" fill="${C.teal}"/></svg><div class="abs col" style="left:12px;bottom:8px"><div class="mono" style="font-size:7px;color:${C.teal}">Status</div><div class="t" style="font-size:12px">On the way</div></div></div>
${['Order placed', 'Packed', 'Out for delivery'].map((t, i) => `<div class="row" style="margin-top:10px;font-size:10px"><span class="chk${i < 2 ? '' : ' off'}" style="width:13px;height:13px">${i < 2 ? icon('Check', 8, 3) : ''}</span>${t}</div>`).join('')}
<div style="margin-top:14px;display:flex;gap:6px"><span class="pill">Push alerts</span><span class="pill">Maps</span></div></div>`, 'left:258px;top:66px;width:160px;height:330px')}
<div class="card abs" style="right:22px;top:60px;width:170px">
<div class="hd"><span class="mono">Release plan</span><span class="pill ok">Flutter</span></div>
${li('Screens in Figma', '', { check: true })}${li('API & admin panel', '', { check: true })}${li('Device testing', '', { check: false })}${li('Store submission', '', { check: false })}
<div class="row" style="padding:10px 12px;border-top:1px solid ${C.line}"><span class="pill">iOS</span><span class="pill">Android</span></div></div>` }),

  'ecommerce-development': () => page({ w: W, h: H, bg: C.soft, body: `
<div class="card white abs" style="left:26px;top:30px;width:340px;height:396px;overflow:hidden">
<div class="hd"><span class="t">Shop</span><div class="row"><span class="pill">All</span><span class="pill ok">Home</span><span class="pill">Gifts</span></div></div>
<div style="padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
${[['Linen tote bag', '₹890', C.tint], ['Ceramic mug', '₹450', C.warm2], ['Cotton cushion', '₹1,200', '#DDE8E4'], ['Oak tray', '₹1,650', C.warm]].map(([n, p, bg]) => `
<div><div style="aspect-ratio:1/0.82;border-radius:7px;background:${bg};position:relative"><span class="abs" style="left:28%;top:24%;width:44%;height:52%;border-radius:50% 50% 8px 8px;background:rgba(255,255,255,.7)"></span></div>
<div class="row" style="justify-content:space-between;margin-top:6px"><span style="font-size:11px;font-weight:600">${n}</span><span class="s" style="font-size:10.5px">${p}</span></div></div>`).join('')}</div></div>
<div class="card abs" style="right:24px;top:58px;width:216px">
<div class="hd"><span class="mono">Cart · 2 items</span>${icon('ShoppingBag', 14, 1.75, C.teal)}</div>
${li('Linen tote bag', '<span class="s">₹890</span>', { sub: 'Qty 1' })}${li('Ceramic mug', '<span class="s">₹450</span>', { sub: 'Qty 1' })}
<div style="padding:10px 12px;border-top:1px solid ${C.line}"><div class="mono" style="color:${C.muted}">Pay with</div><div class="row" style="margin-top:7px;flex-wrap:wrap"><span class="pill ok">UPI</span><span class="pill">Cards</span><span class="pill">COD</span></div>
<div class="btn" style="width:100%;margin-top:11px">Checkout</div></div></div>
<div class="card dark abs" style="right:30px;top:334px;width:236px;padding:11px 12px">
<div class="row"><span class="ico">${icon('PackageCheck', 14)}</span><div class="col"><span class="t" style="font-size:12px">Order #1042</span><span class="s">Invoice ready</span></div><span style="flex:1"></span><span class="pill">Packed</span></div></div>` }),

  'custom-software-development': () => page({ w: W, h: H, bg: C.warm, body: `
<div class="card white abs" style="left:24px;top:28px;width:420px;height:400px;overflow:hidden;display:grid;grid-template-columns:96px 1fr">
<div style="background:${C.ink};color:#E9E6E2;padding:14px 10px" class="col">
<div class="row" style="gap:6px"><span style="width:12px;height:12px;border-radius:3px;background:${C.teal}"></span><span style="font-size:10.5px;font-weight:600">Workspace</span></div>
${[['LayoutDashboard', 'Overview', 1], ['Users', 'Leads'], ['Boxes', 'Inventory'], ['Receipt', 'Billing'], ['GitBranch', 'Automations'], ['Settings', 'Roles']].map(([i, t, a]) => `<div class="row" style="gap:7px;margin-top:10px;padding:6px 7px;border-radius:6px;font-size:10px;${a ? 'background:rgba(255,255,255,.1)' : 'opacity:.7'}">${icon(i, 12)}${t}</div>`).join('')}</div>
<div style="padding:14px">
<div class="row" style="justify-content:space-between"><span class="disp" style="font-size:17px">Overview</span><span class="pill">This week</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px">
${[['Leads', 'Users', '0,18 13,14 26,17 40,11 53,15 66,9 80,12'], ['Orders', 'ShoppingCart', '0,12 13,16 26,10 40,14 53,8 66,13 80,10'], ['Tasks', 'ListChecks', '0,16 13,12 26,15 40,13 53,17 66,10 80,14']].map(([t, i, pts]) => `<div style="border:1px solid ${C.line};border-radius:8px;padding:9px"><div class="row" style="justify-content:space-between"><span class="mono" style="color:${C.muted}">${t}</span><span style="color:${C.teal}">${icon(i, 12)}</span></div>
<svg viewBox="0 0 80 26" style="width:100%;height:24px;margin-top:8px"><polyline fill="none" stroke="${C.teal}" stroke-width="1.6" points="${pts}"/></svg></div>`).join('')}</div>
<div class="mono" style="margin-top:14px;color:${C.muted}">Workflow</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:7px">
${[['To do', ['Import customer list', 'Quote template']], ['In progress', ['Stock alerts']], ['Done', ['Role permissions', 'Invoice export']]].map(([h, items]) => `<div style="background:#F5F3F0;border-radius:8px;padding:7px"><div class="mono" style="font-size:8.5px">${h}</div>${items.map((x) => `<div style="background:#fff;border:1px solid ${C.line};border-radius:6px;padding:6px 7px;margin-top:6px;font-size:10px">${x}</div>`).join('')}</div>`).join('')}</div></div></div>
<div class="card abs" style="right:22px;top:92px;width:178px">
<div class="hd"><span class="mono">Integrations</span>${icon('Plug', 13, 1.75, C.teal)}</div>
${li('Payment gateway', '<span class="dot"></span>', { ico: 'CreditCard' })}${li('CRM', '<span class="dot"></span>', { ico: 'Contact' })}${li('Messaging', '<span class="dot"></span>', { ico: 'MessageSquare' })}${li('Accounting', '<span class="dot o"></span>', { ico: 'Calculator' })}</div>
<div class="card dark abs" style="right:40px;top:342px;width:160px;padding:10px 12px"><div class="mono" style="color:#9FD3C7">Deploy</div><div class="row" style="margin-top:6px;font-size:11px">${icon('Container', 13)}Docker · staging</div></div>` }),

  'ui-ux-design': () => page({ w: W, h: H, bg: '#EDEBE7', css: `.canvas{background-image:radial-gradient(rgba(0,0,0,.08) 1px,transparent 1px);background-size:14px 14px}`, body: `
<div class="abs canvas" style="inset:0"></div>
<div class="abs mono" style="left:30px;top:26px;color:${C.muted}">Wireframe</div>
<div class="card white abs" style="left:30px;top:44px;width:170px;height:280px;padding:12px;border-style:dashed;box-shadow:none">
<div style="height:10px;width:50%;background:#E4E0DB;border-radius:3px"></div><div style="margin-top:14px;height:74px;border:1.5px solid #D9D4CE;border-radius:6px;background:repeating-linear-gradient(45deg,transparent 0 8px,#F1EEEA 8px 9px)"></div>
${sk('90%', 'margin-top:12px')}${sk('70%', 'margin-top:6px')}<div style="margin-top:12px;height:22px;width:60%;border:1.5px solid #D9D4CE;border-radius:999px"></div>
${[0, 1].map(() => `<div class="row" style="margin-top:12px"><div style="width:26px;height:26px;border:1.5px solid #D9D4CE;border-radius:6px"></div><div style="flex:1">${sk('80%')}${sk('50%', 'margin-top:5px')}</div></div>`).join('')}</div>
<svg class="abs" style="left:200px;top:150px" width="56" height="40"><path d="M2 20 C 22 20, 30 20, 50 20" stroke="${C.orange}" stroke-width="1.6" fill="none" stroke-dasharray="4 3"/><path d="M45 15 L52 20 L45 25" stroke="${C.orange}" stroke-width="1.6" fill="none"/></svg>
<div class="abs mono" style="left:258px;top:26px;color:${C.muted}">Prototype</div>
<div class="card white abs" style="left:258px;top:44px;width:170px;height:280px;overflow:hidden">
<div style="padding:12px"><div class="row"><span style="width:12px;height:12px;border-radius:3px;background:${C.teal}"></span><span style="flex:1"></span>${icon('Menu', 12)}</div>
<div style="margin-top:12px;height:74px;border-radius:7px;background:linear-gradient(150deg,${C.tint},${C.soft})"></div>
<div class="disp" style="font-size:15px;margin-top:10px">Sign up in under a minute</div>
<div style="margin-top:9px;height:24px;border:1px solid ${C.line};border-radius:999px;font-size:9px;color:${C.muted};display:flex;align-items:center;padding:0 10px">Email address</div>
<div class="btn" style="width:100%;margin-top:8px;height:24px">Continue</div>
<div class="row" style="margin-top:12px;font-size:9.5px;color:${C.muted}">${icon('ShieldCheck', 11, 1.75, C.teal)}No credit card needed</div></div></div>
<div class="card abs" style="right:22px;top:40px;width:146px">
<div class="hd"><span class="mono">Components</span></div>
<div style="padding:10px 12px" class="col"><div class="row"><span class="btn" style="height:22px">Primary</span></div><div class="row" style="margin-top:7px"><span class="btn ol" style="height:22px">Secondary</span></div>
<div style="margin-top:9px;height:22px;border:1px solid ${C.line};border-radius:999px;font-size:9px;color:${C.muted};display:flex;align-items:center;padding:0 9px">Input</div>
<div class="row" style="margin-top:9px"><span class="pill ok">Tag</span><span class="pill accent">New</span></div></div>
<div style="padding:10px 12px;border-top:1px solid ${C.line}"><div class="mono" style="color:${C.muted}">Colour</div>
<div class="row" style="margin-top:7px;gap:5px">${[C.teal, C.tint, C.soft, C.orange, C.ink].map((c) => `<span style="width:18px;height:18px;border-radius:5px;background:${c};border:1px solid ${C.line}"></span>`).join('')}</div></div></div>
<div class="card dark abs" style="left:70px;top:350px;width:350px;padding:11px 14px;white-space:nowrap"><div class="row"><span class="mono" style="color:#9FD3C7">User flow</span><span style="flex:1"></span>
${['Landing', 'Sign up', 'Verify', 'Dashboard'].map((s, i) => `${i ? `<span style="opacity:.5">${icon('ArrowRight', 10)}</span>` : ''}<span style="font-size:10px">${s}</span>`).join('')}</div></div>` }),

  'seo-services': () => page({ w: W, h: H, bg: C.soft, body: `
<div class="card white abs" style="left:24px;top:30px;width:300px;overflow:hidden">
<div class="hd"><span class="t">Technical SEO audit</span><span class="pill ok">In progress</span></div>
${[['Crawlability', 'Done', 1], ['Indexing', 'Done', 1], ['Site structure', 'In review', 0], ['Schema markup', 'In review', 0], ['Core Web Vitals', 'Planned', 0], ['Internal links', 'Planned', 0]].map(([t, s, d]) => li(t, `<span class="pill${d ? ' ok' : s === 'In review' ? ' accent' : ''}">${s}</span>`, { check: !!d })).join('')}
<div style="padding:12px"><div class="mono" style="color:${C.muted}">Search Console · layout preview</div>
<svg viewBox="0 0 260 64" style="width:100%;height:64px;margin-top:8px"><g stroke="#ECE8E3">${[12, 32, 52].map((y) => `<line x1="0" x2="260" y1="${y}" y2="${y}"/>`).join('')}</g>
<polyline fill="none" stroke="${C.teal}" stroke-width="2" points="0,38 26,30 52,36 78,28 104,34 130,26 156,33 182,29 208,35 234,27 260,32"/><polyline fill="none" stroke="#CFCBC6" stroke-width="1.5" stroke-dasharray="3 3" points="0,50 26,46 52,49 78,45 104,48 130,44 156,47 182,46 208,49 234,45 260,47"/></svg>
<div class="row s" style="font-size:9.5px;margin-top:4px"><span class="dot"></span>Clicks <span class="dot g" style="margin-left:8px"></span>Impressions · sample data</div></div></div>
<div class="card abs" style="right:22px;top:54px;width:250px">
<div class="hd"><span class="mono">Keyword plan</span>${icon('Search', 13, 1.75, C.teal)}</div>
${[['web design company trichy', 'Local'], ['school website design', 'Commercial'], ['speed up my website', 'Informational'], ['shopify store setup', 'Commercial']].map(([k, t]) => `<div class="li"><span style="font-size:11px;flex:1">${k}</span><span class="pill${t === 'Local' ? ' ok' : ''}">${t}</span></div>`).join('')}</div>
<div class="card dark abs" style="right:40px;top:300px;width:206px;padding:11px 12px">
<div class="row"><span class="ico">${icon('MapPin', 14)}</span><div class="col"><span class="t" style="font-size:12px">Google Business Profile</span><span class="s">Categories, hours, photos</span></div></div></div>` }),

  'hosting-maintenance': () => page({ w: W, h: H, bg: C.warm, body: `
<div class="card white abs" style="left:24px;top:40px;width:318px;overflow:hidden">
<div class="hd"><span class="t">Maintenance log</span><span class="pill">December</span></div>
${[['RefreshCw', 'Core and plugin updates', 'Applied after a backup', 'Completed', 1], ['DatabaseBackup', 'Full site backup', 'Files and database', 'Completed', 1], ['ShieldCheck', 'SSL certificate renewal', 'Auto-renew checked', 'Completed', 1], ['Activity', 'Uptime monitoring', 'Alerts to your team', 'Active', 1], ['FileText', 'Content changes', 'Two page updates', 'Scheduled', 0], ['Gauge', 'Speed check', 'PageSpeed review', 'Scheduled', 0]].map(([i, t, s, st, d]) => li(t, `<span class="pill${d ? ' ok' : ''}">${st}</span>`, { ico: i, sub: s })).join('')}</div>
<div class="card abs" style="right:22px;top:48px;width:210px">
<div class="hd"><span class="mono">Your setup</span>${icon('Server', 13, 1.75, C.teal)}</div>
${[['Globe', 'Domain', 'Renewal reminder set'], ['Network', 'DNS', 'Records configured'], ['Lock', 'SSL', 'HTTPS enabled'], ['Mail', 'Business email', 'you@yourbusiness.in']].map(([i, t, s]) => li(t, '<span class="dot"></span>', { ico: i, sub: s })).join('')}</div>
<div class="card dark abs" style="right:36px;top:322px;width:196px;padding:11px 12px">
<div class="mono" style="color:#9FD3C7">Next backup</div><div class="row" style="margin-top:6px;justify-content:space-between"><span class="t" style="font-size:12px">Sunday, 02:00</span><span class="dot o"></span></div>
<div style="margin-top:8px;height:5px;border-radius:3px;background:rgba(255,255,255,.12)"><div style="width:68%;height:100%;border-radius:3px;background:#9FD3C7"></div></div></div>` }),
};
