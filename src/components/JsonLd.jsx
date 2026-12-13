import { getPageMeta } from '../seo/meta';

// schema.org structured data for a route
const JsonLd = ({ path }) => {
  const { schema } = getPageMeta(path);
  if (!schema?.length) return null;
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
};

export default JsonLd;
