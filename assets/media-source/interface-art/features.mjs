// SERVICE-*-FEATURE artwork: 965×543 CSS px (2× = 1930×1086). Sits on the dark #211e20 band with a 12px radius,
// so each composition uses a light or deep-teal field for contrast. Content follows each service's `includes` list.
import { C, icon, page, li, browser, phone, sk } from './lib.mjs';

const W = 965, H = 543;
const tag = (t, cls = '') => `<span class="pill ${cls}">${t}</span>`;

const sitePage = (scale = 1) => `
<div style="padding:${14 * scale}px ${18 * scale}px 0" class="row"><span style="width:${14 * scale}px;height:${14 * scale}px;border-radius:4px;background:${C.teal}"></span><span class="t" style="font-size:${11 * scale}px">Your business</span><span style="flex:1"></span>
${scale > 0.8 ? '<span class="s" style="font-size:10px">Home</span><span class="s" style="font-size:10px">Services</span><span class="s" style="font-size:10px">Blog</span>' : icon('Menu', 12)}<span class="btn t2" style="height:${20 * scale}px;font-size:${8 * scale}px;padding:0 ${9 * scale}px">Enquire</span></div>
<div style="padding:${22 * scale}px ${18 * scale}px 0"><div class="mono" style="color:${C.teal};font-size:${9 * scale}px">Admissions open</div>
<div class="disp" style="font-size:${26 * scale}px;margin-top:${6 * scale}px;max-width:${scale > 0.8 ? '60%' : '100%'}">A website your visitors can use on any device</div>
${sk('70%', `margin-top:${10 * scale}px;height:${6 * scale}px`)}${sk('52%', `margin-top:${5 * scale}px;height:${6 * scale}px`)}</div>
<div style="padding:${16 * scale}px ${18 * scale}px;display:grid;grid-template-columns:repeat(${scale > 0.8 ? 3 : 1},1fr);gap:${10 * scale}px">
${[C.tint, C.warm2, '#DDE8E4'].slice(0, scale > 0.8 ? 3 : 2).map((bg) => `<div style="border-radius:6px;background:${bg};aspect-ratio:${scale > 0.8 ? '4/3' : '16/9'}"></div>`).join('')}</div>`;

