import AboutPage from '../../views/AboutPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/about');

export default function Page() {
  return (
    <>
      <JsonLd path="/about" />
      <AboutPage />
    </>
  );
}
