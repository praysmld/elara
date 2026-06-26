import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Collections from "./components/Collections";
import Philosophy from "./components/Philosophy";
import Craft from "./components/Craft";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Philosophy />
        <Craft />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
