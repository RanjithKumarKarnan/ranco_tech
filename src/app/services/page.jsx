import ServicesPage from '../../views/ServicesPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/services');

export default function Page() {
  return (
    <>
      <JsonLd path="/services" />
      <ServicesPage />
    </>
  );
}
