// Names in the text that link out. Write {{Name}} in any page or post and it becomes a dotted link;
// hovering it fades in public/images/scenes/<scene>.webp beside the text.
// `left` puts the picture on the left (on the home page they alternate); without `href` the words only show their picture.
// {{Name|https://…}} links somewhere else for that one mention.
// `bio` shows a card above the name instead of a picture; `name` is what the card calls them, if not the same.
export type Place = { bio?: string; name?: string; href?: string; scene?: string; left?: boolean; by?: string; lic?: string[]; src?: string };
const CC = 'https://creativecommons.org/licenses/', WM = 'https://commons.wikimedia.org/wiki/File:';
const BYSA = ['CC BY-SA 4.0', CC + 'by-sa/4.0'];
export const PLACES: Record<string, Place> = {
  'Korea University': { href: 'https://www.korea.edu/', scene: 'korea-campus', by: 'Mannaa mohamed', lic: BYSA, src: WM + 'Korea_University_Anam_Campus.jpg' },
  'a leader at my church': { scene: 'church-guitar', left: true },
  'Sume': { href: '/sume', scene: 'sume' },
  'Lucktime': { href: 'https://www.luckti.me/', scene: 'lucktime' },
  'Chase': { href: 'https://www.chasehuh.com/', scene: 'chase-david', left: true },
  'Chase Huh': { href: 'https://www.chasehuh.com/', scene: 'chase-david', left: true },
  'Founders Inc': { href: 'https://f.inc/', scene: 'founders-inc', by: 'Gregory Varnum', lic: BYSA, src: WM + 'View_from_Fort_Mason_-_March_2018_(0082).jpg' },

  // investors, on the Sume page
  'Brian Yun': { href: 'https://x.com/brianyunmd', bio: 'CEO at [Endo Health](https://endohealth.ai)' },
  'Juyoung Hong': { href: 'https://www.linkedin.com/in/juyoung-hong', bio: 'CEO at [Rapport Labs](https://rapportlabs.kr)' },
  'Kibaek Ryu': { href: 'https://x.com/kibaekr', name: 'Keith Ryu', bio: 'Ex-CEO at [Fountain](https://www.fountain.com)' },
  'Woonyeon Kim': { href: 'https://www.linkedin.com/in/jacobwkim', bio: 'CEO at [Gravity Labs](https://www.ahealth.app)' },
  'Vincent Zhu': { href: 'https://x.com/vincentzhu', bio: 'Building [SpaceXSI](https://x.com/SpaceXSI), ex-growth at [Cursor](https://cursor.com)' },
  'Jae Ahn': { href: 'https://www.linkedin.com/in/jaegu-ahn', bio: 'Ex-VC at [Bass Ventures](https://bass.vc), ex-Bain' },
  'Josh Goldman': { href: 'https://x.com/joshgoldman', bio: 'COO at [VEED](https://www.veed.io)' },
  'Jachin Cheng': { href: 'https://www.linkedin.com/in/jachin', bio: 'APAC AI Lead at [Coupang](https://www.coupang.com)' },
  'Bryan Kim': { href: 'https://x.com/kirbyman01', bio: 'Ex-partner at [a16z](https://a16z.com)' },
};
