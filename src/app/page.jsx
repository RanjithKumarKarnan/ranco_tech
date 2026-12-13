import HomePage from '../views/HomePage';
import JsonLd from '../components/JsonLd';
import { toMetadata } from '../seo/meta';

export const metadata = toMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd path="/" />
      <HomePage />
    </>
  );
}
