import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutSection from "@/components/About";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <AboutSection />
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 animate-fade-in">
                Our <span className="text-primary">Story</span>
              </h2>
              <div className="prose prose-lg mx-auto text-muted-foreground space-y-6 animate-slide-up">
                <p>
                  Quenzy was born from a simple idea: what if we could create a soda that's not just delicious, 
                  but actually good for you? We believe that refreshment shouldn't come with guilt, and that's 
                  why we crafted the ultimate prebiotic soda.
                </p>
                <p>
                  Every can of Quenzy is packed with 5g of prebiotic fiber to support your gut health, 
                  contains less than 15 calories, and has absolutely no added sugar. We've replaced artificial 
                  ingredients with natural flavors that bring bold, exciting taste to every sip.
                </p>
                <p>
                  Our mission is simple: to make healthy choices fun, delicious, and accessible to everyone. 
                  Whether you're looking for a post-workout refreshment or a guilt-free treat, Quenzy is here 
                  to bring the fizz, fun, and fiber to your day!
                </p>
              </div>
            </div>
          </div>
        </section>
        
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black text-foreground mb-12 text-center animate-fade-in">
                Our <span className="text-primary">Values</span>
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-shadow animate-slide-up">
                  <div className="text-4xl mb-4">🌱</div>
                  <h3 className="text-xl font-bold mb-3">Natural</h3>
                  <p className="text-muted-foreground">
                    Only real ingredients, no artificial additives
                  </p>
                </div>
                <div className="text-center p-6 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-shadow animate-slide-up" style={{ animationDelay: '100ms' }}>
                  <div className="text-4xl mb-4">💪</div>
                  <h3 className="text-xl font-bold mb-3">Functional</h3>
                  <p className="text-muted-foreground">
                    Every sip supports your wellness goals
                  </p>
                </div>
                <div className="text-center p-6 bg-card rounded-2xl shadow-sm hover:shadow-lg transition-shadow animate-slide-up" style={{ animationDelay: '200ms' }}>
                  <div className="text-4xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold mb-3">Fun</h3>
                  <p className="text-muted-foreground">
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
