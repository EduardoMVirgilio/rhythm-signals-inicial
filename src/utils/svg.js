import { ACCENT, INK, SUB } from "../data/finger-data.js";

export function getSignSVG(num) {
  return `<img class="sign-svg" src="${import.meta.env.BASE_URL}signs/${num}.svg" alt="" aria-hidden="true">`;
}

export function handSVG(pattern, step = -1, color = ACCENT, reverse = false) {
  const xs = [26, 44, 62, 80],
    hs = [44, 48, 44, 38];
  let f = "";
  pattern.forEach((up, i) => {
    const finger = reverse ? pattern.length - 1 - i : i;
    const lit = i === step,
      x = xs[i];
    if (up) {
      const y = 62 - hs[finger];
      f += `<rect x="${x - 6}" y="${y}" width="12" height="${hs[finger]}" rx="6" fill="${lit ? color : "#fff"}" stroke="${INK}" stroke-width="2"/>
            <circle cx="${x}" cy="${y + 5}" r="3" fill="${lit ? "#fff" : color}"/>`;
    } else {
      // dedo doblado; si el cursor pasa por acá, solo se resalta el contorno (silencio)
      f += `<rect x="${x - 6}" y="52" width="12" height="12" rx="4" fill="#e2e8f0" stroke="${lit ? color : INK}" stroke-width="${lit ? 3 : 2}"/>`;
    }
    f += `<text x="${x}" y="97" text-anchor="middle" font-size="11" font-weight="700" fill="${lit ? color : "#6b7280"}">${SUB[i]}</text>`;
  });
  const label = pattern.map((v, i) => (v ? SUB[i] : "-")).join(" ");
  return `<svg viewBox="0 0 106 102" role="img" aria-label="Mano mostrando ${label}">
    ${f}
    <rect x="16" y="58" width="74" height="24" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.2"/>
    <rect x="22" y="68" width="32" height="9" rx="4.5" fill="#f1f5f9" stroke="${INK}" stroke-width="1.8"/>
  </svg>`;
}
