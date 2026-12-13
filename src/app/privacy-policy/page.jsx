import PrivacyPolicyPage from '../../views/PrivacyPolicyPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/privacy-policy');

export default function Page() {
  return (
    <>
      <JsonLd path="/privacy-policy" />
      <PrivacyPolicyPage />
    </>
  );
}
