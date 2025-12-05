import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";

// Lazy load below-the-fold components
const FeaturedProducts = lazy(() => import("@/components/FeaturedProducts"));
const FlavorCarousel = lazy(() => import("@/components/FlavorCarousel"));
const HowItWorks = lazy(() => import("@/components/HowItWorks"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const InstagramFeed = lazy(() => import("@/components/InstagramFeed"));
const CTA = lazy(() => import("@/components/CTA"));
const Newsletter = lazy(() => import("@/components/Newsletter"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* 1. Hero Section with Video Background */}
        <Hero />

        {/* 2. About Section - Meet Trenzy */}
        <About />

        {/* 3. Featured Products - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <FeaturedProducts />
        </Suspense>

        {/* 4. Flavor Carousel - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <FlavorCarousel />
        </Suspense>

        {/* 5. How It Works - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <HowItWorks />
        </Suspense>

        {/* 6. Testimonials - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <Testimonials />
        </Suspense>

        {/* 7. Instagram Feed - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <InstagramFeed />
        </Suspense>

        {/* 8. CTA Section - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <CTA />
        </Suspense>

        {/* 9. Newsletter - Lazy Loaded */}
        <Suspense fallback={<div className="h-96" />}>
          <Newsletter />
        </Suspense>
      </main>
      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
