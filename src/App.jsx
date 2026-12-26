import { useScrollReveal } from './hooks/useScrollReveal';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
    const appRef = useScrollReveal();

    return (
        <ErrorBoundary>
            <div ref={appRef} className="bg-cream text-ink font-sans antialiased min-h-screen">
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <Projects />
                    <Experience />
                    <Skills />
                    <Certificates />
                    <Contact />
                </main>
                <Footer />
                <BackToTop />
            </div>
        </ErrorBoundary>
    );
}
