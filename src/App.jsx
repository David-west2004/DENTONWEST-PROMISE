import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedWork from './components/FeaturedWork';
import ContactSection from './components/ContactSection';

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f5f0e8] text-[#16202a] antialiased selection:bg-[#c86d2d] selection:text-white">
        <Navbar />

        <main>
          <Hero />
          <About />
          <FeaturedWork />
          <ContactSection />
        </main>

        <footer className="border-t border-[#dfd5c7] bg-[#f5f0e8]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#57534e] sm:flex-row">
            <p>
              &copy; {currentYear} Dentonwest Promise Amachree. 
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/David-west2004"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#16202a] transition hover:text-[#c86d2d]"
              >
                GitHub
              </a>
              <a
                href="mailto:promisedentonwest@gmail.com"
                className="font-medium text-[#16202a] transition hover:text-[#c86d2d]"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}