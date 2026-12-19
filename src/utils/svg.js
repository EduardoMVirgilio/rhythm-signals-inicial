import { ACCENT, INK, SUB } from "../data/finger-data.js";

export function getSignSVG(num) {
  const s =
    'stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const fill =
    'fill="#fef3c7" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"';
  const arr =
    'stroke="#e11d48" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const dash =
    'stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 3" fill="none"';

  const wrap = (inner) => `
        <svg viewBox="0 0 120 72" class="sign-svg" aria-hidden="true">
          <defs>
            <marker id="ah-${num}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#e11d48"/>
            </marker>
          </defs>
          ${inner}
        </svg>`;

  const icons = {
    "01": wrap(
      `<path d="M26 48 Q45 40 60 36" ${fill}/><path d="M40 34 Q68 18 96 34" ${arr} marker-end="url(#ah-01)"/><circle cx="96" cy="34" r="2.5" fill="#e11d48"/>`,
    ),
    "03": wrap(
      `<ellipse cx="52" cy="24" rx="22" ry="8" ${dash}/><line x1="26" y1="48" x2="72" y2="48" ${arr} marker-end="url(#ah-03)"/><rect x="78" y="39" width="16" height="16" rx="5" ${fill}/><line x1="82" y1="39" x2="82" y2="45" ${s}/><line x1="86" y1="39" x2="86" y2="45" ${s}/><line x1="90" y1="39" x2="90" y2="45" ${s}/>`,
    ),
    "04": wrap(
      `<path d="M30 34 L54 34 L54 28 L72 28 L72 34 L54 34 L54 46 L30 46 Z" ${fill}/><line x1="76" y1="31" x2="100" y2="31" ${arr} marker-end="url(#ah-04)"/><circle cx="104" cy="31" r="4" fill="#0f172a"/>`,
    ),
    "05": wrap(
      `<circle cx="44" cy="18" r="3" fill="#0f172a"/><circle cx="60" cy="16" r="3" fill="#0f172a"/><circle cx="76" cy="18" r="3" fill="#0f172a"/><path d="M28 54 L46 34" ${s}/><path d="M92 54 L74 34" ${s}/><line x1="34" y1="54" x2="54" y2="34" ${arr} marker-end="url(#ah-05)"/><line x1="86" y1="54" x2="66" y2="34" ${arr} marker-end="url(#ah-05)"/>`,
    ),
    "06": wrap(
      `<circle cx="60" cy="48" r="9" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M26 36 A36 30 0 0 1 94 36" ${arr} marker-end="url(#ah-06)"/><line x1="26" y1="48" x2="26" y2="36" ${s}/>`,
    ),
    25: wrap(
      `<path d="M46 56 L46 32 Q46 28 50 28 Q53 28 53 32 L53 40 M53 26 Q53 22 57 22 Q60 22 60 26 L60 39 M60 25 Q60 21 64 21 Q67 21 67 25 L67 39 M67 29 Q67 25 71 25 Q74 25 74 29 L74 56 Z" ${fill}/><line x1="38" y1="16" x2="82" y2="16" ${arr}/>`,
    ),
    35: wrap(
      `<circle cx="60" cy="22" r="9" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="46" y="34" width="28" height="22" rx="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><line x1="30" y1="36" x2="90" y2="36" ${arr} marker-end="url(#ah-35)"/>`,
    ),
    50: wrap(
      `<ellipse cx="60" cy="24" rx="18" ry="10" fill="#fff" stroke="#0f172a" stroke-width="2"/><circle cx="60" cy="24" r="5" fill="#0f172a"/><line x1="60" y1="58" x2="60" y2="39" ${arr} marker-end="url(#ah-50)"/>`,
    ),
    "07": wrap(
      `<path d="M26 42 L50 42" ${s}/><path d="M70 30 L94 30" ${s}/><line x1="38" y1="56" x2="38" y2="16" ${arr} marker-end="url(#ah-07)"/><line x1="82" y1="16" x2="82" y2="56" ${arr} marker-end="url(#ah-07)"/>`,
    ),
    "08": wrap(
      `<rect x="34" y="22" width="52" height="34" rx="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="43" y="31" width="14" height="14" rx="4" ${fill}/><rect x="63" y="31" width="14" height="14" rx="4" ${fill}/>`,
    ),
    "09": wrap(
      `<path d="M40 50 Q50 28 60 32" ${s}/><path d="M80 50 Q70 28 60 32" ${s}/><circle cx="60" cy="30" r="6" fill="#fef3c7" stroke="#e11d48" stroke-width="2"/>`,
    ),
    10: wrap(
      `<circle cx="60" cy="32" r="14" ${fill}/><circle cx="60" cy="32" r="7" fill="#fff" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="56" x2="60" y2="48" ${arr}/>`,
    ),
    11: wrap(
      `<path d="M22 40 L76 40" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><line x1="22" y1="26" x2="96" y2="26" ${arr} marker-end="url(#ah-11)"/>`,
    ),
    23: wrap(
      `<path d="M36 28 Q60 16 84 28" ${s}/><path d="M36 44 Q60 56 84 44" ${s}/><line x1="60" y1="16" x2="60" y2="24" ${arr}/><line x1="60" y1="56" x2="60" y2="48" ${arr}/>`,
    ),
    32: wrap(
      `<line x1="20" y1="32" x2="100" y2="32" ${arr} marker-end="url(#ah-32)"/><path d="M60 18 L60 46" ${s}/><circle cx="60" cy="52" r="4" fill="#0f172a"/>`,
    ),
    43: wrap(
      `<line x1="26" y1="22" x2="94" y2="48" ${arr} marker-end="url(#ah-43)"/><circle cx="34" cy="25" r="5" ${fill}/>`,
    ),
    46: wrap(
      `<line x1="28" y1="22" x2="54" y2="48" ${s}/><line x1="92" y1="22" x2="66" y2="48" ${s}/><rect x="46" y="46" width="28" height="10" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>`,
    ),
    13: wrap(
      `<ellipse cx="60" cy="40" rx="32" ry="12" ${dash}/><path d="M40 36 L76 36" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><path d="M84 34 A26 10 0 0 1 60 52" ${arr} marker-end="url(#ah-13)"/>`,
    ),
    17: wrap(
      `<path d="M44 26 L76 26 Q86 26 86 36 Q86 46 76 46 L44 46" ${s}/><path d="M44 26 L48 22 M44 26 L48 30" ${arr}/><path d="M76 46 L72 42 M76 46 L72 50" ${arr}/>`,
    ),
    18: wrap(
      `<circle cx="60" cy="36" r="14" ${dash}/><path d="M60 22 A14 14 0 0 1 74 36" ${arr} marker-end="url(#ah-18)"/><rect x="48" y="31" width="24" height="10" rx="4" ${fill}/>`,
    ),
    19: wrap(
      `<line x1="34" y1="50" x2="86" y2="50" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><rect x="48" y="28" width="24" height="20" rx="6" ${fill}/><line x1="60" y1="10" x2="60" y2="24" ${arr} marker-end="url(#ah-19)"/>`,
    ),
    20: wrap(
      `<line x1="34" y1="54" x2="86" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><rect x="48" y="16" width="24" height="18" rx="6" ${fill}/><line x1="60" y1="36" x2="60" y2="48" ${dash}/>`,
    ),
    24: wrap(
      `<circle cx="60" cy="36" r="18" ${dash}/><path d="M46 22 A18 18 0 0 1 78 36" ${arr} marker-end="url(#ah-24)"/><path d="M74 50 A18 18 0 0 1 42 36" ${arr} marker-end="url(#ah-24)"/>`,
    ),
    26: wrap(
      `<path d="M26 36 L68 36" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="68" y1="36" x2="96" y2="36" ${arr} marker-end="url(#ah-26)"/>`,
    ),
    28: wrap(
      `<path d="M52 20 A16 16 0 1 0 52 52" ${s}/><rect x="68" y="22" width="22" height="28" rx="4" ${fill}/><text x="79" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">4</text>`,
    ),
    29: wrap(
      `<path d="M36 32 Q60 10 84 32" ${s}/><rect x="49" y="34" width="22" height="24" rx="4" ${fill}/><text x="60" y="51" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">2</text>`,
    ),
    30: wrap(
      `<line x1="60" y1="16" x2="60" y2="54" ${arr} marker-end="url(#ah-30)"/><line x1="36" y1="42" x2="84" y2="42" ${dash}/>`,
    ),
    31: wrap(
      `<rect x="44" y="36" width="32" height="20" rx="5" ${fill}/><line x1="50" y1="36" x2="50" y2="16" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="60" y1="36" x2="60" y2="16" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="36" x2="70" y2="28" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`,
    ),
    33: wrap(
      `<line x1="36" y1="22" x2="84" y2="22" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><line x1="60" y1="22" x2="60" y2="54" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><line x1="78" y1="30" x2="78" y2="54" ${arr} marker-end="url(#ah-33)"/>`,
    ),
    34: wrap(
      `<line x1="38" y1="54" x2="38" y2="18" ${arr} marker-end="url(#ah-34)"/><line x1="82" y1="18" x2="82" y2="54" ${arr} marker-end="url(#ah-34)"/><path d="M26 36 L50 36" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/><path d="M70 36 L94 36" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>`,
    ),
    51: wrap(
      `<line x1="38" y1="54" x2="58" y2="22" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><line x1="82" y1="54" x2="62" y2="22" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/><path d="M54 14 L60 10 L66 14" ${arr}/>`,
    ),
    12: wrap(
      `<path d="M20 36 Q35 16 50 36 T80 36 T100 36" ${arr} marker-end="url(#ah-12)"/>`,
    ),
    15: wrap(
      `<rect x="46" y="18" width="12" height="36" rx="4" ${fill}/><rect x="62" y="18" width="12" height="36" rx="4" ${fill}/>`,
    ),
    21: wrap(
      `<line x1="48" y1="18" x2="48" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="72" y1="18" x2="72" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="42" y1="36" x2="22" y2="36" ${arr} marker-end="url(#ah-21)"/><line x1="78" y1="36" x2="98" y2="36" ${arr} marker-end="url(#ah-21)"/>`,
    ),
    22: wrap(
      `<line x1="28" y1="18" x2="28" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="92" y1="18" x2="92" y2="54" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><line x1="34" y1="36" x2="54" y2="36" ${arr} marker-end="url(#ah-22)"/><line x1="86" y1="36" x2="66" y2="36" ${arr} marker-end="url(#ah-22)"/>`,
    ),
    27: wrap(
      `<circle cx="42" cy="30" r="12" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><line x1="58" y1="30" x2="46" y2="30" ${arr} marker-end="url(#ah-27)"/><rect x="70" y="20" width="22" height="28" rx="4" ${fill}/><text x="81" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">1</text>`,
    ),
    39: wrap(
      `<circle cx="60" cy="38" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M56 24 Q40 16 26 28" ${arr} marker-end="url(#ah-39)"/>`,
    ),
    40: wrap(
      `<circle cx="44" cy="38" r="10" ${dash}/><line x1="56" y1="38" x2="96" y2="38" ${arr} marker-end="url(#ah-40)"/>`,
    ),
    41: wrap(
      `<line x1="60" y1="14" x2="60" y2="52" ${arr} marker-end="url(#ah-41)"/><circle cx="60" cy="56" r="3.5" fill="#0f172a"/>`,
    ),
    42: wrap(
      `<path d="M84 44 A28 24 0 0 0 36 44" ${arr} marker-end="url(#ah-42)"/><rect x="34" y="46" width="52" height="6" rx="2" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>`,
    ),
    47: wrap(
      `<circle cx="48" cy="34" r="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><line x1="42" y1="38" x2="54" y2="38" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><line x1="86" y1="38" x2="62" y2="38" ${arr} marker-end="url(#ah-47)"/>`,
    ),
    48: wrap(
      `<rect x="40" y="18" width="10" height="36" rx="4" ${fill}/><rect x="70" y="18" width="10" height="36" rx="4" ${fill}/><line x1="52" y1="36" x2="68" y2="36" ${arr} marker-end="url(#ah-48)"/>`,
    ),
  };

  return (
    icons[num] ||
    wrap(
      `<circle cx="60" cy="36" r="18" ${dash}/><path d="M44 36 L76 36" ${arr} marker-end="url(#ah-${num})"/>`,
    )
  );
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
