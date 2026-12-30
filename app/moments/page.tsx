import type { Metadata } from 'next';
import Clip from '@/components/Clip';
import Page from '@/components/Page';
import moments from '@/content/moments.json';

export const metadata: Metadata = { title: 'Moments' };

export default function Moments() {
  return (
    <Page path="/moments">
      <h1>Moments</h1>
      <div className="moments">
        {moments.map(({ file, width, height, alt }, i) => {
          const src = '/images/moments/' + file;
          return file.endsWith('.mp4')
            ? <Clip key={file} src={src} poster={src.replace('.mp4', '.webp')} width={width} height={height} alt={alt} />
            : <img key={file} src={src} width={width} height={height} alt={alt} loading={i > 1 ? 'lazy' : undefined} />;
        })}
      </div>
    </Page>
  );
}
