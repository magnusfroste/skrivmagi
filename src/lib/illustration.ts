// Bildverkstaden: ritar en enkel scen som data-URI-SVG i webbläsaren.
// Inga foton, inga nätanrop, inga typsnitt – bara former och färger.

export interface Scen {
  motiv: string[];
  tid?: string;
  plats?: string;
  fro?: number;
}

function farg(tid?: string): { a: string; b: string; sol: string } {
  const t = (tid || '').toLowerCase();
  if (/natt|stjärn|måne|mörk/.test(t)) return { a: '#101a3a', b: '#2c2a5e', sol: '#f6f2cf' };
  if (/kväll|sol.*ner|skymning/.test(t)) return { a: '#ffb199', b: '#7b6aa8', sol: '#ffcf6b' };
  if (/regn|åska|storm|grå/.test(t)) return { a: '#9fb3c8', b: '#dbe6ef', sol: '#f2f6fa' };
  if (/vinter|snö|is/.test(t)) return { a: '#e9f3fc', b: '#c3d9eb', sol: '#ffffff' };
  if (/höst|löv/.test(t)) return { a: '#ffd9a8', b: '#f5e6d0', sol: '#ffb763' };
  if (/morgon|vår/.test(t)) return { a: '#ffe6c7', b: '#d3ebf6', sol: '#ffd479' };
  return { a: '#cdeafd', b: '#eef8ff', sol: '#ffd479' };
}

const FIGURER = ['#f6a5a5', '#8fc9f0', '#f7c873', '#a8d8a8', '#b9a7f0', '#f2a8d0'];

const MORK = '#2f3a44';

function ogon(x: number, y: number, st: number): string {
  return `<circle cx="${x - st * 0.3}" cy="${y}" r="${st * 0.11}" fill="${MORK}"/>` +
    `<circle cx="${x + st * 0.3}" cy="${y}" r="${st * 0.11}" fill="${MORK}"/>`;
}

function mun(x: number, y: number, st: number): string {
  return `<path d="M${x - st * 0.22} ${y} Q${x} ${y + st * 0.18} ${x + st * 0.22} ${y}" ` +
    `stroke="${MORK}" stroke-width="${Math.max(2, st * 0.07)}" fill="none" stroke-linecap="round"/>`;
}

function ben(x: number, bas: number, st: number, farg: string): string {
  return `<rect x="${x - st * 0.4}" y="${bas}" width="10" height="${st * 0.42}" rx="5" fill="${farg}"/>` +
    `<rect x="${x + st * 0.4 - 10}" y="${bas}" width="10" height="${st * 0.42}" rx="5" fill="${farg}"/>`;
}

