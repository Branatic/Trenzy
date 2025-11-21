import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 animate-fade-in">
            <Mail className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 animate-slide-up">
            Join the Fizz Fam!
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 animate-slide-up">
            Get exclusive offers, new flavor alerts, and gut health tips straight to your inbox
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-slide-up">
            <Input 
              type="email" 
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:bg-white/20"
            />
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 font-bold whitespace-nowrap"
            >
              Subscribe
            </Button>
          </div>

          <p className="text-sm text-white/70 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
