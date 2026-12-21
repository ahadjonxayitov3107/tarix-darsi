/* Tarixiy shaxslarning chizma portretlari (illyustratsiya, haqiqiy surat emas) */
window.HPortrait = (() => {
  const SK = { light: "#e9c4a0", mid: "#d6a67a", dark: "#b07a52" };
  function svg(look = {}) {
    const skin = SK[look.skin] || look.skin || SK.mid;
    const robe = look.robe || "#1c4f8f", robe2 = look.robe2 || "#f0b429";
    const hair = look.hair || "#2b1d14", beardC = look.beardColor || hair;
    const fem = !!look.female, hat = look.hat || "none", beard = fem ? "none" : (look.beard || "short");
    const old = !!look.old;
    const parts = [];
    parts.push(`<circle cx="100" cy="100" r="96" fill="${look.bg || "#12284a"}" stroke="#f0b429" stroke-width="3"/>`);
    parts.push(`<clipPath id="pc"><circle cx="100" cy="100" r="94"/></clipPath><g clip-path="url(#pc)">`);
    if (hat === "none" || hat === "crown" || hat === "scholar") parts.push(fem ? `<path d="M58 92 Q56 40 100 38 Q144 40 142 92 L146 160 L54 160Z" fill="${hair}"/>` : `<path d="M64 98 Q60 48 100 46 Q140 48 136 98 Q132 70 100 66 Q68 70 64 98Z" fill="${hair}"/>`);
    parts.push(`<path d="M30 210 Q34 150 100 146 Q166 150 170 210Z" fill="${robe}"/>`);
    parts.push(`<path d="M78 150 L100 186 L122 150" fill="none" stroke="${robe2}" stroke-width="5"/>`);
    parts.push(`<path d="M86 128 L86 150 Q100 160 114 150 L114 128Z" fill="${skin}"/>`);
    parts.push(`<ellipse cx="64" cy="102" rx="7" ry="11" fill="${skin}"/><ellipse cx="136" cy="102" rx="7" ry="11" fill="${skin}"/>`);
    parts.push(`<ellipse cx="100" cy="98" rx="36" ry="44" fill="${skin}"/>`);
    parts.push(`<path d="M76 86 Q84 80 92 85 M108 85 Q116 80 124 86" stroke="${old ? "#ddd" : hair}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
    parts.push(`<ellipse cx="85" cy="95" rx="4" ry="3.2" fill="#1b130d"/><ellipse cx="115" cy="95" rx="4" ry="3.2" fill="#1b130d"/>`);
    parts.push(`<path d="M100 96 L96 113 Q100 116 104 113" stroke="#8a5a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`);
    if (old) parts.push(`<path d="M76 104 q4 3 8 0 M116 104 q4 3 8 0" stroke="#9a6a48" stroke-width="1.5" fill="none"/>`);
    const bc = old ? "#d9d9d9" : beardC;
    if (beard === "long") parts.push(`<path d="M66 104 Q70 150 100 168 Q130 150 134 104 Q128 132 112 128 Q100 124 88 128 Q72 132 66 104Z" fill="${bc}"/><path d="M86 122 Q100 116 114 122" stroke="${bc}" stroke-width="6" fill="none" stroke-linecap="round"/>`);
    else if (beard === "short") parts.push(`<path d="M68 106 Q72 140 100 146 Q128 140 132 106 Q126 128 112 126 Q100 122 88 126 Q74 128 68 106Z" fill="${bc}"/><path d="M86 121 Q100 115 114 121" stroke="${bc}" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    else if (beard === "mustache") parts.push(`<path d="M82 122 Q100 112 118 122 Q100 118 82 122Z" fill="${bc}" stroke="${bc}" stroke-width="3" stroke-linejoin="round"/>`);
    if (beard !== "long" && beard !== "short") parts.push(`<path d="M90 126 Q100 132 110 126" stroke="#8a4a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`);
    const hc = look.hatColor || "#f3efe6";
    if (hat === "turban") parts.push(`<path d="M58 78 Q56 34 100 30 Q144 34 142 78 Q130 64 100 64 Q70 64 58 78Z" fill="${hc}"/><path d="M60 70 Q100 40 140 66 M62 58 Q100 30 138 52" stroke="#c9c2b2" stroke-width="3" fill="none"/><circle cx="100" cy="56" r="6" fill="${robe2}"/>`);
    if (hat === "scholar") parts.push(`<path d="M66 72 Q66 44 100 42 Q134 44 134 72 Q100 62 66 72Z" fill="${hc}"/><path d="M72 64 L128 64" stroke="${robe2}" stroke-width="3"/>`);
    if (hat === "crown") parts.push(`<path d="M64 66 L64 36 L78 52 L90 30 L100 48 L110 30 L122 52 L136 36 L136 66Z" fill="#f0b429" stroke="#8a5f00" stroke-width="2"/><circle cx="100" cy="58" r="5" fill="#e5533d"/><circle cx="78" cy="60" r="3.5" fill="#3cc8cf"/><circle cx="122" cy="60" r="3.5" fill="#3cc8cf"/>`);
    if (hat === "helmet") parts.push(`<path d="M60 84 Q58 40 100 18 Q142 40 140 84 Q120 70 100 70 Q80 70 60 84Z" fill="#8c98a8" stroke="#4b5563" stroke-width="2"/><path d="M100 18 L100 70" stroke="#4b5563" stroke-width="2"/><path d="M97 70 L103 70 L101 98 L99 98Z" fill="#6b7686"/><path d="M60 84 L56 120 L68 112Z M140 84 L144 120 L132 112Z" fill="#5d4a3a"/>`);
    if (hat === "kalpak") parts.push(`<path d="M62 80 Q66 30 100 14 Q134 30 138 80 Q100 66 62 80Z" fill="${hc}"/><path d="M60 80 Q100 62 140 80 L140 88 Q100 72 60 88Z" fill="#2b1d14"/>`);
    if (hat === "fur") parts.push(`<path d="M60 82 Q60 36 100 34 Q140 36 140 82 Q100 66 60 82Z" fill="${look.hatColor || "#a63a2a"}"/><path d="M56 84 Q100 62 144 84 L144 96 Q100 76 56 96Z" fill="#6b4a2e"/>`);
    if (hat === "scarf") parts.push(`<path d="M54 160 Q50 40 100 32 Q150 40 146 160 L134 160 Q136 70 100 62 Q64 70 66 160Z" fill="${hc}"/><path d="M62 64 Q100 50 138 64" stroke="${robe2}" stroke-width="4" fill="none"/>`);
    if (hat === "hood") parts.push(`<path d="M52 170 Q46 36 100 28 Q154 36 148 170 L132 150 Q140 66 100 60 Q60 66 68 150Z" fill="${hc}"/>`);
    if (hat === "mitre") parts.push(`<path d="M66 72 L74 26 L100 12 L126 26 L134 72 Q100 62 66 72Z" fill="#f3efe6" stroke="#f0b429" stroke-width="3"/><path d="M100 14 L100 66 M84 40 L116 40" stroke="#f0b429" stroke-width="4"/>`);
    if (hat === "eastern") parts.push(`<path d="M64 70 Q64 46 100 44 Q136 46 136 70Z" fill="#1b1b1b"/><path d="M92 44 L92 20 L108 20 L108 44Z" fill="#1b1b1b"/><path d="M40 70 L160 70" stroke="#1b1b1b" stroke-width="5"/>`);
    parts.push(`</g>`);
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${(look.label || "").replace(/"/g, "")}">${parts.join("")}</svg>`;
  }
  return { svg };
})();
