import SmoothScroll from "@/components/SmoothScroll";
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
import Faq from "@/components/Faq";
import Trial from "@/components/Trial";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Header />
      <main>
        <Hero />
        <About />
        <Coach />
        <Programs />
        <Finder />
        <Health />
        <Calculator />
        <Pricing />
        <Reviews />
        <Faq />
      </main>
      <Trial />
    </>
  );
}
