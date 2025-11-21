import { Sparkles, Heart, Zap, Leaf, Shield, Smile } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Low Calorie",
      description: "Less than 15 calories per can for guilt-free enjoyment"
    },
    {
      icon: Heart,
      title: "5g of Fibre",
      description: "Prebiotic fiber to support your gut health"
    },
    {
      icon: Zap,
      title: "No Added Sugar",
      description: "Naturally sweetened, zero artificial sweeteners"
    },
    {
      icon: Leaf,
      title: "Plant-Based",
      description: "100% vegan and made from natural ingredients"
    },
    {
      icon: Shield,
      title: "No Preservatives",
      description: "Clean formula with nothing artificial"
    },
    {
      icon: Smile,
      title: "Bold Flavors",
      description: "Delicious taste that doesn't compromise on health"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
              Why Choose <span className="text-primary">Quenzy?</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're not just another soda. We're a delicious revolution in gut health and refreshment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-4">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
