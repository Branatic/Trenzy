import heroImage from "@/assets/hero-cans.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card rounded-3xl overflow-hidden shadow-lg">
            <div className="p-8 md:p-12 text-center">
              <div className="mb-6 animate-fade-in">
                <span className="text-primary text-sm md:text-base font-bold tracking-wider uppercase">
                  Fizz.Fun.Fibre
                </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-6 animate-slide-up">
                THE ULTIMATE
                <br />
                <span className="text-primary">PREBIOTIC SODA</span>
              </h1>
              
              <div className="relative h-[300px] md:h-[500px] mb-8 animate-float">
                <img
                  src={heroImage}
                  alt="Quenzy Prebiotic Soda Collection"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
