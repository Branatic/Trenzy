import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FlavorCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

    const flavors = [
        {
            name: "Strawberry Splash",
            calories: "12",
            fiber: "5g",
            description: "Sweet and refreshing strawberry flavor",
            video: "Strawberry Splash.webm",
            brandColor: "#D01503"
        },
        {
            name: "Blueberry Burst",
            calories: "14",
            fiber: "5g",
            description: "Rich blueberry with a hint of citrus",
            video: "Blueberry Burst.webm",
            brandColor: "#01348E"
        },
        {
            name: "Mint Cucumber",
            calories: "10",
            fiber: "5g",
            description: "Cool and crisp cucumber mint blend",
            video: "Mint Cucumber.webm",
            brandColor: "#00813B"
        },
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % flavors.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + flavors.length) % flavors.length);
    };

    useEffect(() => {
        Object.values(videoRefs.current).forEach((video, index) => {
            if (video) {
                if (index === currentIndex) {
                    video.play();
                } else {
                    video.pause();
                    video.currentTime = 0;
                }
            }
        });
    }, [currentIndex]);

    const currentFlavor = flavors[currentIndex];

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
                    backgroundImage: 'url(/flavors-background.webp)',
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
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12 animate-fade-in">
                        <h2
                            className="text-4xl md:text-6xl font-black mb-4"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#622503'
                            }}
                        >
                            Explore Our <span style={{ color: '#E75008' }}>Flavors</span>
                        </h2>
                        <p
                            className="text-lg max-w-2xl mx-auto"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#3d3d3d'
                            }}
                        >
                            Each flavor is crafted with bold taste and functional benefits
                        </p>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex justify-center gap-4 mb-8">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
                            style={{
                                background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
                            }}
                        >
                            <ChevronLeft className="w-6 h-6 text-white" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
                            style={{
                                background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)'
                            }}
                        >
                            <ChevronRight className="w-6 h-6 text-white" />
                        </button>
                    </div>

                    {/* Main Content - Similar to Meet Trenzy Layout */}
                    <div className="grid md:grid-cols-2 gap-6 lg:gap-10 items-center">
                        {/* Video Section - First on Mobile */}
                        <div className="order-1 md:order-1 flex justify-center relative">
                            <div className="w-full max-w-[90%] aspect-[8/9] rounded-3xl overflow-hidden shadow-2xl bg-gray-900 relative">
                                {flavors.map((flavor, index) => (
                                    <video
                                        key={index}
                                        ref={(el) => (videoRefs.current[index] = el)}
                                        loop
                                        muted
                                        playsInline
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === currentIndex ? 'opacity-100' : 'opacity-0'
                                            }`}
                                    >
                                        <source src={`/${flavor.video}`} type="video/webm" />
                                    </video>
                                ))}
                            </div>
                        </div>

                        {/* Text Section - Second on Mobile */}
                        <div className="order-2 md:order-2 ml-0 md:ml-16 px-4 md:px-0">
                            <h3
                                className="text-3xl md:text-5xl mb-4"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    fontWeight: 300,
                                    color: '#2d2d2d'
                                }}
                            >
                                <span style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 700, color: currentFlavor.brandColor }}>{currentFlavor.name}</span>
                            </h3>

                            <p
                                className="text-lg md:text-xl mb-6"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    fontWeight: 500,
                                    color: '#3d3d3d'
                                }}
                            >
                                {currentFlavor.description}
                            </p>

                            {/* Specifications Cards */}
                            <div className="space-y-4 mb-6 max-w-full md:max-w-[60%]">
                                <div
                                    className="flex items-start gap-4 p-4 rounded-xl"
                                    style={{ backgroundColor: '#FFD6AA' }}
                                >
                                    <div className="bg-white/30 p-3 rounded-xl">
                                        <span className="text-2xl">🔥</span>
                                    </div>
                                    <div>
                                        <h4
                                            className="text-base md:text-lg mb-1"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 600,
                                                color: '#2d2d2d'
                                            }}
                                        >
                                            &lt;{currentFlavor.calories} calories in a can!
                                        </h4>
                                        <p
                                            className="text-sm"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 500,
                                                color: '#3d3d3d'
                                            }}
                                        >
                                            Enjoy guilt-free refreshment
                                        </p>
                                    </div>
                                </div>

                                <div
                                    className="flex items-start gap-4 p-4 rounded-xl"
                                    style={{ backgroundColor: '#FFD6AA' }}
                                >
                                    <div className="bg-white/30 p-3 rounded-xl">
                                        <span className="text-2xl">🌾</span>
                                    </div>
                                    <div>
                                        <h4
                                            className="text-base md:text-lg mb-1"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 600,
                                                color: '#2d2d2d'
                                            }}
                                        >
                                            {currentFlavor.fiber} of Fibre
                                        </h4>
                                        <p
                                            className="text-sm"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 500,
                                                color: '#3d3d3d'
                                            }}
                                        >
                                            Support your gut health
                                        </p>
                                    </div>
                                </div>

                                <div
                                    className="flex items-start gap-4 p-4 rounded-xl"
                                    style={{ backgroundColor: '#FFD6AA' }}
                                >
                                    <div className="bg-white/30 p-3 rounded-xl">
                                        <span className="text-2xl">🚫</span>
                                    </div>
                                    <div>
                                        <h4
                                            className="text-base md:text-lg mb-1"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 600,
                                                color: '#2d2d2d'
                                            }}
                                        >
                                            No Added SUGAR!
                                        </h4>
                                        <p
                                            className="text-sm"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                fontWeight: 500,
                                                color: '#3d3d3d'
                                            }}
                                        >
                                            Pure, natural sweetness
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                className="px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-xl"
                                style={{
                                    backgroundColor: currentFlavor.brandColor,
                                    color: '#ffffff',
                                    fontFamily: "'Baloo 2', cursive",
                                    fontWeight: 600
                                }}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex justify-center gap-2 mt-8">
                        {flavors.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-2 rounded-full transition-all ${index === currentIndex ? "w-8" : "w-2"
                                    }`}
                                style={{
                                    backgroundColor: index === currentIndex ? '#E75008' : 'rgba(98, 37, 3, 0.3)'
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FlavorCarousel;
