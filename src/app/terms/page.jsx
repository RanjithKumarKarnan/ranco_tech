import TermsPage from '../../views/TermsPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/terms');

export default function Page() {
  return (
    <>
      <JsonLd path="/terms" />
      <TermsPage />
    </>
  );
}
