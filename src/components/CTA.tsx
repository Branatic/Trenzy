import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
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

            {/* Gradient Overlay for Smooth Transition - Top to Bottom */}
            <div
                className="absolute top-0 left-0 right-0 h-16 z-[5]"
                style={{
                    background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
                }}
            ></div>

            {/* Gradient Overlay at Bottom for Smooth Transition */}
            <div
                className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
                style={{
                    background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
                }}
            ></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center animate-fade-in">
                    <h2
                        className="text-4xl md:text-6xl font-black mb-6"
                        style={{
                            fontFamily: "'Baloo 2', cursive",
                            color: '#622503'
                        }}
                    >
                        Ready to experience the <span style={{ color: '#D9441E' }}>fizz?</span>
                    </h2>
                    <p
                        className="text-lg md:text-xl mb-10"
                        style={{
                            fontFamily: "'Baloo 2', cursive",
                            fontWeight: 500,
                            color: '#3d3d3d'
                        }}
                    >
                        Discover our delicious prebiotic sodas with bold flavors, functional fiber, and guilt-free vibes
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/shop">
                            <button
                                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl group"
                                style={{
                                    background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                                    color: '#ffffff',
                                    fontFamily: "'Baloo 2', cursive",
                                    fontSize: '1.125rem'
                                }}
                            >
                                Shop Now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>
                        <Link to="/about">
                            <button
                                className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
                                style={{
                                    backgroundColor: 'transparent',
                                    border: '2px solid #ffffff',
                                    color: '#622503',
                                    fontFamily: "'Baloo 2', cursive",
                                    fontSize: '1.125rem'
                                }}
                            >
                                Learn More
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
