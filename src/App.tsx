import { SiteHeader } from './components/SiteHeader';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Gallery } from './components/Gallery';
import { Contact, SiteFooter } from './components/Contact';
import { LocaleProvider } from './content/LocaleContext';

function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <Page />
    </LocaleProvider>
  );
}
