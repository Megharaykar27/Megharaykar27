// Draws the profile banner (light and dark) and the flower divider as SVG files.
// The fonts are embedded (only the letters used), so the banner looks the same everywhere.
// Run: node tools/build-art.mjs <path to python with fontTools>
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, "..", "assets");
const FONTS = path.join(here, "..", "..", "portfolio", "assets", "fonts");
const PY = process.argv[2] || "python";

const TEXT = {
  name: "Megha", italic: "Raykar bloom.",
  line: "I turn small ideas into web apps that ",
  small: "MCA STUDENT · FULL-STACK DEVELOPER · KARNATAKA, INDIA",
};
function subset(file, text) {
  const tmp = path.join(OUT, "_tmp.woff2");
  execFileSync(PY, ["-m", "fontTools.subset", path.join(FONTS, file), `--text=${text}`, "--flavor=woff2", `--output-file=${tmp}`, "--layout-features=*"]);
  const b64 = fs.readFileSync(tmp).toString("base64");
  fs.rmSync(tmp);
  return b64;
}
const all = Object.values(TEXT).join("");
const fonts = `@font-face{font-family:B;src:url(data:font/woff2;base64,${subset("bodoni.woff2", TEXT.name + TEXT.line + "I")})}`
  + `@font-face{font-family:B;font-style:italic;src:url(data:font/woff2;base64,${subset("bodoni-italic.woff2", TEXT.italic)})}`
  + `@font-face{font-family:J;src:url(data:font/woff2;base64,${subset("jost.woff2", TEXT.small)})}`;

// one petal pointing up from (0,0)
const petal = (len, w) => `M0 0C${-w} ${-len * 0.28} ${-w * 0.95} ${-len * 0.82} 0 ${-len}C${w * 0.95} ${-len * 0.82} ${w} ${-len * 0.28} 0 0Z`;
function flower(cx, cy, scale, colours, petals = 12, layers = 4) {
  let g = "";
  for (let l = 0; l < layers; l++) {
    const k = 1 - (l / layers) * 0.62, len = 92 * k, n = petals - l, w = Math.min(40, (Math.PI * len) / n) * 0.82 + 5;
    let ring = "";
    for (let i = 0; i < n; i++) ring += `<path transform="rotate(${((360 / n) * i + l * (180 / n)).toFixed(1)})" d="${petal(len, w)}" fill="${colours[Math.min(colours.length - 1, layers - 1 - l)]}" stroke="${colours[0]}" stroke-opacity=".3" stroke-width=".7"/>`;
    g += `<g class="ring r${l}">${ring}</g>`;
  }
  let seeds = "";
  for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 2.1 * Math.sqrt(i); seeds += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="1.35" fill="${i % 3 ? "#C6A15F" : "#8C6A34"}"/>`; }
  return `<g transform="translate(${cx} ${cy}) scale(${scale})"><g class="bloom">${g}${seeds}</g></g>`;
}
const leaf = (x, y, rot, s, fill) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="${petal(70, 18)}" fill="${fill}"/>`;

function banner(dark) {
  const c = dark
    ? { bg1: "#12241B", bg2: "#1B3326", arch: "#24402F", ink: "#F8F2E7", soft: "#A9BBA4", rose: "#F0B8BF", gold: "#C9A56A", line: "#3E5C49", petals: ["#B9576A", "#D98C99", "#EFC3C6", "#F8E1DF"], leaf: "#5E7F66" }
    : { bg1: "#F8F2E7", bg2: "#FBEFEA", arch: "#FFFCF6", ink: "#1E3A2D", soft: "#4B6B55", rose: "#B9576A", gold: "#B8955A", line: "#E2D5C3", petals: ["#B9576A", "#D98C99", "#EFC3C6", "#F8E1DF"], leaf: "#8FA890" };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="360" viewBox="0 0 1280 360" role="img" aria-labelledby="t">
<title id="t">Megha Raykar: I turn small ideas into web apps that bloom.</title>
<style>${fonts}
.n{font:400 104px B;fill:${c.ink};letter-spacing:-3px}.i{font:italic 400 104px B;fill:${c.rose};letter-spacing:-2px}.n,.i{font-variation-settings:"opsz" 34}.l,.li{font-variation-settings:"opsz" 20}
.l{font:400 31px B;fill:${c.ink}}.li{font:italic 400 31px B;fill:${c.rose}}.s{font:500 15px J;fill:${c.soft};letter-spacing:3.4px}
.bloom{transform-origin:0 0;animation:sway 9s ease-in-out infinite}.r1{animation:breathe 7s ease-in-out infinite}.r2{animation:breathe 7s ease-in-out -2s infinite}
.fall{animation:fall 11s linear infinite}.f2{animation-delay:-4s}.f3{animation-delay:-7.5s}
@keyframes sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}
@keyframes breathe{50%{transform:scale(1.03) rotate(2deg)}}
@keyframes fall{0%{transform:translate(0,-30px) rotate(0);opacity:0}10%{opacity:.8}90%{opacity:.8}100%{transform:translate(-60px,400px) rotate(300deg);opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.bg1}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="${c.petals[3]}" stop-opacity="${dark ? ".18" : ".9"}"/><stop offset="1" stop-color="${c.arch}" stop-opacity="0"/></radialGradient>
<clipPath id="c"><rect width="1280" height="360" rx="28"/></clipPath></defs>
<g clip-path="url(#c)">
<rect width="1280" height="360" fill="url(#g)"/>
<path d="M930 360V170a175 175 0 0 1 350 0v190Z" fill="${c.arch}"/><path d="M930 360V170a175 175 0 0 1 350 0v190Z" fill="url(#glow)"/>
<path d="M946 360V172a159 159 0 0 1 318 0v188" fill="none" stroke="${c.gold}" stroke-opacity=".55"/>
<path d="M1105 360C1100 310 1112 270 1104 222" fill="none" stroke="${c.soft}" stroke-width="2.6" stroke-linecap="round"/>
${leaf(1104, 300, -58, 0.95, c.leaf)}${leaf(1106, 268, 60, 0.85, c.leaf)}
${flower(1105, 196, 0.98, c.petals)}
<g fill="${c.rose}" opacity=".65"><path class="fall" d="M820 0c-6-6-6-16 0-22c6 6 6 16 0 22Z"/><path class="fall f2" d="M700 0c-5-5-5-13 0-18c5 5 5 13 0 18Z"/><path class="fall f3" d="M890 0c-4-4-4-11 0-15c4 4 4 11 0 15Z"/></g>
<text x="72" y="92" class="s">${TEXT.small}</text>
<text x="66" y="212"><tspan class="n">${TEXT.name} </tspan><tspan class="i">Raykar</tspan></text>
<text x="72" y="284"><tspan class="l">${TEXT.line}</tspan><tspan class="li">bloom.</tspan></text>
<path d="M72 312h420" stroke="${c.line}"/><circle cx="500" cy="312" r="3.5" fill="${c.rose}"/>
</g></svg>`;
}

