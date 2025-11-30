import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="py-16 md:py-20 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at center, #FFB77A 0%, #FFA85C 30%, #FF9A47 60%, #FF8C33 100%)'
      }}
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: 'url(/about-background.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.13,
          transform: 'scale(1.3)',
          transformOrigin: 'center center'
        }}
      ></div>

      {/* Gradient Overlay for Smooth Transition - Top to Bottom */}
      <div
        className="absolute top-0 left-0 right-0 h-16 z-[5]"
        style={{
          background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Brand Section */}
            <div>
              <h3
                className="text-3xl font-black mb-4"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Trenzy
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  fontWeight: 500,
                  color: '#2d2d2d'
                }}
              >
                The ultimate prebiotic soda bringing fizz, fun, and fibre together.
              </p>
            </div>

            {/* Shop Links */}
            <div>
              <h4
                className="font-black mb-4 text-lg"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Shop
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/shop"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    Variety Packs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    Subscriptions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4
                className="font-black mb-4 text-lg"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Company
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/about"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                    style={{
                      fontFamily: "'Baloo 2', cursive",
                      fontWeight: 500,
                      fontWeight: 600,
                      color: '#2d2d2d'
                    }}
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4
                className="font-black mb-4 text-lg"
                style={{
                  fontFamily: "'Baloo 2', cursive",
                  color: '#622503'
                }}
              >
                Follow Us
              </h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
                  }}
                >
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
                  }}
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
                  }}
                >
                  <Twitter className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div
            className="pt-8 text-center border-t-2"
            style={{
              borderColor: 'rgba(255, 140, 51, 0.3)'
            }}
          >
            <p
              className="text-sm"
              style={{
                fontFamily: "'Baloo 2', cursive",
                fontWeight: 600,
                color: '#622503'
              }}
            >
              © 2025 Trenzy. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
