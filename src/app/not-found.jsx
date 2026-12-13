import NotFoundPage from '../views/NotFoundPage';
import { toMetadata } from '../seo/meta';

export const metadata = toMetadata('/404');

export default function NotFound() {
  return <NotFoundPage />;
}
