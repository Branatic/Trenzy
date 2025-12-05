import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutSection from "@/components/About";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <AboutSection />

        {/* Our Story Section */}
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
              backgroundImage: 'url(/about-background.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.13,
              transform: 'scale(1.3)',
              transformOrigin: 'center center'
            }}
          ></div>

          {/* Gradient Blending at Top */}
          <div
            className="absolute top-0 left-0 right-0 h-16 z-[5]"
            style={{
              background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
            }}
          />

          {/* Gradient Overlay at Bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
            style={{
              background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
            }}
          ></div>

          {/* Subtle Glow Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, transparent 50%, transparent 100%)'
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2
                className="text-5xl md:text-7xl font-black mb-8 animate-fade-in"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Our <span style={{ color: '#D9441E' }}>Story</span>
              </h2>
              <div className="space-y-6 animate-slide-up">
                <p
                  className="text-lg md:text-xl"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 500,
                    color: '#3d3d3d'
                  }}
                >
                  Trenzy was born from a simple idea: what if we could create a soda that's not just delicious,
                  but actually good for you? We believe that refreshment shouldn't come with guilt, and that's
                  why we crafted the ultimate prebiotic soda.
                </p>
                <p
                  className="text-lg md:text-xl"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 500,
                    color: '#3d3d3d'
                  }}
                >
                  Every can of Trenzy is packed with 5g of prebiotic fiber to support your gut health,
                  contains less than 15 calories, and has absolutely no added sugar. We've replaced artificial
                  ingredients with natural flavors that bring bold, exciting taste to every sip.
                </p>
                <p
                  className="text-lg md:text-xl"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 500,
                    color: '#3d3d3d'
                  }}
                >
                  Our mission is simple: to make healthy choices fun, delicious, and accessible to everyone.
                  Whether you're looking for a post-workout refreshment or a guilt-free treat, Trenzy is here
                  to bring the fizz, fun, and fiber to your day!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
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
              backgroundImage: 'url(/about-background.webp)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.13,
              transform: 'scale(1.3)',
              transformOrigin: 'center center'
            }}
          ></div>

          {/* Gradient Blending at Top */}
          <div
            className="absolute top-0 left-0 right-0 h-16 z-[5]"
            style={{
              background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
            }}
          />

          {/* Gradient Overlay at Bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
            style={{
              background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
            }}
          ></div>

          {/* Subtle Glow Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, transparent 50%, transparent 100%)'
            }}
          />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2
                className="text-5xl md:text-7xl font-black mb-12 text-center animate-fade-in"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Our <span style={{ color: '#D9441E' }}>Values</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div
                  className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 140, 51, 0.3)'
                  }}
                >
                  <div className="text-6xl mb-4">🌱</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      color: '#622503'
                    }}
                  >
                    Natural
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      color: '#3d3d3d'
                    }}
                  >
                    Only real ingredients, no artificial additives
                  </p>
                </div>
                <div
                  className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
                  style={{
                    animationDelay: '100ms',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 140, 51, 0.3)'
                  }}
                >
                  <div className="text-6xl mb-4">💪</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      color: '#622503'
                    }}
                  >
                    Functional
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      color: '#3d3d3d'
                    }}
                  >
                    Every sip supports your wellness goals
                  </p>
                </div>
                <div
                  className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
                  style={{
                    animationDelay: '200ms',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: '2px solid rgba(255, 140, 51, 0.3)'
                  }}
                >
                  <div className="text-6xl mb-4">🎉</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      color: '#622503'
                    }}
                  >
                    Fun
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      color: '#3d3d3d'
                    }}
                  >
                    Healthy doesn't have to be boring
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
