import TestimonialsPage from '../../views/TestimonialsPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/testimonials');

export default function Page() {
  return (
    <>
      <JsonLd path="/testimonials" />
      <TestimonialsPage />
    </>
  );
}
