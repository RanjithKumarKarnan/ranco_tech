import { ArrowRight } from 'lucide-react';
import { Button, Container, PageHero } from '../components/ui';
import { LinkRows } from '../components/sections';

const NotFoundPage = () => (
  <>
    <PageHero
      label="Error 404"
      size="display"
      title="This page doesn’t exist"
      lead="The page may have moved or the link may be incorrect. Let’s get you back on track."
      actions={
        <>
          <Button to="/">Back to home</Button>
          <Button to="/services" variant="outline">Browse services <ArrowRight size={16} aria-hidden="true" /></Button>
        </>
      }
    />
    <Container className="pb-24">
      <LinkRows
        items={[
          { label: 'Services', to: '/services' },
          { label: 'Projects', to: '/projects' },
          { label: 'About', to: '/about' },
          { label: 'Contact', to: '/contact' },
        ]}
      />
    </Container>
  </>
);

export default NotFoundPage;
