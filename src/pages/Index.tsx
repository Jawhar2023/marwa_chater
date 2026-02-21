import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutTeacher from "@/components/AboutTeacher";
import GalleryScroll from "@/components/GalleryScroll";
import Programs from "@/components/Programs";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import BookingContact from "@/components/BookingContact";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import StickyBookingBar from "@/components/StickyBookingBar";

export default function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <AboutTeacher />
      <GalleryScroll />
      <Programs />
      <Results />
      <Testimonials />
      <FAQ />
      <BookingContact />
      <Footer />
      <StickyBookingBar />
    </main>
  );
}
