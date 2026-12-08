import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import { Contact, Footer, Log, Services, Stack } from "./components/Sections.jsx";
import Work from "./components/Work.jsx";

// One page, one terminal: who I am, every project in one filterable wall, what I build,
// where I've worked, my stack, and how to reach me.
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Log />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