/** En figur för ett kort: djur och personer får sina kännetecken, annat blir en rund figur. */
function figur(m: string, x: number, bas: number, st: number, fyll: string): string {
  const cy = bas - st;
  const oy = bas - st * 1.15;
  const my = bas - st * 0.8;
  const huvud = (f: string) => `<circle cx="${x}" cy="${cy}" r="${st}" fill="${f}"/>`;
  if (m.includes('🐰')) {
    const f = '#e9e4f0';
    return ben(x, bas, st, '#c9c0d6') +
      `<ellipse cx="${x - st * 0.38}" cy="${cy - st * 1.45}" rx="${st * 0.22}" ry="${st * 0.7}" fill="${f}"/>` +
      `<ellipse cx="${x + st * 0.38}" cy="${cy - st * 1.45}" rx="${st * 0.22}" ry="${st * 0.7}" fill="${f}"/>` +
      `<ellipse cx="${x - st * 0.38}" cy="${cy - st * 1.45}" rx="${st * 0.1}" ry="${st * 0.5}" fill="#f6b8c8"/>` +
      `<ellipse cx="${x + st * 0.38}" cy="${cy - st * 1.45}" rx="${st * 0.1}" ry="${st * 0.5}" fill="#f6b8c8"/>` +
      huvud(f) + ogon(x, oy, st) +
      `<circle cx="${x}" cy="${my - st * 0.12}" r="${st * 0.1}" fill="#f08aa6"/>` +
      `<rect x="${x - st * 0.12}" y="${my}" width="${st * 0.24}" height="${st * 0.2}" rx="2" fill="#ffffff" stroke="${MORK}" stroke-width="1.5"/>`;
  }
  if (m.includes('🐶')) {
    const f = '#c9935f';
    return ben(x, bas, st, '#8a6a4f') + huvud(f) +
      `<ellipse cx="${x - st * 0.95}" cy="${cy + st * 0.05}" rx="${st * 0.28}" ry="${st * 0.62}" fill="#7a5233"/>` +
      `<ellipse cx="${x + st * 0.95}" cy="${cy + st * 0.05}" rx="${st * 0.28}" ry="${st * 0.62}" fill="#7a5233"/>` +
      `<ellipse cx="${x}" cy="${my - st * 0.05}" rx="${st * 0.4}" ry="${st * 0.3}" fill="#f1dcc0"/>` +
      ogon(x, oy, st) +
      `<ellipse cx="${x}" cy="${my - st * 0.15}" rx="${st * 0.14}" ry="${st * 0.1}" fill="${MORK}"/>` +
      `<ellipse cx="${x}" cy="${my + st * 0.14}" rx="${st * 0.1}" ry="${st * 0.13}" fill="#e56b7c"/>`;
  }
  if (m.includes('🐱')) {
    const f = '#f2a65a';
    return ben(x, bas, st, '#c97f3a') +
      `<path d="M${x - st * 0.9} ${cy - st * 0.35} L${x - st * 0.75} ${cy - st * 1.3} L${x - st * 0.2} ${cy - st * 0.9} Z" fill="${f}"/>` +
      `<path d="M${x + st * 0.9} ${cy - st * 0.35} L${x + st * 0.75} ${cy - st * 1.3} L${x + st * 0.2} ${cy - st * 0.9} Z" fill="${f}"/>` +
      huvud(f) + ogon(x, oy, st) +
      `<path d="M${x - st * 0.1} ${my - st * 0.18} L${x + st * 0.1} ${my - st * 0.18} L${x} ${my - st * 0.06} Z" fill="#e56b7c"/>` +
      `<path d="M${x - st * 0.25} ${my - st * 0.08} L${x - st * 0.85} ${my - st * 0.2} M${x - st * 0.25} ${my} L${x - st * 0.85} ${my + st * 0.05} ` +
      `M${x + st * 0.25} ${my - st * 0.08} L${x + st * 0.85} ${my - st * 0.2} M${x + st * 0.25} ${my} L${x + st * 0.85} ${my + st * 0.05}" ` +
      `stroke="${MORK}" stroke-width="${Math.max(1.5, st * 0.04)}" stroke-linecap="round"/>`;
  }
  if (m.includes('🐉')) {
    const f = '#6cc57a';
    let taggar = '';
    for (let k = -2; k <= 2; k++) {
      const tx = x + k * st * 0.32;
      taggar += `<path d="M${tx - st * 0.16} ${cy - st * 0.9} L${tx} ${cy - st * 1.32} L${tx + st * 0.16} ${cy - st * 0.9} Z" fill="#f2b441"/>`;
    }
    return ben(x, bas, st, '#3f8f4c') + taggar + huvud(f) +
      `<ellipse cx="${x}" cy="${my - st * 0.05}" rx="${st * 0.45}" ry="${st * 0.28}" fill="#a8e0a8"/>` +
      `<circle cx="${x - st * 0.15}" cy="${my - st * 0.1}" r="${st * 0.05}" fill="${MORK}"/>` +
      `<circle cx="${x + st * 0.15}" cy="${my - st * 0.1}" r="${st * 0.05}" fill="${MORK}"/>` +
      ogon(x, oy - st * 0.1, st);
  }
  if (m.includes('🤖')) {
    const f = '#b8c4cf';
    return ben(x, bas, st, '#6f7d8a') +
      `<path d="M${x} ${cy - st * 0.9} L${x} ${cy - st * 1.35}" stroke="${MORK}" stroke-width="3"/>` +
      `<circle cx="${x}" cy="${cy - st * 1.4}" r="${st * 0.12}" fill="#e85d5d"/>` +
      `<rect x="${x - st * 0.95}" y="${cy - st * 0.9}" width="${st * 1.9}" height="${st * 1.8}" rx="${st * 0.25}" fill="${f}"/>` +
      `<rect x="${x - st * 0.52}" y="${oy - st * 0.12}" width="${st * 0.3}" height="${st * 0.24}" rx="2" fill="#5ad0e6"/>` +
      `<rect x="${x + st * 0.22}" y="${oy - st * 0.12}" width="${st * 0.3}" height="${st * 0.24}" rx="2" fill="#5ad0e6"/>` +
      `<rect x="${x - st * 0.35}" y="${my - st * 0.02}" width="${st * 0.7}" height="${st * 0.16}" rx="2" fill="${MORK}"/>` +
      `<rect x="${x - st * 1.12}" y="${cy - st * 0.2}" width="${st * 0.18}" height="${st * 0.4}" rx="2" fill="#6f7d8a"/>` +
      `<rect x="${x + st * 0.94}" y="${cy - st * 0.2}" width="${st * 0.18}" height="${st * 0.4}" rx="2" fill="#6f7d8a"/>`;
  }
  if (m.includes('👦') || m.includes('👧') || m.includes('👴')) {
    const hud = '#f3c9a3';
    let har = '';
    let extra = '';
    if (m.includes('👦')) {
      har = `<path d="M${x - st} ${cy - st * 0.1} A${st} ${st} 0 0 1 ${x + st} ${cy - st * 0.1} Q${x + st * 0.3} ${cy - st * 0.6} ${x - st} ${cy - st * 0.1} Z" fill="#6b4a2f"/>`;
    } else if (m.includes('👧')) {
      har = `<circle cx="${x - st * 1.05}" cy="${cy + st * 0.1}" r="${st * 0.32}" fill="#c0703a"/>` +
        `<circle cx="${x + st * 1.05}" cy="${cy + st * 0.1}" r="${st * 0.32}" fill="#c0703a"/>`;
      extra = `<path d="M${x - st} ${cy - st * 0.05} A${st} ${st} 0 0 1 ${x + st} ${cy - st * 0.05} Q${x} ${cy - st * 0.55} ${x - st} ${cy - st * 0.05} Z" fill="#c0703a"/>`;
    } else {
      extra = `<ellipse cx="${x - st * 0.92}" cy="${cy - st * 0.2}" rx="${st * 0.22}" ry="${st * 0.32}" fill="#eeeeee"/>` +
        `<ellipse cx="${x + st * 0.92}" cy="${cy - st * 0.2}" rx="${st * 0.22}" ry="${st * 0.32}" fill="#eeeeee"/>` +
        `<path d="M${x - st * 0.6} ${my - st * 0.15} Q${x} ${bas + st * 0.35} ${x + st * 0.6} ${my - st * 0.15} Q${x} ${my + st * 0.05} ${x - st * 0.6} ${my - st * 0.15} Z" fill="#f4f4f4" stroke="#d6d6d6" stroke-width="1.5"/>`;
    }
    const lur = m.includes('👴') ? '' : mun(x, my, st);
    return ben(x, bas, st, '#4f6b8a') + har + huvud(hud) + extra + ogon(x, oy, st) + lur;
  }
  return huvud(fyll) + ogon(x, oy, st) +
    `<path d="M${x - st * 0.28} ${bas - st * 0.8} Q${x} ${bas - st * 0.58} ${x + st * 0.28} ${bas - st * 0.8}" ` +
    `stroke="${MORK}" stroke-width="${Math.max(2, st * 0.07)}" fill="none" stroke-linecap="round"/>` +
    ben(x, bas, st, 'rgba(47,58,68,0.35)');
}

