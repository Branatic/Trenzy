import lifestyleImage from "@/assets/lifestyle-hand.jpg";
import { Sparkles, Heart, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 animate-fade-in">
              <img
                src={lifestyleImage}
                alt="Person holding Quenzy soda"
                className="w-full h-auto rounded-3xl shadow-xl"
              />
            </div>
            
            <div className="order-1 md:order-2 animate-slide-up">
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6">
                Meet <span className="text-primary">Quenzy!</span>
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                The prebiotic soda that brings together bold flavours, functional fibre and vibes all in one guilt free can!
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{'<'}15 calories in a can!</h3>
                    <p className="text-muted-foreground">Enjoy guilt-free refreshment</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">5g of Fibre</h3>
                    <p className="text-muted-foreground">Support your gut health</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">No Added SUGAR!</h3>
                    <p className="text-muted-foreground">Pure, natural sweetness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