export const features = {
  // Device trio: the same responsive page on desktop, tablet and phone, plus the included-items strip.
  'web-development': () => page({ w: W, h: H, bg: C.soft, body: `
${browser('yourbusiness.in', sitePage(1), 'position:absolute;left:44px;top:40px;width:560px;height:380px')}
<div class="abs" style="left:520px;top:120px;width:250px;height:330px;background:#161616;border-radius:18px;padding:8px;box-shadow:0 18px 40px -16px rgba(8,59,52,.45)"><div style="background:#fff;border-radius:11px;height:100%;overflow:hidden">${sitePage(0.78)}</div></div>
${phone(`<div style="padding-top:22px">${sitePage(0.6)}</div>`, 'left:740px;top:170px;width:150px;height:300px')}
<div class="card abs" style="left:44px;top:440px;width:440px;padding:12px 14px"><div class="row" style="flex-wrap:wrap;gap:6px">
<span class="mono" style="margin-right:6px">Included</span>${tag('Responsive', 'ok')}${tag('On-page SEO')}${tag('Analytics')}${tag('WhatsApp & Maps')}${tag('CMS training')}</div></div>
<div class="card dark abs" style="right:40px;top:40px;width:210px;padding:12px 14px">
<div class="row"><span class="ico">${icon('MonitorSmartphone', 14)}</span><div class="col"><span class="t" style="font-size:12px">One build, every screen</span><span class="s">Desktop · tablet · phone</span></div></div></div>` }),

  // Three-screen app flow on deep teal with connectors.
  'mobile-app-development': () => page({ w: W, h: H, bg: C.tealDeep, css: `.lab{color:#BFE3DA}`, body: `
<div class="grain"></div>
${[0, 1, 2].map((i) => `<div class="abs mono lab" style="left:${92 + i * 230}px;top:42px">${['01 Sign in', '02 Choose a service', '03 Track it'][i]}</div>`).join('')}
${phone(`<div style="padding:34px 14px 0"><div style="width:36px;height:36px;border-radius:10px;background:${C.teal}"></div><div class="disp" style="font-size:19px;margin-top:14px">Welcome back</div><div class="s" style="margin-top:4px">Sign in to continue</div>
<div style="margin-top:16px;height:30px;border:1px solid ${C.line};border-radius:999px;font-size:10px;color:${C.muted};display:flex;align-items:center;padding:0 12px">Phone number</div>
<div class="btn" style="width:100%;margin-top:9px;height:30px">Send code</div>
<div class="row" style="margin-top:14px;justify-content:center;font-size:9.5px;color:${C.muted}">${icon('Fingerprint', 12, 1.75, C.teal)}Use biometrics</div></div>`, 'left:92px;top:70px;width:184px;height:430px')}
${phone(`<div style="padding:34px 12px 0"><div class="disp" style="font-size:17px">Services</div>
${[['Wrench', 'Home repair', 'From 9 AM'], ['Sparkles', 'Deep cleaning', 'Tomorrow'], ['Car', 'Car service', 'This week'], ['Scissors', 'Salon at home', 'Today']].map(([i, t, s], k) => `<div class="row" style="margin-top:9px;padding:9px;border-radius:10px;${k === 1 ? `background:${C.soft};border:1.5px solid ${C.teal}` : `background:#fff;border:1px solid ${C.line}`}"><span class="ico" style="width:24px;height:24px">${icon(i, 13)}</span><div class="col" style="flex:1"><span style="font-size:10.5px;font-weight:600">${t}</span><span class="s" style="font-size:9px">${s}</span></div>${icon('ChevronRight', 11)}</div>`).join('')}</div>`, 'left:322px;top:70px;width:184px;height:430px')}
${phone(`<div style="padding:34px 12px 0"><div class="disp" style="font-size:17px">Booking</div>
<div style="margin-top:10px;height:118px;border-radius:12px;background:${C.soft};position:relative;overflow:hidden"><svg class="abs" style="inset:0" viewBox="0 0 156 118" preserveAspectRatio="none"><g stroke="#fff" stroke-width="6"><path d="M0 40 H156"/><path d="M0 88 H156"/><path d="M50 0 V118"/><path d="M112 0 V118"/></g><path d="M20 100 C 50 96, 52 50, 82 46 S 126 30, 136 18" fill="none" stroke="${C.teal}" stroke-width="2.5"/><circle cx="136" cy="18" r="5" fill="${C.orange}"/></svg></div>
${['Booked', 'Partner assigned', 'On the way', 'Completed'].map((t, i) => `<div class="row" style="margin-top:9px;font-size:10.5px"><span class="chk${i < 3 ? '' : ' off'}" style="width:14px;height:14px">${i < 3 ? icon('Check', 8, 3) : ''}</span>${t}</div>`).join('')}</div>`, 'left:552px;top:70px;width:184px;height:430px')}
${[0, 1].map((i) => `<svg class="abs" style="left:${278 + i * 230}px;top:276px" width="44" height="20"><path d="M2 10 H38" stroke="#BFE3DA" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M34 5 L40 10 L34 15" stroke="#BFE3DA" stroke-width="1.5" fill="none"/></svg>`).join('')}
<div class="card abs" style="right:36px;top:84px;width:180px">
<div class="hd"><span class="mono">Built in</span></div>
${li('Push notifications', '', { ico: 'Bell' })}${li('Payments', '', { ico: 'CreditCard' })}${li('Maps & location', '', { ico: 'MapPin' })}${li('Admin panel', '', { ico: 'LayoutDashboard' })}</div>
<div class="card dark abs" style="right:36px;top:380px;width:180px;padding:12px 14px"><div class="mono" style="color:#9FD3C7">One codebase</div><div class="row" style="margin-top:8px">${tag('iOS')}${tag('Android')}</div></div>` }),

  // Checkout steps + order table.
  'ecommerce-development': () => page({ w: W, h: H, bg: C.warm, body: `
<div class="card white abs" style="left:40px;top:58px;width:885px;padding:14px 18px"><div class="row" style="justify-content:space-between">
${[['ShoppingCart', 'Cart', 1], ['MapPin', 'Address', 1], ['Wallet', 'Payment', 2], ['CircleCheck', 'Confirmation', 0]].map(([i, t, st], k) => `${k ? `<div style="flex:1;height:1.5px;margin:0 12px;background:${st ? C.teal : '#DCD7D1'}"></div>` : ''}<div class="row"><span class="ico" style="${st === 2 ? `background:${C.teal};color:#fff` : st ? '' : 'background:#F1EEEA;color:#A39E99'}">${icon(i, 14)}</span><span style="font-size:12px;font-weight:600;${st ? '' : `color:${C.muted}`}">${t}</span></div>`).join('')}</div></div>
<div class="card abs" style="left:40px;top:142px;width:330px">
<div class="hd"><span class="t">Payment</span>${icon('Lock', 13, 1.75, C.teal)}</div>
${[['UPI', 'Pay with any UPI app', 1], ['Credit / debit card', 'Visa, Mastercard, RuPay', 0], ['Cash on delivery', 'Available on this order', 0], ['International', 'PayPal and gateways', 0]].map(([t, s, a]) => `<div class="li" style="${a ? `background:${C.soft}` : ''}"><span style="width:14px;height:14px;border-radius:50%;border:${a ? `4.5px solid ${C.teal}` : '1.5px solid #CFCBC6'};flex:none"></span><div class="col" style="flex:1"><span class="t" style="font-size:12px">${t}</span><span class="s">${s}</span></div></div>`).join('')}
<div style="padding:12px 14px;border-top:1px solid ${C.line}"><div class="row" style="justify-content:space-between"><span class="s">Total incl. GST</span><span class="t">₹1,340</span></div><div class="btn" style="width:100%;margin-top:10px;height:30px">Pay ₹1,340</div></div></div>
<div class="card white abs" style="left:392px;top:142px;width:533px;overflow:hidden">
<div class="hd"><span class="t">Orders</span><div class="row">${tag('All', 'ok')}${tag('To pack')}${tag('Shipped')}</div></div>
<div style="display:grid;grid-template-columns:80px 1fr 90px 100px 96px;padding:8px 14px;border-bottom:1px solid ${C.line}" class="mono">${['Order', 'Items', 'Payment', 'Shipping', 'Status'].map((t) => `<span style="color:${C.muted};font-size:8.5px">${t}</span>`).join('')}</div>
${[['#1046', 'Ceramic mug ×2', 'UPI', 'Standard', 'To pack', 'accent'], ['#1045', 'Linen tote bag', 'Card', 'Express', 'Packed', 'ok'], ['#1044', 'Oak tray, mug', 'COD', 'Standard', 'Shipped', ''], ['#1043', 'Cotton cushion', 'UPI', 'Standard', 'Delivered', 'ok'], ['#1042', 'Linen tote bag', 'UPI', 'Express', 'Delivered', 'ok']].map((r) => `<div style="display:grid;grid-template-columns:80px 1fr 90px 100px 96px;align-items:center;padding:10px 14px;border-bottom:1px solid ${C.line};font-size:11.5px"><span class="mono" style="font-size:10px">${r[0]}</span><span>${r[1]}</span><span class="s">${r[2]}</span><span class="s">${r[3]}</span><span>${tag(r[4], r[5])}</span></div>`).join('')}
<div class="row" style="padding:10px 14px;gap:14px;font-size:11px;color:${C.muted}">${icon('FileText', 13, 1.75, C.teal)}Invoices generated automatically ${icon('Boxes', 13, 1.75, C.teal)}Stock updated on every order</div></div>` }),

  // Roles × modules permission matrix + API card on near-black.
  'custom-software-development': () => page({ w: W, h: H, bg: C.tint, body: `
<div class="card white abs" style="left:40px;top:64px;width:540px;color:${C.ink};overflow:hidden">
<div class="hd"><div class="col"><span class="t">Roles & permissions</span><span class="s">Who can see and change what</span></div>${tag('Admin', 'ok')}</div>
<div style="display:grid;grid-template-columns:1.4fr repeat(3,1fr);padding:9px 14px;border-bottom:1px solid ${C.line}" class="mono">${['Module', 'Admin', 'Manager', 'Staff'].map((t) => `<span style="color:${C.muted};font-size:8.5px">${t}</span>`).join('')}</div>
${[['Users', 'Leads & customers', [2, 2, 1]], ['Boxes', 'Inventory', [2, 2, 1]], ['Receipt', 'Billing & invoices', [2, 1, 0]], ['BarChart3', 'Reports', [2, 1, 0]], ['Settings', 'System settings', [2, 0, 0]]].map(([i, t, p]) => `<div style="display:grid;grid-template-columns:1.4fr repeat(3,1fr);align-items:center;padding:10px 14px;border-bottom:1px solid ${C.line}"><span class="row" style="font-size:12px"><span style="color:${C.teal}">${icon(i, 14)}</span>${t}</span>${p.map((v) => `<span class="row" style="gap:5px;font-size:10.5px;color:${v ? C.ink : '#A39E99'}">${v === 2 ? `<span class="chk" style="width:14px;height:14px">${icon('Check', 8, 3)}</span>Edit` : v === 1 ? `<span class="chk off" style="width:14px;height:14px;border-color:${C.teal}"></span>View` : '—'}</span>`).join('')}</div>`).join('')}
<div class="row" style="padding:11px 14px;font-size:11px;color:${C.muted}">${icon('History', 13, 1.75, C.teal)}Every change is recorded in the activity log</div></div>
<div class="card abs" style="left:604px;top:50px;width:320px;background:#1E1C1D;border-color:rgba(255,255,255,.1);color:#EDEAE6;overflow:hidden">
<div class="hd" style="border-color:rgba(255,255,255,.1)"><span class="mono" style="color:#9FD3C7">API</span><span class="pill" style="background:transparent;color:#EDEAE6;border-color:rgba(255,255,255,.2)">REST</span></div>
<pre style="font-family:'DM Mono',monospace;font-size:11px;line-height:1.65;padding:12px 14px;white-space:pre;color:#D9D5D0"><span style="color:#9FD3C7">GET</span> /api/orders?status=open
<span style="color:#7A7579">Authorization: Bearer ••••••</span>

{
  <span style="color:#F5B67A">"id"</span>: <span style="color:#9FD3C7">"ord_1046"</span>,
  <span style="color:#F5B67A">"customer"</span>: <span style="color:#9FD3C7">"cus_208"</span>,
  <span style="color:#F5B67A">"status"</span>: <span style="color:#9FD3C7">"to_pack"</span>,
  <span style="color:#F5B67A">"items"</span>: 2
}</pre></div>
<div class="card abs" style="left:604px;top:330px;width:320px;overflow:hidden;color:${C.ink}">
<div class="hd"><span class="mono">Automation</span>${icon('Zap', 13, 1.75, C.orange)}</div>
<div style="padding:12px 14px" class="col">
${[['When', 'A new order is paid'], ['Then', 'Create the invoice'], ['And', 'Notify the warehouse on WhatsApp']].map(([k, v], i) => `<div class="row" style="${i ? 'margin-top:8px' : ''}"><span class="pill${i ? '' : ' ok'}" style="width:52px;justify-content:center">${k}</span><span style="font-size:11.5px">${v}</span></div>`).join('')}</div></div>` }),

  // Design system board: tokens, type, component states, flow.
  'ui-ux-design': () => page({ w: W, h: H, bg: '#EDEBE7', css: `.canvas{background-image:radial-gradient(rgba(0,0,0,.08) 1px,transparent 1px);background-size:16px 16px}`, body: `
<div class="abs canvas" style="inset:0"></div>
<div class="card white abs" style="left:40px;top:30px;width:300px;padding:16px">
<div class="mono" style="color:${C.muted}">Colour tokens</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">
${[['Primary', C.teal, '#0D5F53'], ['Tint', C.tint, '#CFE5E0'], ['Surface', C.soft, '#E6F1EE'], ['Accent', C.orange, '#FF6F00'], ['Ink', C.ink, '#161616'], ['Paper', C.ui, '#FBFAF9']].map(([n, c, hx]) => `<div><div style="height:38px;border-radius:7px;background:${c};border:1px solid ${C.line}"></div><div style="font-size:10.5px;font-weight:600;margin-top:5px">${n}</div><div class="mono" style="font-size:8px;color:${C.muted};letter-spacing:.02em">${hx}</div></div>`).join('')}</div>
<div class="mono" style="color:${C.muted};margin-top:16px">Type scale</div>
${[['Display', 26, 'disp'], ['Heading', 18, 'disp'], ['Body', 13, ''], ['Label', 9.5, 'mono']].map(([n, sz, cls]) => `<div class="row" style="justify-content:space-between;margin-top:8px;align-items:baseline"><span class="${cls}" style="font-size:${sz}px">${n}</span><span class="mono" style="font-size:8px;color:${C.muted}">${sz}px</span></div>`).join('')}</div>
<div class="card white abs" style="left:360px;top:30px;width:300px;padding:16px">
<div class="mono" style="color:${C.muted}">Button states</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-top:12px;align-items:center">
${[['Default', `<span class="btn">Get started</span>`], ['Hover', `<span class="btn" style="background:#fff;color:${C.ink};border:1px solid ${C.ink}">Get started</span>`], ['Focus', `<span class="btn" style="box-shadow:0 0 0 3px rgba(13,95,83,.45)">Get started</span>`], ['Disabled', `<span class="btn" style="background:#DCD7D1;color:#8E8985">Get started</span>`]].map(([n, b]) => `<div class="col" style="gap:6px"><span class="s" style="font-size:10px">${n}</span>${b}</div>`).join('')}</div>
<div class="mono" style="color:${C.muted};margin-top:18px">Form field</div>
<div style="margin-top:8px;height:32px;border:1.5px solid ${C.teal};border-radius:999px;font-size:11px;display:flex;align-items:center;padding:0 12px">priya@example.com</div>
<div style="margin-top:8px;height:32px;border:1.5px solid #D93025;border-radius:999px;font-size:11px;color:${C.muted};display:flex;align-items:center;padding:0 12px">Phone number</div>
<div class="row" style="margin-top:5px;font-size:10px;color:#B3261E">${icon('CircleAlert', 11)}Enter a 10-digit number</div></div>
<div class="card dark abs" style="left:680px;top:30px;width:245px;padding:16px">
<div class="mono" style="color:#9FD3C7">Checkout flow</div>
${['Cart', 'Delivery address', 'Payment', 'Order confirmed'].map((t, i) => `<div class="row" style="margin-top:12px"><span style="width:22px;height:22px;border-radius:50%;border:1.5px solid ${i === 3 ? C.orange : '#9FD3C7'};display:flex;align-items:center;justify-content:center;font-family:'DM Mono',monospace;font-size:9.5px">${i + 1}</span><span style="font-size:12px">${t}</span></div>${i < 3 ? '<div style="margin:4px 0 0 10px;width:1.5px;height:12px;background:rgba(255,255,255,.2)"></div>' : ''}`).join('')}
<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1);font-size:11px;color:rgba(244,242,239,.7)">Each step is mapped and reviewed with you before design starts</div></div>
<div class="card abs" style="left:40px;top:392px;width:885px;padding:14px 16px"><div class="row" style="gap:10px">
<span class="mono" style="margin-right:8px">Deliverables</span>${tag('User flows', 'ok')}${tag('Wireframes')}${tag('Clickable prototype')}${tag('Design system')}${tag('Developer handoff')}${tag('Accessibility review', 'accent')}</div>
<div class="row" style="margin-top:12px;gap:10px;color:${C.muted};font-size:11px">${icon('Figma', 13, 1.75, C.teal)}Designed in Figma and reviewed with you before development starts</div></div>` }),

  // Monthly report layout (structure from the FAQ: rankings, traffic, conversions, technical health, work done, next steps).
  'seo-services': () => page({ w: W, h: H, bg: C.soft, body: `
<div class="card white abs" style="left:40px;top:56px;width:885px;overflow:hidden">
<div class="hd" style="padding:14px 18px"><div class="col"><span class="mono" style="color:${C.teal}">Monthly SEO report</span><span class="disp" style="font-size:20px;margin-top:4px">December overview</span></div><div class="row">${tag('Sample layout')}${tag('PDF', 'ok')}</div></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid ${C.line}">
${[['Keyword rankings', 'TrendingUp', '0,20 15,18 30,21 45,15 60,17 75,13 90,15'], ['Organic traffic', 'Users', '0,16 15,19 30,14 45,17 60,12 75,15 90,13'], ['Conversions', 'MousePointerClick', '0,18 15,15 30,19 45,16 60,18 75,14 90,17'], ['Technical health', 'HeartPulse', '0,14 15,15 30,13 45,15 60,14 75,13 90,14']].map(([t, i, pts], k) => `<div style="padding:14px 18px;${k ? `border-left:1px solid ${C.line}` : ''}"><div class="row" style="justify-content:space-between"><span class="mono" style="color:${C.muted};font-size:8.5px">${t}</span><span style="color:${C.teal}">${icon(i, 13)}</span></div>
<svg viewBox="0 0 90 28" style="width:100%;height:56px;margin-top:14px"><polyline fill="none" stroke="${k === 2 ? C.orange : C.teal}" stroke-width="1.8" points="${pts}"/></svg></div>`).join('')}</div>
<div style="display:grid;grid-template-columns:1.25fr 1fr">
<div style="padding:18px 18px 22px;border-right:1px solid ${C.line}"><div class="mono" style="color:${C.muted}">Work completed</div>
${['Fixed crawl errors reported in Search Console', 'Added FAQ and breadcrumb schema to service pages', 'Rewrote titles and meta descriptions', 'Compressed hero images on the home page', 'Updated Google Business Profile hours and photos'].map((t) => `<div class="row" style="margin-top:13px;font-size:12.5px"><span class="chk" style="width:15px;height:15px">${icon('Check', 9, 3)}</span>${t}</div>`).join('')}</div>
<div style="padding:14px 18px"><div class="mono" style="color:${C.muted}">Next steps</div>
${['Publish two location pages', 'Internal links from blog posts', 'Review Core Web Vitals on mobile'].map((t, i) => `<div class="row" style="margin-top:13px;font-size:12.5px"><span style="font-family:'DM Mono',monospace;font-size:10px;width:22px;height:22px;border-radius:50%;background:${C.soft};color:${C.teal};display:flex;align-items:center;justify-content:center">0${i + 1}</span>${t}</div>`).join('')}
<div style="margin-top:16px;padding:10px 12px;border-radius:8px;background:#FFF1E6;font-size:11px;color:#8A3D00" class="row">${icon('Info', 13, 1.75, C.orange)}Charts show the report layout, not real results</div></div></div></div>` }),

  // Infrastructure map with backup calendar on deep teal.
  'hosting-maintenance': () => page({ w: W, h: H, bg: C.tealDeep, css: `.lab{color:#BFE3DA}`, body: `
<div class="grain"></div>
<div class="abs mono lab" style="left:44px;top:44px">How your site is hosted</div>
${[['Globe', 'Domain', 'yourbusiness.in', 44], ['Network', 'DNS', 'Records managed', 226], ['Server', 'Hosting', 'Shared, VPS or cloud', 408], ['Lock', 'SSL', 'HTTPS everywhere', 590]].map(([i, t, s, x], k) => `
<div class="card abs" style="left:${x}px;top:68px;width:160px;padding:12px"><span class="ico">${icon(i, 14)}</span><div class="t" style="margin-top:9px">${t}</div><div class="s">${s}</div></div>
${k < 3 ? `<svg class="abs" style="left:${x + 160}px;top:106px" width="22" height="16"><path d="M1 8 H17" stroke="#BFE3DA" stroke-width="1.5"/><path d="M14 4 L19 8 L14 12" stroke="#BFE3DA" stroke-width="1.5" fill="none"/></svg>` : ''}`).join('')}
<div class="card abs" style="left:772px;top:68px;width:150px;padding:12px"><span class="ico">${icon('Mail', 14)}</span><div class="t" style="margin-top:9px">Business email</div><div class="s">On your domain</div></div>
<div class="card white abs" style="left:44px;top:224px;width:420px;overflow:hidden">
<div class="hd"><span class="t">Backup calendar</span>${tag('Weekly', 'ok')}</div>
<div style="padding:12px 14px"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px" class="mono">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d) => `<span style="text-align:center;color:${C.muted};font-size:8.5px">${d}</span>`).join('')}</div>
<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:6px">${Array.from({ length: 28 }, (_, d) => `<div style="height:30px;border-radius:6px;font-size:10px;display:flex;align-items:center;justify-content:center;${d % 7 === 6 ? `background:${d === 27 ? C.orange : C.teal};color:#fff` : 'background:#F5F3F0'}">${d + 1}</div>`).join('')}</div>
<div class="row" style="margin-top:10px;font-size:10.5px;color:${C.muted}"><span class="dot"></span>Backup taken <span class="dot o" style="margin-left:10px"></span>Next backup</div></div></div>
<div class="card abs" style="left:486px;top:224px;width:436px;overflow:hidden">
<div class="hd"><span class="t">This month</span>${icon('Wrench', 13, 1.75, C.teal)}</div>
${li('Core and plugin updates', tag('Done', 'ok'), { ico: 'RefreshCw', sub: 'Tested on a staging copy first' })}${li('Security scan', tag('Done', 'ok'), { ico: 'ShieldCheck', sub: 'No action needed this month' })}${li('Uptime monitoring', tag('Active', 'ok'), { ico: 'Activity', sub: 'Alerts go to your email' })}${li('Small content changes', tag('Open'), { ico: 'FilePen', sub: 'Send them on WhatsApp' })}</div>` }),
};