function divider(dark) {
  const line = dark ? "#3E5C49" : "#E2D5C3", rose = dark ? "#F0B8BF" : "#B9576A", leaf_ = dark ? "#5E7F66" : "#8FA890";
  const p = (rot) => `<path transform="rotate(${rot})" d="M0 0c-4-4-4-12 0-16c4 4 4 12 0 16Z" fill="${rose}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="40" viewBox="0 0 1280 40" role="img" aria-label="divider"><path d="M380 20H610M670 20H900" stroke="${line}"/>
<path transform="translate(620 20) rotate(-60)" d="M0 0c-4-5-4-13 0-18c4 5 4 13 0 18Z" fill="${leaf_}"/><path transform="translate(660 20) rotate(60)" d="M0 0c-4-5-4-13 0-18c4 5 4 13 0 18Z" fill="${leaf_}"/>
<g transform="translate(640 20)">${[0, 72, 144, 216, 288].map(p).join("")}<circle r="3" fill="#C6A15F"/></g></svg>`;
}

fs.writeFileSync(path.join(OUT, "banner-light.svg"), banner(false));
fs.writeFileSync(path.join(OUT, "banner-dark.svg"), banner(true));
fs.writeFileSync(path.join(OUT, "divider-light.svg"), divider(false));
fs.writeFileSync(path.join(OUT, "divider-dark.svg"), divider(true));
for (const f of fs.readdirSync(OUT).filter((f) => f.endsWith(".svg"))) console.log(f, Math.round(fs.statSync(path.join(OUT, f)).size / 1024) + " KB");
