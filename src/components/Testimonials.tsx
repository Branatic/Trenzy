import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fitness Enthusiast",
      content: "Trenzy has become my go-to post-workout drink! Love the taste and the gut health benefits.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Health Coach",
      content: "Finally, a soda I can recommend to my clients! The prebiotic fiber is a game-changer.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      role: "Busy Mom",
      content: "My kids love it, and I love that it's actually good for them. Win-win!",
      rating: 5,
    },
  ];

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

      {/* Gradient Overlay at Bottom for Smooth Transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2
              className="text-4xl md:text-6xl font-black mb-4"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#622503'
              }}
            >
              What People Are <span style={{ color: '#D9441E' }}>Saying</span>
            </h2>
            <p
              className="text-lg"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#3d3d3d'
              }}
            >
              Join thousands of happy Trenzy drinkers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="animate-fade-in-up rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(10px)',
                  borderTop: '3px solid #FF8C33',
                  animationDelay: `${index * 200}ms`
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-current"
                      style={{ color: '#FFB800' }}
                    />
                  ))}
                </div>

                {/* Content */}
                <p
                  className="mb-6 leading-relaxed"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 500,
                    color: '#2d2d2d'
                  }}
                >
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div>
                  <p
                    className="font-bold"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      color: '#622503'
                    }}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      color: '#3d3d3d'
                    }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
