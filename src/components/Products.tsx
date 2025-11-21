import productImage from "@/assets/product-variety.jpg";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Products = () => {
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
    <section id="shop" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4">
              Meet the <span className="text-primary">Fizz</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose your favorite flavor adventure
            </p>
          </div>
          
          <div className="mb-12 animate-slide-up">
            <Card className="overflow-hidden bg-secondary">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <img
                      src={productImage}
                      alt="Quenzy Variety Pack"
                      className="w-full h-auto rounded-2xl"
                    />
                  </div>
                  <div>
                    <Badge className="mb-4 bg-primary text-primary-foreground">Sale</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">Variety Pack</h3>
                    <p className="text-muted-foreground mb-4">
                      Try all three flavors! Perfect for discovering your favorite or sharing with friends.
                    </p>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-3xl font-bold text-primary">Rs. 446</span>
                      <span className="text-xl text-muted-foreground line-through">Rs. 594</span>
                    </div>
                    <Button size="lg" className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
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
        </div>
      </div>
    </section>
  );
};

export default Products;
