import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Strawberry Splash",
      description: "Sweet and refreshing strawberry flavor",
      price: "Rs. 99",
      color: "bg-pink-100",
    },
    {
      id: 2,
      name: "Blueberry Burst",
      description: "Rich blueberry with a hint of citrus",
      price: "Rs. 99",
      color: "bg-blue-100",
    },
    {
      id: 3,
      name: "Mint Cucumber",
      description: "Cool and crisp cucumber mint blend",
      price: "Rs. 99",
      color: "bg-green-100",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
              Our <span className="text-primary">Bestsellers</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover the flavors everyone's raving about
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {products.map((product, index) => (
              <Card 
                key={product.id} 
                className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className={`h-40 rounded-xl mb-4 ${product.color} flex items-center justify-center`}>
                    <div className="text-4xl font-black text-foreground/20">
                      {product.name.charAt(0)}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    <Button variant="outline">Add</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <Button size="lg" variant="outline" className="group">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
