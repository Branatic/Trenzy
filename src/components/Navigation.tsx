import { ShoppingCart, Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import CartDropdown from "@/components/CartDropdown";

const Navigation = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div
        className="container mx-auto px-6 py-3 rounded-3xl shadow-2xl transition-all duration-300"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(255, 140, 51, 0.2)'
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/">
              <h1
                className="text-3xl font-black cursor-pointer hover:opacity-80 transition-opacity"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#D9441E'
                }}
              >
                Trenzy
              </h1>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-semibold transition-colors hover:scale-105 transition-transform duration-200"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 600,
                  color: '#622503'
                }}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="text-sm font-semibold transition-colors hover:scale-105 transition-transform duration-200"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#622503'
                }}
              >
                Shop
              </Link>
              <Link
                to="/about"
                className="text-sm font-semibold transition-colors hover:scale-105 transition-transform duration-200"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#622503'
                }}
              >
                About Us
              </Link>
              <Link
                to="/blog"
                className="text-sm font-semibold transition-colors hover:scale-105 transition-transform duration-200"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: '#622503'
                }}
              >
                Blog
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="hidden md:flex w-10 h-10 items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: 'rgba(255, 140, 51, 0.1)',
                color: '#D9441E'
              }}
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: 'rgba(255, 140, 51, 0.1)',
                color: '#D9441E'
              }}
            >
              <User className="h-5 w-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
                style={{
                  backgroundColor: 'rgba(255, 140, 51, 0.1)',
                  color: '#D9441E'
                }}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                      fontFamily: "'Baloo 2', cursive"
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </button>
              <CartDropdown isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            </div>
            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: 'rgba(255, 140, 51, 0.1)',
                color: '#D9441E'
              }}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
