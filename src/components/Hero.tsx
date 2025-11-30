import ScrollIndicator from "./ScrollIndicator";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative pt-24 md:pt-32 min-h-[600px] md:min-h-[700px] lg:min-h-[800px] overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-background.webm" type="video/webm" />
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Gradient Overlay for Smooth Transition - Linear */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      {/* Content Container - Left Aligned, Lower Position */}
      <div className="container mx-auto px-4 pl-4 md:pl-6 relative z-10 h-full">
        <div className="h-full flex flex-col">
          {/* Text Content - Left Aligned */}
          <div className="max-w-lg md:max-w-xl animate-fade-in" style={{ paddingTop: '88px', marginLeft: '2rem' }}>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Future of Refreshment <span
                style={{
                  color: '#E75008',
                  textShadow: '0 0 10px rgba(231, 80, 8, 0.4), 0 0 20px rgba(231, 80, 8, 0.2)'
                }}
              >Trenzy Sip!</span>
            </h1>
            <p
              className="text-lg md:text-2xl text-white/95 mb-8 leading-relaxed"
              style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 500 }}
            >
              Bold flavors meet functional fiber in every guilt-free can
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '300ms' }}>
              <Link to="/shop">
                <button
                  className="group px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-2xl flex items-center gap-2"
                  style={{
                    backgroundColor: '#E75008',
                    color: '#ffffff',
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 600
                  }}
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to="/about">
                <button
                  className="px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 border-2"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 600
                  }}
                >
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />
    </section>
  );
};

export default Hero;
