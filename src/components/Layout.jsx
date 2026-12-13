import Header from './Header';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import PageEffects from './PageEffects';

const Layout = ({ children }) => (
  <>
    <PageEffects />
    <a href="#main" className="pill pill-solid sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:h-10 focus:px-[18px]">
      Skip to content
    </a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    <FloatingButtons />
  </>
);

export default Layout;
