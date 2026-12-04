import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Coach from "@/components/Coach";
import Programs from "@/components/Programs";
import Finder from "@/components/Finder";
import Health from "@/components/Health";
import Calculator from "@/components/Calculator";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Trial from "@/components/Trial";
import Ticker from "@/components/Ticker";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Coach />
        <Programs />
        <Finder />
        <Health />
        <Calculator />
        <Pricing />
        <Reviews />
        <Gallery />
        <Faq />
      </main>
      <Trial />
    </>
  );
}
