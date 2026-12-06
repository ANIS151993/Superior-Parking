import { pageMetadata } from '../lib/seo';
import PageIntro from '../components/sections/PageIntro';
const description = 'Find your way back to Superior Parking’s home page or parking rates.';

export const metadata = pageMetadata('Page Not Found', description, '/404/', true);

export default function Page() {
  return (
    <>
      <PageIntro title="Page not found" description="Try the home page or go straight to the parking rates.">
        <div className="actions">
          <a className="button accent" href="/">Back to home</a>
          <a className="button light-outline" href="/parking-rates/">View parking rates</a>
        </div>
      </PageIntro>
    </>
  );
}
