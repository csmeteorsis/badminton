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
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-sky via-[#e9ecf9] to-cream font-body text-ink antialiased selection:bg-clay/25 selection:text-ink">
      {/* Ambient clouds behind everything */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60rem]">
        <div className="absolute -left-32 top-64 h-80 w-[28rem] rounded-full bg-white/55 blur-3xl" />
        <div className="absolute -right-24 top-96 h-72 w-[26rem] rounded-full bg-white/50 blur-3xl" />
        <div className="absolute left-1/3 top-[52rem] h-64 w-[30rem] rounded-full bg-white/45 blur-3xl" />
      </div>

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
