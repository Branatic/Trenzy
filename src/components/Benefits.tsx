import { Sparkles, Heart, Zap, Leaf, Shield, Smile } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Low Calorie",
      description: "Less than 15 calories per can for guilt-free enjoyment",
      color: "#FFD700"
    },
    {
      icon: Heart,
      title: "5g of Fibre",
      description: "Prebiotic fiber to support your gut health",
      color: "#FF6B9D"
    },
    {
      icon: Zap,
      title: "No Added Sugar",
      description: "Naturally sweetened, zero artificial sweeteners",
      color: "#7FE19B"
    },
    {
      icon: Leaf,
      title: "Plant-Based",
      description: "100% vegan and made from natural ingredients",
      color: "#7FE19B"
    },
    {
      icon: Shield,
      title: "No Preservatives",
      description: "Clean formula with nothing artificial",
      color: "#58A0D9"
    },
    {
      icon: Smile,
      title: "Bold Flavors",
      description: "Delicious taste that doesn't compromise on health",
      color: "#FE8763"
    }
  ];

  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #FFB77A 0%, #FFA85C 30%, #FF9A47 60%, #FF8C33 100%)'
      }}
    >
      {/* Gradient Transitions */}
      <div
        className="absolute top-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
        }}
      />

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
              Why Choose <span style={{ color: '#D9441E' }}>Trenzy?</span>
            </h2>
            <p
              className="text-lg md:text-xl max-w-2xl mx-auto"
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontWeight: 500,
                color: '#2d2d2d'
              }}
            >
              We're not just another soda. We're a delicious revolution in gut health and refreshment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-slide-up"
                style={{
                  animationDelay: `${index * 100}ms`,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)'
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                  style={{
                    background: `linear-gradient(135deg, ${benefit.color}40 0%, ${benefit.color}20 100%)`,
                    border: `2px solid ${benefit.color}60`
                  }}
                >
                  <benefit.icon className="w-8 h-8" style={{ color: benefit.color }} />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    color: '#622503'
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: "'Baloo 2', cursive",
                    fontWeight: 500,
                    color: '#3d3d3d'
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
