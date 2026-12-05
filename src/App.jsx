import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import Gallery from "./components/Gallery.jsx";
import CtaBand from "./components/CtaBand.jsx";
import Registration from "./components/Registration.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body text-ink antialiased selection:bg-clay/25 selection:text-ink">
      <a
        href="#main"
        className="sr-only rounded-full bg-clay-deep px-5 py-3 font-heading font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Stats />
        <Services />
        <Gallery />
        <CtaBand />
        <Registration />
        <Newsletter />
        <Faq />
      </main>

      <Footer />
    </div>
  );
}