export function ritaScen({ motiv, tid, fro = 7 }: Scen): string {
  const c = farg(tid);
  let s = Math.abs(Math.floor(fro)) % 2147483647 || 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;

  // Himmel
  let svg =
    '<defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1">' +
    `<stop offset="0%" stop-color="${c.a}"/><stop offset="100%" stop-color="${c.b}"/>` +
    '</linearGradient></defs>' +
    '<rect width="600" height="460" fill="url(#h)"/>';

  // Stjärnor på natten
  if (/^#101a3a$/.test(c.a)) {
    for (let i = 0; i < 30; i++) {
      svg += `<circle cx="${Math.floor(r() * 590)}" cy="${Math.floor(r() * 240)}" r="${1 + Math.floor(r() * 2)}" fill="#ffffff" opacity="0.8"/>`;
    }
  }

  // Sol eller måne
  svg += `<circle cx="488" cy="86" r="42" fill="${c.sol}" opacity="0.95"/>`;

  // Moln
  for (let i = 0; i < 3; i++) {
    const x = 60 + Math.floor(r() * 440);
    const y = 40 + Math.floor(r() * 90);
    svg += `<ellipse cx="${x}" cy="${y}" rx="${30 + Math.floor(r() * 24)}" ry="15" fill="#ffffff" opacity="0.55"/>`;
  }

  // Kullar
  svg +=
    '<path d="M0 384 Q150 336 300 384 T600 374 L600 460 L0 460 Z" fill="#a9dcb2"/>' +
    '<path d="M0 414 Q200 376 380 416 T600 408 L600 460 L0 460 Z" fill="#7cc98a"/>';

  // Träd
  for (let i = 0; i < 3; i++) {
    const x = 40 + i * 210 + Math.floor(r() * 40);
    const h = 64 + Math.floor(r() * 34);
    svg +=
      `<rect x="${x - 5}" y="${392 - h * 0.35}" width="10" height="${h * 0.4}" rx="4" fill="#8a6a4f"/>` +
      `<circle cx="${x}" cy="${386 - h * 0.5}" r="${h * 0.5}" fill="#63b878" opacity="0.95"/>`;
  }

  // Figurer: en per valt kort (högst fyra). Ett djur eller en person ritas som sig själv,
  // andra kort blir en rund figur i olika färger.
  const antal = Math.min(4, Math.max(1, motiv.filter(Boolean).length));
  for (let i = 0; i < antal; i++) {
    const x = 150 + i * 96 + Math.floor(r() * 16);
    const bas = 404 - (i % 2) * 14;
    const storlek = i === 0 ? 52 : 34;
    const fyll = FIGURER[(Math.abs(fro) + i * 3) % FIGURER.length];
    svg += figur(motiv[i] || '', x, bas, storlek, fyll);
  }

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 460" width="600" height="460">${svg}</svg>`);
}

export function ritaOmslag(titel: string, motiv: string[], tid?: string): string {
  return ritaScen({ motiv: motiv.length ? motiv : ['x'], tid, fro: titel.length * 37 + 11 });
}