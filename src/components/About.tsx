import { Apple, Leaf, CandyOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #FFB77A 0%, #FFA85C 30%, #FF9A47 60%, #FF8C33 100%)'
      }}
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: 'url(/about-background.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.13,
          transform: 'scale(1.3)',
          transformOrigin: 'center center'
        }}
      ></div>

      {/* Gradient Overlay for Smooth Transition - Top */}
      <div
        className="absolute top-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      {/* Gradient Overlay at Bottom for Smooth Transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-10 items-center">
            {/* Image Section */}
            <div
              className="order-2 md:order-1 flex justify-center relative transition-all duration-1000"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.9)'
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[90%] h-[90%] bg-white/10 rounded-full blur-3xl"></div>
              </div>
              <img
                src="/trenzy-can.webp"
                alt="Trenzy Prebiotic Soda Can"
                className="w-full md:w-[94.5%] h-auto relative z-10 rounded-3xl"
              />
            </div>

            {/* Text Section */}
            <div className="order-1 md:order-2 ml-0 md:ml-16 px-4 md:px-0">
              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 transition-all duration-1000"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 700,
                  color: '#2d2d2d',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: isVisible ? '100ms' : '0ms'
                }}
              >
                Meet <span style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, color: '#E75008' }}>Trenzy!</span>
              </h2>

              <p
                className="text-base sm:text-lg md:text-xl mb-6 transition-all duration-1000"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 500,
                  color: '#3d3d3d',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: isVisible ? '200ms' : '0ms'
                }}
              >
                The prebiotic soda that brings together bold flavours, functional fibre and vibes all in one guilt free can!
              </p>

              <div className="space-y-4 mb-6 max-w-full md:max-w-[60%]">
                {[
                  { icon: Apple, title: '<15 calories in a can!', desc: 'Enjoy guilt-free refreshment', delay: '300ms' },
                  { icon: Leaf, title: '5g of Fibre', desc: 'Support your gut health', delay: '400ms' },
                  { icon: CandyOff, title: 'No Added SUGAR!', desc: 'Pure, natural sweetness', delay: '500ms' }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl transition-all duration-1000"
                    style={{
                      backgroundColor: '#FFD6AA',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                      transitionDelay: isVisible ? feature.delay : '0ms'
                    }}
                  >
                    <div className="bg-white/30 p-3 rounded-xl">
                      <feature.icon className="w-6 h-6" style={{ color: '#622503' }} />
                    </div>
                    <div>
                      <h3
                        className="text-base md:text-lg mb-1"
                        style={{
                          fontFamily: "'Baloo 2', cursive",
                          fontWeight: 600,
                          color: '#2d2d2d'
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-sm"
                        style={{
                          fontFamily: "'Baloo 2', cursive",
                          fontWeight: 500,
                          color: '#3d3d3d'
                        }}
                      >
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="transition-all duration-1000"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: isVisible ? '600ms' : '0ms'
                }}
              >
                <Link to="/shop">
                  <Button
                    size="lg"
                    className="font-bold text-lg px-12 py-7 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: '#DD4000',
                      color: '#ffffff'
                    }}
                  >
                    Explore Our Flavors
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
