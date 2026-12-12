// Shared visual language for RancoTech interface artwork (image-level, not site UI).
// Compositions are plain HTML/CSS, rendered to WebP by ../render.mjs in headless Chrome.
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as Lucide from 'lucide-react';

export const C = {
  teal: '#0D5F53',
  tealDeep: '#0A4A41',
  tealInk: '#083B34',
  orange: '#FF6F00',
  white: '#FFFFFF',
  ui: '#FBFAF9',
  ink: '#161616',
  soft: '#E6F1EE',
  tint: '#CFE5E0',
  warm: '#F3EFEA',
  warm2: '#EAE4DC',
  line: 'rgba(22,22,22,.12)',
  muted: '#6F6A6D',
};

export const icon = (name, size = 16, stroke = 1.75, color = 'currentColor') =>
  renderToStaticMarkup(React.createElement(Lucide[name], { size, strokeWidth: stroke, color, 'aria-hidden': true }));

const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap';

export const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden}
body{font-family:'Instrument Sans',system-ui,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased;font-size:13px;line-height:1.35}
.stage{position:relative;width:100vw;height:100vh;overflow:hidden}
.abs{position:absolute}
.disp{font-family:'Bricolage Grotesque',sans-serif;font-weight:700;letter-spacing:-.02em;line-height:1.02}
.mono{font-family:'DM Mono',monospace;text-transform:uppercase;letter-spacing:.06em;font-size:9.5px;font-weight:500}
.card{background:${C.ui};border:1px solid ${C.line};border-radius:10px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 12px 32px -12px rgba(8,59,52,.22)}
.card.white{background:#fff}
.card.dark{background:${C.ink};color:#F4F2EF;border-color:rgba(255,255,255,.08)}
.card.teal{background:${C.teal};color:#fff;border-color:rgba(255,255,255,.12)}
.hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-bottom:1px solid ${C.line}}
.dark .hd,.teal .hd{border-color:rgba(255,255,255,.1)}
.t{font-weight:600;font-size:13px}
.s{color:${C.muted};font-size:11.5px}
.dark .s,.teal .s{color:rgba(244,242,239,.62)}
.row{display:flex;align-items:center;gap:8px}
.col{display:flex;flex-direction:column}
.pill{display:inline-flex;align-items:center;gap:5px;height:20px;padding:0 8px;border:1px solid ${C.line};border-radius:999px;font-family:'DM Mono',monospace;font-size:9px;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap;background:#fff}
.dark .pill,.teal .pill{background:transparent;border-color:rgba(255,255,255,.22);color:#F4F2EF}
.pill.ok{color:${C.teal};border-color:rgba(13,95,83,.35);background:${C.soft}}
.pill.solid{background:${C.ink};color:#fff;border-color:${C.ink}}
.pill.accent{color:#B84F00;border-color:rgba(255,111,0,.45);background:#FFF1E6}
.dot{width:7px;height:7px;border-radius:50%;background:${C.teal};flex:none}
.dot.o{background:${C.orange}}
.dot.g{background:#CFCBC6}
.ico{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:${C.soft};color:${C.teal};flex:none}
.dark .ico{background:rgba(255,255,255,.08);color:#9FD3C7}
.chk{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:${C.teal};color:#fff;flex:none}
.chk.off{background:transparent;border:1.5px solid #CFCBC6}
.li{display:flex;align-items:center;gap:9px;padding:8px 12px;border-bottom:1px solid ${C.line}}
.li:last-child{border-bottom:0}
.dark .li{border-color:rgba(255,255,255,.08)}
.sk{height:6px;border-radius:3px;background:#E4E0DB}
.dark .sk{background:rgba(255,255,255,.12)}
.btn{display:inline-flex;align-items:center;justify-content:center;height:26px;padding:0 12px;border-radius:999px;background:${C.ink};color:#fff;font-family:'DM Mono',monospace;font-size:9.5px;text-transform:uppercase;letter-spacing:.05em}
.btn.t2{background:${C.teal}}
.btn.ol{background:transparent;color:${C.ink};border:1px solid ${C.ink}}
.chrome{display:flex;align-items:center;gap:5px;padding:8px 10px;border-bottom:1px solid ${C.line}}
.chrome i{width:7px;height:7px;border-radius:50%;background:#DCD7D1;display:block}
.url{margin-left:8px;flex:1;height:16px;border-radius:999px;background:#F1EEEA;font-family:'DM Mono',monospace;font-size:8.5px;color:${C.muted};display:flex;align-items:center;padding:0 8px}
.phone{background:#161616;border-radius:26px;padding:6px;box-shadow:0 18px 40px -16px rgba(8,59,52,.45)}
.phone .scr{background:${C.ui};border-radius:21px;overflow:hidden;height:100%;position:relative}
.notch{position:absolute;top:6px;left:50%;transform:translateX(-50%);width:54px;height:14px;border-radius:9px;background:#161616;z-index:2}
.grain{position:absolute;inset:0;pointer-events:none;opacity:.5;background-image:radial-gradient(rgba(0,0,0,.035) 1px,transparent 1px);background-size:4px 4px}
`;

export const page = ({ w, h, bg = C.soft, css = '', body }) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${FONT_LINK}">
<style>${BASE_CSS}
body{width:${w}px;height:${h}px;background:${bg}}
${css}</style></head><body><div class="stage">${body}</div></body></html>`;

// Small helpers
export const li = (title, right = '', { ico, sub, check } = {}) => `
<div class="li">${check === undefined ? '' : `<span class="chk${check ? '' : ' off'}">${check ? icon('Check', 10, 3) : ''}</span>`}
${ico ? `<span class="ico">${icon(ico, 14)}</span>` : ''}
<div class="col" style="flex:1;min-width:0"><span class="t" style="font-size:12px">${title}</span>${sub ? `<span class="s">${sub}</span>` : ''}</div>${right}</div>`;

export const browser = (url, inner, style = '') => `
<div class="card white" style="overflow:hidden;${style}"><div class="chrome"><i></i><i></i><i></i><span class="url">${url}</span></div>${inner}</div>`;

export const phone = (inner, style = '') => `<div class="phone abs" style="${style}"><div class="scr"><span class="notch"></span>${inner}</div></div>`;

export const sk = (w, extra = '') => `<div class="sk" style="width:${w};${extra}"></div>`;
