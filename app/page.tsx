import Booking from "@/components/Booking";
import Film from "@/components/Film";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import Services from "@/components/Services";
import Why from "@/components/Why";
import Work from "@/components/Work";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Why />
        <Services />
        <Film />
        <Process />
        <Packages />
        <Work />
        <Reviews />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
