// HOME-DIAGRAM: editable SVG service-ecosystem diagram, desktop (1425×1069, 4:3) and mobile (375×469, 4:5).
// Every node is grounded in site content: the seven services (src/data/services.js) and the four process steps
// (processSteps in src/data/content.js). render.mjs saves the .svg masters and a WebP render for the site.
import { C, icon } from '../interface-art/lib.mjs';

const SANS = "'Instrument Sans', Helvetica, Arial, sans-serif";
const DISP = "'Bricolage Grotesque', 'Instrument Sans', Helvetica, sans-serif";
const MONO = "'DM Mono', ui-monospace, Menlo, monospace";
const esc = (s) => s.replace(/&/g, '&amp;');
const ico = (name, x, y, size, color) =>
  icon(name, size, 1.75, color).replace('<svg ', `<svg x="${x}" y="${y}" `);

const services = [
  ['Globe', 'Website Development', 'React · WordPress'],
  ['ShoppingCart', 'E-commerce', 'Shopify · WooCommerce'],
  ['Smartphone', 'Mobile Apps', 'Flutter · React Native'],
  ['Code2', 'Custom Software', 'Dashboards · APIs'],
  ['PenTool', 'UI/UX Design', 'Figma · prototypes'],
  ['TrendingUp', 'SEO & Marketing', 'Search · local · content'],
  ['ServerCog', 'Hosting & Maintenance', 'Updates · backups'],
];
const inputs = [['Target', 'Your goals'], ['Users', 'Your audience'], ['ClipboardList', 'Your requirements']];
const outputs = [['MonitorSmartphone', 'Live website or app'], ['BarChart3', 'Analytics set up'], ['LifeBuoy', 'Support after launch']];
const steps = ['Discover', 'Design', 'Build & test', 'Launch & support'];

const defs = (id) => `<defs>
<pattern id="dots-${id}" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#161616" opacity=".07"/></pattern>
<filter id="sh-${id}" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#083B34" flood-opacity=".13"/></filter></defs>`;

