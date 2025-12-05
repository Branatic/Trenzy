import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Newsletter = () => {
  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #FFB77A 0%, #FFA85C 30%, #FF9A47 60%, #FF8C33 100%)'
      }}
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: 'url(/flavors-background.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.13,
          transform: 'scale(1.3)',
          transformOrigin: 'center center'
        }}
      ></div>

      {/* Gradient Overlay for Smooth Transition - Top to Bottom */}
      <div
        className="absolute top-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          {/* Mail Icon */}
          <div
            className="inline-flex p-4 rounded-full mb-6 shadow-lg animate-float"
            style={{
              background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
            }}
          >
            <Mail className="w-8 h-8 text-white" />
          </div>

          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{
              fontFamily: "'Baloo 2', cursive",
              color: '#622503'
            }}
          >
            Join the <span style={{ color: '#D9441E' }}>Fizz Fam!</span>
          </h2>
          <p
            className="text-lg mb-8"
            style={{
              fontFamily: "'Baloo 2', cursive",
              fontWeight: 500,
              color: '#3d3d3d'
            }}
          >
            Get exclusive offers, new flavor alerts, and gut health tips straight to your inbox
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-6 rounded-full text-base transition-all duration-300 focus:scale-105 focus:ring-4 focus:ring-orange-300"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: '2px solid #FF8C33',
                fontFamily: "'Baloo 2', cursive",
                fontWeight: 500
              }}
            />
            <button
              className="group px-8 py-6 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl whitespace-nowrap animate-pulse-glow"
              style={{
                background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                color: '#ffffff',
                fontFamily: "'Baloo 2', cursive",
                fontSize: '1rem'
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
