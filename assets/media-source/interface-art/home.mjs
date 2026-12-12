// HOME-OVERVIEW: 1297×730 (2× = 2594×1460). Two complementary cards, Build (light) and Run & Grow (dark),
// on a neutral material surface. No photographic layer yet (see the production report).
import { C, icon, page } from './lib.mjs';

const svcRow = (i, t, s, tags, dark) => `
<div class="row" style="padding:15px 22px;border-top:1px solid ${dark ? 'rgba(255,255,255,.08)' : C.line};gap:14px">
<span class="ico" style="width:38px;height:38px;border-radius:10px">${icon(i, 19)}</span>
<div class="col" style="flex:1"><span style="font-size:16px;font-weight:600">${t}</span><span class="s" style="font-size:13px;margin-top:2px">${s}</span></div>
<div class="row" style="gap:6px">${tags.map((x) => `<span class="pill">${x}</span>`).join('')}</div></div>`;

export const overview = () => page({ w: 1297, h: 730, bg: '#E9E3DA', css: `
.surface{position:absolute;inset:0;background:radial-gradient(120% 90% at 20% 10%,#F3EEE7 0%,#E9E3DA 55%,#DDD5CA 100%)}
.big{border-radius:16px}`, body: `
<div class="surface"></div><div class="grain" style="opacity:.6"></div>
<div class="card white big abs" style="left:84px;top:96px;width:560px;overflow:hidden">
<div style="padding:24px 22px 18px"><div class="row" style="justify-content:space-between"><span class="mono" style="color:${C.teal};font-size:11px">Build</span><span class="pill ok">Design first</span></div>
<div class="disp" style="font-size:34px;margin-top:10px">Products made for your business</div></div>
${svcRow('Globe', 'Website Development', 'Business sites, landing pages, CMS', ['React', 'WordPress'])}
${svcRow('Smartphone', 'Mobile Apps', 'One codebase for iOS and Android', ['Flutter'])}
${svcRow('ShoppingCart', 'E-commerce', 'Stores, payments and orders', ['Shopify', 'UPI'])}
${svcRow('Code2', 'Custom Software & Web Apps', 'Dashboards, CRM, APIs', ['Node.js'])}
${svcRow('PenTool', 'UI/UX Design', 'Wireframes, prototypes, design systems', ['Figma'])}</div>
<div class="card dark big abs" style="left:676px;top:150px;width:537px;overflow:hidden">
<div style="padding:24px 22px 18px"><div class="row" style="justify-content:space-between"><span class="mono" style="color:#9FD3C7;font-size:11px">Run &amp; grow</span><span class="row" style="gap:6px;font-size:12px;color:rgba(244,242,239,.7)"><span class="dot o"></span>After launch</span></div>
<div class="disp" style="font-size:34px;margin-top:10px;color:#fff">Kept fast, safe and found</div></div>
${svcRow('ServerCog', 'Hosting & Maintenance', 'Domain, SSL, email, monthly care', ['Backups'], true)}
${svcRow('RefreshCw', 'Updates & fixes', 'Core, plugins and small changes', ['Monthly'], true)}
${svcRow('TrendingUp', 'SEO & Digital Marketing', 'Technical SEO, keywords, local', ['GA4'], true)}
${svcRow('BarChart3', 'Monthly reporting', 'Work completed and next steps', ['Report'], true)}</div>` });
