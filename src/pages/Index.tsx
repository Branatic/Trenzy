import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import FeaturedProducts from "@/components/FeaturedProducts";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import About from "@/components/About";
import FlavorCarousel from "@/components/FlavorCarousel";
import HowItWorks from "@/components/HowItWorks";
import InstagramFeed from "@/components/InstagramFeed";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* 1. Hero Section with Video Background */}
        <Hero />

        {/* 2. About Section - Meet Trenzy */}
        <About />

        {/* 3. Featured Products */}
        <FeaturedProducts />

        {/* 4. Flavor Carousel */}
        <FlavorCarousel />

        {/* 5. How It Works */}
        <HowItWorks />

        {/* 6. Testimonials */}
        <Testimonials />

        {/* 7. Instagram Feed */}
        <InstagramFeed />

        {/* 8. CTA Section */}
        <CTA />

        {/* 9. Newsletter */}
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
