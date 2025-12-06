import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Chatbot } from './components/Chatbot';

function App() {
  return (
    <div className="bg-white min-h-screen text-gray-900 selection:bg-intelli-green selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CaseStudies />
        <Blog />
        <Contact />
        <Footer />
        <ScrollToTop />
        <Chatbot />
      </main>
    </div>
  );
}

export default App;
