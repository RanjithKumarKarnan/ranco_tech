import FaqPage from '../../views/FaqPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/faq');

export default function Page() {
  return (
    <>
      <JsonLd path="/faq" />
      <FaqPage />
    </>
  );
}
