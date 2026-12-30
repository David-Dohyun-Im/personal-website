// Names in the text that link out. Write {{Name}} in a page and it becomes a dotted link;
// hovering it fades in images/scenes/<scene>.webp beside the text.
const CC = 'https://creativecommons.org/licenses/', WM = 'https://commons.wikimedia.org/wiki/File:';
const BYSA = ['CC BY-SA 4.0', CC + 'by-sa/4.0'], BY = ['CC BY 4.0', CC + 'by/4.0'];
export const PLACES = {
  'Korea University': { href: 'https://www.korea.edu/', scene: 'korea-university', by: 'Mannaa mohamed', lic: BYSA, src: WM + 'Korea_University_Anam_Campus.jpg' },
  'Sume': { href: 'https://www.sume.com/', scene: 'sume' },
  'Seoul National University': { href: 'https://en.snu.ac.kr/', scene: 'snu', by: 'วิทวัส มงคลนวเสถียร', lic: BYSA, src: WM + 'SNU_Maingate.jpg' },
  'IEEE Transactions': { href: 'https://www.ieee.org/', scene: 'ieee', by: 'ProjectManhattan', lic: ['CC0', 'https://creativecommons.org/publicdomain/zero/1.0/'], src: WM + 'IEEE_Transactions_on_education.jpg' },
  'Coursera': { href: 'https://www.coursera.org/', scene: 'coursera', by: 'Coolcaesar', lic: BY, src: WM + '381_E._Evelyn_Avenue.jpg' },
  'Lucktime': { href: 'https://www.luckti.me/', scene: 'lucktime' },
  'ICLR': { href: 'https://iclr.cc/', scene: 'iclr', by: 'TheGlobetrotter', lic: BYSA, src: WM + 'ICLR_2026_Main_Stage.jpg' },
  'Kakao': { href: 'https://www.kakaocorp.com/', scene: 'kakao', by: 'Shwangtianyuan', lic: BYSA, src: WM + 'Kakao_Friends_at_172_East_Nanjing_Road-20220828.jpg' },
  'LG': { href: 'https://www.lgcorp.com/', scene: 'lg', by: 'Seoul Metropolitan Government', lic: BY, src: WM + 'Yeouido_Park_(%EC%97%AC%EC%9D%98%EB%8F%84%EA%B3%B5%EC%9B%90)_2013178_002_%EC%9B%90%EA%B2%BD2_resize.jpg' },
  'Chaewon Huh': { href: 'https://x.com/chasehuh' },
  'Founders Inc': { href: 'https://f.inc/', scene: 'founders-inc', by: 'Gregory Varnum', lic: BYSA, src: WM + 'View_from_Fort_Mason_-_March_2018_(0082).jpg' },
};
export const link = html => {
  const used = new Set();
  html = html.replace(/\{\{([^}]+)\}\}/g, (_, name) => {
    const p = PLACES[name];
    if (!p) throw new Error('No such place: ' + name);
    if (p.scene) used.add(name);
    return `<a href="${p.href}" target="_blank" rel="noopener"${p.scene ? ` data-scene="${p.scene}"` : ''}>${name}</a>`;
  });
  const scenes = [...used].map(name => {
    const { scene, by, lic } = PLACES[name];
    return `<div class="scene" id="scene-${scene}" aria-hidden="true">${by ? `<small>Photo: ${by}, ${lic[0]}</small>` : ''}</div>`;
  }).join('\n');
  return { html, scenes };
};
// plain-text credits, served at /images/scenes/credits.txt
export const credits = () => 'Photos shown behind the text on dohyun.im. Each was cropped, lightened and turned into a halftone;\nthe halftone versions are shared under the same license as the original.\n\n' +
  Object.entries(PLACES).filter(([, p]) => p.by).map(([name, p]) => `${name}\n  Photo by ${p.by}, ${p.lic[0]} (${p.lic[1]})\n  ${p.src}\n`).join('\n');
