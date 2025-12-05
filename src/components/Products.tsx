import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const Products = () => {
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
              Meet the Fizz
            </h2>
            <p
              className="text-lg mb-4"
              style={{
                fontFamily: "'Baloo 2', cursive",
                color: '#3d3d3d'
              }}
            >
              Choose your favorite flavor adventure
            </p>
          </div>

          <div className="mb-12 animate-slide-up">
            <Card
              className="overflow-hidden transition-all duration-300 hover:shadow-2xl"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(255, 140, 51, 0.3)'
              }}
            >
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <img
                      src="/variety-pack.webp"
                      alt="Trenzy Variety Pack"
                      className="w-full h-auto rounded-2xl shadow-lg"
                    />
                  </div>
                  <div>
                    <div
                      className="inline-block mb-4 px-4 py-2 rounded-full font-bold text-white shadow-lg"
                      style={{
                        background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                        fontFamily: "'Baloo 2', cursive"
                      }}
                    >
                      Sale
                    </div>
                    <h3
                      className="text-3xl md:text-4xl font-bold mb-4"
                      style={{
                        fontFamily: "'Baloo 2', cursive",
                        color: '#622503'
                      }}
                    >
                      Variety Pack
                    </h3>
                    <p
                      className="text-lg mb-6"
                      style={{
                        fontFamily: "'Baloo 2', cursive",
                        color: '#3d3d3d'
                      }}
                    >
                      Try all three flavors! Perfect for discovering your favorite or sharing with friends.
                    </p>
                    <div className="flex items-center gap-4 mb-6">
                      <span
                        className="text-4xl font-bold"
                        style={{
                          fontFamily: "'Baloo 2', cursive",
                          color: '#D9441E'
                        }}
                      >
                        Rs. 446
                      </span>
                      <span
                        className="text-2xl line-through"
                        style={{
                          fontFamily: "'Baloo 2', cursive",
                          color: '#999'
                        }}
                      >
                        Rs. 594
                      </span>
                    </div>
                    <Button
                      size="lg"
                      className="w-full md:w-auto font-bold text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: '#DD4000',
                        color: '#ffffff',
                        fontFamily: "'Baloo 2', cursive"
                      }}
                      onClick={() => handleAddToCart({ id: 999, name: "Variety Pack", price: "Rs. 446" })}
                    >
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
                style={{
                  animationDelay: `${index * 100}ms`,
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
                      <source src={`/${product.video}`} type="video/webm" />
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
        </div>
      </div>
    </section>
  );
};

export default Products;
