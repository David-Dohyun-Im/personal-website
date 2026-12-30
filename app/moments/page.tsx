import type { Metadata } from 'next';
import Page from '@/components/Page';
import moments from '@/content/moments.json';

export const metadata: Metadata = { title: 'Moments' };

export default function Moments() {
  return (
    <Page path="/moments">
      <h1>Moments</h1>
      <div className="moments">
        {moments.map(({ file, width, height, alt }) => <img key={file} src={`/images/moments/${file}`} width={width} height={height} alt={alt} />)}
      </div>
    </Page>
  );
}
