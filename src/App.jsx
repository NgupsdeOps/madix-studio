import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import RefundPolicy from './pages/RefundPolicy';
import StudioAssistant from './components/StudioAssistant';
import Admin from './pages/Admin';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Contact = lazy(() => import('./pages/Contact'));
const GetQuote = lazy(() => import('./pages/GetQuote'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: '#101010',
        color: '#B7F34A',
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 600,
      }}
    >
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-quote" element={<GetQuote />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/admin" element={<Admin/>} />
<Route
  path="*"
  element={
    <div style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist on MADIX Studio.</p>
      <a href="/">Back to Home</a>
    </div>
  }
/>
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <StudioAssistant />
    </BrowserRouter>
  );
}