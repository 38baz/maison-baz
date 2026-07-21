import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <main className="bg-noir">
      <Loader />
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <WhyChooseUs />
      <Pricing />
      <Booking />
      <Contact />
      <Footer />
      <BackToTop />
    </main>
  );
}
