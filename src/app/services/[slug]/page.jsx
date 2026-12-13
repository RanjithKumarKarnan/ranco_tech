import ServiceDetailPage from '../../../views/ServiceDetailPage';
import JsonLd from '../../../components/JsonLd';
import { services } from '../../../data/services';
import { toMetadata } from '../../../seo/meta';

// Only the services in src/data/services.js exist; any other slug is a 404
export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return toMetadata(`/services/${slug}`);
}

export default async function Page({ params }) {
  const { slug } = await params;
  return (
    <>
      <JsonLd path={`/services/${slug}`} />
      <ServiceDetailPage slug={slug} />
    </>
  );
}
