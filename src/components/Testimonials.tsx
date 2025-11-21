import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Fitness Enthusiast",
      content: "Finally, a soda I can enjoy guilt-free! The strawberry flavor is absolutely divine, and I love knowing I'm supporting my gut health.",
      rating: 5
    },
    {
      name: "Rahul Verma",
      role: "Health Coach",
      content: "I recommend Quenzy to all my clients. It's the perfect alternative to sugary drinks, and the prebiotic benefits are a game-changer!",
      rating: 5
    },
    {
      name: "Anjali Desai",
      role: "Food Blogger",
      content: "The flavor combinations are incredible! I've tried all three, and each one is better than the last. Mint Cucumber is my personal favorite.",
      rating: 5
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
              What People Are <span className="text-primary">Saying</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of happy customers loving their fizz
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="animate-slide-up hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
