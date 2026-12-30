import { PLACES } from '@/lib/places';

export const dynamic = 'force-static';

// photo licenses, as plain text
export function GET() {
  const seen = new Set<string>();
  const lines = Object.entries(PLACES)
    .filter(([, p]) => p.by && !seen.has(p.scene!) && seen.add(p.scene!))
    .map(([name, p]) => `${name}\n  Photo by ${p.by}, ${p.lic![0]} (${p.lic![1]})\n  ${p.src}\n`);
  return new Response(
    'Photos shown behind the text on dohyun.im. Each was cropped, lightened and turned into a halftone;\nthe halftone versions are shared under the same license as the original.\n\n' + lines.join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
