import ContactPage from '../../views/ContactPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/contact');

export default function Page() {
  return (
    <>
      <JsonLd path="/contact" />
      <ContactPage />
    </>
  );
}
