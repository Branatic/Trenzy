import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const FeaturedProducts = () => {
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleMouseEnter = (productId: number) => {
    const video = videoRefs.current[productId];
    if (video) {
      video.play();
    }
  };

  const handleMouseLeave = (productId: number) => {
    const video = videoRefs.current[productId];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handleAddToCart = (product: { id: number; name: string; price: string }) => {
    addToCart(product);
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
      duration: 2000,
    });
  };

  const products = [
    {
      id: 1,
      name: "Strawberry Splash",
      description: "Sweet and refreshing strawberry flavor",
      price: "Rs. 99",
      video: "Strawberry Splash.webm"
    },
    {
      id: 2,
      name: "Blueberry Burst",
      description: "Rich blueberry with a hint of citrus",
      price: "Rs. 99",
      video: "Blueberry Burst.webm"
    },
    {
      id: 3,
      name: "Mint Cucumber",
      description: "Cool and crisp cucumber mint blend",
      price: "Rs. 99",
      video: "Mint Cucumber.webm"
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
          backgroundImage: 'url(/bestsellers-background.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.13,
          transform: 'scale(1.3)',
          transformOrigin: 'center center'
        }}
      ></div>

      {/* Gradient Blending at Top */}
      <div
        className="absolute top-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
        }}
      />

      {/* Gradient Overlay at Bottom for Smooth Transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      {/* Subtle Glow Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, transparent 50%, transparent 100%)'
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2
              className="text-5xl md:text-7xl font-black mb-4"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#622503'
              }}
            >
              Our Bestsellers
            </h2>
            <p
              className="text-lg mb-4"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#3d3d3d'
              }}
            >
              Discover the flavors everyone's raving about
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {products.map((product, index) => (
              <Card
                key={product.id}
                className="animate-fade-in-up overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
                style={{
                  animationDelay: `${index * 150}ms`,
                  backgroundColor: '#7afff6'
                }}
                onMouseEnter={() => handleMouseEnter(product.id)}
                onMouseLeave={() => handleMouseLeave(product.id)}
              >
                <CardContent className="p-6">
                  <div className="aspect-[17/20] rounded-xl mb-4 overflow-hidden bg-gray-100">
                    <video
                      ref={(el) => (videoRefs.current[product.id] = el)}
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                      preload="metadata"
                    >
                      <source src={`/${product.video}`} type="video/mp4" />
                    </video>
                  </div>

                  <h3
                    className="text-2xl font-bold mb-2"
                    style={{ fontFamily: "'Baloo 2', cursive" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-muted-foreground mb-4"
                    style={{ fontFamily: "'Baloo 2', cursive" }}
                  >
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-2xl font-bold text-primary"
                      style={{ fontFamily: "'Baloo 2', cursive" }}
                    >
                      {product.price}
                    </span>
                    <Button
                      variant="outline"
                      className="text-base"
                      onClick={() => handleAddToCart(product)}
                      style={{
                        backgroundColor: '#e8e0dc',
                        color: '#622503',
                        borderColor: '#622503'
                      }}
                    >
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <Button
                size="lg"
                className="font-bold text-lg px-12 py-7 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: '#DD4000',
                  color: '#ffffff'
                }}
              >
                View All Products
                <ArrowRight className="ml-2 w-5 h-5 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
