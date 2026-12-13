import ProjectsPage from '../../views/ProjectsPage';
import JsonLd from '../../components/JsonLd';
import { toMetadata } from '../../seo/meta';

export const metadata = toMetadata('/projects');

export default function Page() {
  return (
    <>
      <JsonLd path="/projects" />
      <ProjectsPage />
    </>
  );
}