export function desktopSvg() {
  const W = 1425, H = 1069, cx = 712, cy = 556, rx = 262, ry = 250, cw = 222, ch = 62, L = 72, R = 1103, SW = 250;
  const nodes = services.map((s, k) => {
    const a = ((-90 + (k * 360) / 7) * Math.PI) / 180;
    return { s, x: Math.round(cx + rx * Math.cos(a)), y: Math.round(cy + ry * Math.sin(a)) };
  });
  const card = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#FFFFFF" stroke="rgba(22,22,22,.12)" filter="url(#sh-d)" ${extra}/>`;
  const sideCard = ([i, t], x, y, side) => `
<g>${card(x, y, SW, 64)}<rect x="${x + 14}" y="${y + 16}" width="32" height="32" rx="8" fill="${C.soft}"/>${ico(i, x + 21, y + 23, 18, C.teal)}
<text x="${x + 60}" y="${y + 38}" font-family="${SANS}" font-size="16" font-weight="600" fill="${C.ink}">${esc(t)}</text></g>`;
  const inY = [444, 524, 604], outY = inY;
  const busL = 372, busR = 1052;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t-d">
<title id="t-d">How a RanCoTech project comes together: your goals, audience and requirements feed one project team covering seven services, which delivers a live product, analytics and support after launch.</title>
${defs('d')}
<rect width="${W}" height="${H}" fill="#F4F2EE"/><rect width="${W}" height="${H}" fill="url(#dots-d)"/>
<text x="${L}" y="122" font-family="${MONO}" font-size="13" letter-spacing="1.2" fill="${C.teal}">HOW YOUR PROJECT COMES TOGETHER</text>
<text x="${L}" y="176" font-family="${DISP}" font-size="44" font-weight="700" letter-spacing="-0.9" fill="${C.ink}">One team for design, build and growth</text>
<text x="${L}" y="420" font-family="${MONO}" font-size="12" letter-spacing="1.1" fill="${C.muted}">WHAT YOU BRING</text>
<text x="${R}" y="420" font-family="${MONO}" font-size="12" letter-spacing="1.1" fill="${C.muted}">WHAT YOU GET</text>
<g fill="none" stroke="${C.teal}" stroke-width="1.6" opacity=".55">
${inY.map((y) => `<path d="M${L + SW} ${y + 32} C ${L + SW + 30} ${y + 32}, ${busL - 30} ${cy}, ${busL} ${cy}"/>`).join('')}
<path d="M${busL} ${cy} H ${cx - 96}"/><path d="M${cx + 96} ${cy} H ${busR}"/>
${outY.map((y) => `<path d="M${busR} ${cy} C ${busR + 30} ${cy}, ${R - 30} ${y + 32}, ${R} ${y + 32}"/>`).join('')}
${nodes.map((n) => `<path d="M${cx} ${cy} L ${n.x} ${n.y}" stroke-dasharray="3 5"/>`).join('')}
</g>
${inputs.map((it, k) => sideCard(it, L, inY[k])).join('')}
${outputs.map((it, k) => sideCard(it, R, outY[k])).join('')}
<circle cx="${busL}" cy="${cy}" r="4.5" fill="${C.teal}"/><circle cx="${busR}" cy="${cy}" r="4.5" fill="${C.teal}"/>
<circle cx="${cx}" cy="${cy}" r="132" fill="${C.teal}" opacity=".07"/>
<circle cx="${cx}" cy="${cy}" r="96" fill="${C.teal}"/>
<text x="${cx}" y="${cy - 14}" text-anchor="middle" font-family="${MONO}" font-size="11" letter-spacing="1.1" fill="#BFE3DA">ONE PROJECT TEAM</text>
<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-family="${DISP}" font-size="27" font-weight="700" letter-spacing="-0.4" fill="#FFFFFF">Your project</text>
<text x="${cx}" y="${cy + 42}" text-anchor="middle" font-family="${SANS}" font-size="13" fill="#D7EEE8">Scope · timeline · quote</text>
${nodes.map(({ s: [i, t, sub], x, y }) => `
<g>${card(x - cw / 2, y - ch / 2, cw, ch)}<rect x="${x - cw / 2 + 12}" y="${y - 16}" width="32" height="32" rx="8" fill="${C.soft}"/>${ico(i, x - cw / 2 + 19, y - 9, 18, C.teal)}
<text x="${x - cw / 2 + 56}" y="${y - 2}" font-family="${SANS}" font-size="14.5" font-weight="600" fill="${C.ink}">${esc(t)}</text>
<text x="${x - cw / 2 + 56}" y="${y + 16}" font-family="${SANS}" font-size="12.5" fill="${C.muted}">${esc(sub)}</text></g>`).join('')}
<g transform="translate(${L} 896)">
<text x="0" y="0" font-family="${MONO}" font-size="12" letter-spacing="1.1" fill="${C.muted}">HOW WE WORK</text>
<line x1="14" y1="52" x2="${W - 2 * L - 14}" y2="52" stroke="${C.teal}" stroke-width="1.6" opacity=".35"/>
${steps.map((t, k) => { const x = 14 + (k * (W - 2 * L - 28)) / 3; const last = k === 3; const anchor = k === 0 ? 'start' : last ? 'end' : 'middle'; const tx = k === 0 ? 0 : last ? x + 14 : x; return `<circle cx="${x}" cy="52" r="8" fill="${last ? C.orange : C.teal}"/><circle cx="${x}" cy="52" r="14" fill="none" stroke="${last ? C.orange : C.teal}" opacity=".25"/>
<text x="${tx}" y="94" text-anchor="${anchor}" font-family="${SANS}" font-size="17" font-weight="600" fill="${C.ink}"><tspan font-family="${MONO}" font-size="13" fill="${C.teal}">${String(k + 1).padStart(2, '0')}</tspan>  ${esc(t)}</text>`; }).join('')}
</g>
</svg>`;
}

export function mobileSvg() {
  const W = 375, H = 469, cx = 187;
  const chip = ([i, t], x, y, w) => `<g><rect x="${x}" y="${y}" width="${w}" height="36" rx="8" fill="#FFFFFF" stroke="rgba(22,22,22,.12)" filter="url(#sh-m)"/>
<rect x="${x + 7}" y="${y + 7}" width="22" height="22" rx="6" fill="${C.soft}"/>${ico(i, x + 11, y + 11, 14, C.teal)}
<text x="${x + 36}" y="${y + 22.5}" font-family="${SANS}" font-size="11.5" font-weight="600" fill="${C.ink}">${esc(t)}</text></g>`;
  const short = { 'Website Development': 'Websites', 'Hosting & Maintenance': 'Hosting & care' };
  const grid = services.map(([i, t], k) => {
    const row = Math.floor(k / 2), col = k % 2;
    const lone = k === 6;
    return chip([i, short[t] || t], lone ? cx - 78 : 22 + col * 170, 196 + row * 44, lone ? 156 : 161);
  });
  const pill = (t, x, y, w, accent) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="13" fill="${accent ? '#FFFFFF' : 'transparent'}" stroke="${accent ? C.teal : 'rgba(22,22,22,.25)'}"/>
<text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" font-family="${SANS}" font-size="11" font-weight="600" fill="${C.ink}">${esc(t)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t-m">
<title id="t-m">How a RanCoTech project comes together, mobile version.</title>
${defs('m')}
<rect width="${W}" height="${H}" fill="#F4F2EE"/><rect width="${W}" height="${H}" fill="url(#dots-m)"/>
<text x="22" y="32" font-family="${MONO}" font-size="9.5" letter-spacing=".9" fill="${C.teal}">HOW YOUR PROJECT COMES TOGETHER</text>
<text x="22" y="56" font-family="${MONO}" font-size="9" letter-spacing=".8" fill="${C.muted}">YOU BRING</text>
${pill('Goals', 22, 64, 92)}${pill('Audience', 122, 64, 104)}${pill('Requirements', 234, 64, 119)}
<g fill="none" stroke="${C.teal}" stroke-width="1.3" opacity=".55"><path d="M68 90 C 68 108, ${cx} 100, ${cx} 116"/><path d="M174 90 C 174 104, ${cx} 104, ${cx} 116"/><path d="M293 90 C 293 108, ${cx} 100, ${cx} 116"/>
<path d="M${cx} 176 V 192" stroke-dasharray="3 3"/><path d="M${cx} 370 V 384" stroke-dasharray="3 3"/></g>
<rect x="${cx - 86}" y="116" width="172" height="60" rx="30" fill="${C.teal}"/>
<text x="${cx}" y="140" text-anchor="middle" font-family="${MONO}" font-size="8.5" letter-spacing=".8" fill="#BFE3DA">ONE PROJECT TEAM</text>
<text x="${cx}" y="162" text-anchor="middle" font-family="${DISP}" font-size="18" font-weight="700" fill="#FFFFFF">Your project</text>
<rect x="12" y="186" width="351" height="188" rx="12" fill="${C.teal}" opacity=".06"/>
${grid.join('')}
<text x="22" y="402" font-family="${MONO}" font-size="9" letter-spacing=".8" fill="${C.muted}">YOU GET</text>
${pill('Live site or app', 22, 410, 124, true)}${pill('Analytics', 154, 410, 84, true)}${pill('Support', 246, 410, 107, true)}

</svg>`;
}

export const htmlFor = (svg, w, h) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap">
<style>*{margin:0}html,body{width:${w}px;height:${h}px;overflow:hidden}svg{display:block}</style></head><body>${svg}</body></html>`;
