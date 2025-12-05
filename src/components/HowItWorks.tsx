import { useEffect, useRef, useState } from "react";

const HowItWorks = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
    const steps = [
        {
            number: "01",
            title: "Choose Your Flavor",
            description: "Pick from our delicious range of prebiotic sodas",
        },
        {
            number: "02",
            title: "Enjoy the Fizz",
            description: "Experience the perfect blend of taste and bubbles",
        },
        {
            number: "03",
            title: "Feel the Benefits",
            description: "Support your gut health with every refreshing sip",
        },
    ];

    // Intersection Observer to detect when section is visible
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        // Start playing videos when visible
                        Object.values(videoRefs.current).forEach((video) => {
                            if (video) {
                                video.play();
                            }
                        });
                    } else {
                        // Pause videos when not visible
                        Object.values(videoRefs.current).forEach((video) => {
                            if (video) {
                                video.pause();
                            }
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section
            ref={sectionRef}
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
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2
                            className="text-4xl md:text-6xl font-black mb-4"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#622503'
                            }}
                        >
                            How It <span style={{ color: '#D9441E' }}>Works</span>
                        </h2>
                        <p
                            className="text-lg max-w-2xl mx-auto"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#3d3d3d'
                            }}
                        >
                            Three simple steps to a healthier, happier you
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="relative animate-slide-up"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                {/* Step Card */}
                                <div
                                    className="rounded-3xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2 h-full"
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.85)',
                                        backdropFilter: 'blur(10px)'
                                    }}
                                >
                                    {/* Video Animation - Portrait aspect ratio */}
                                    <div className="mb-6 rounded-2xl overflow-hidden shadow-lg">
                                        <div className="aspect-[3/4]">
                                            <video
                                                ref={(el) => (videoRefs.current[index] = el)}
                                                loop
                                                muted
                                                playsInline
                                                preload="none"
                                                className="w-full h-full object-cover"
                                            >
                                                <source src={`/Step ${step.number}.webm`} type="video/webm" />
                                            </video>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3
                                        className="text-2xl md:text-3xl font-black mb-3 text-center"
                                        style={{
                                            fontFamily: "'Baloo 2', cursive",
                                            color: '#622503'
                                        }}
                                    >
                                        {step.title}
                                    </h3>
                                    <p
                                        className="text-center leading-relaxed"
                                        style={{
                                            fontFamily: "'Baloo 2', cursive",
                                            fontWeight: 500,
                                            color: '#2d2d2d'
                                        }}
                                    >
                                        {step.description}
                                    </p>
                                </div>

                                {/* Arrow for mobile */}
                                {index < steps.length - 1 && (
                                    <div className="md:hidden flex justify-center my-6">
                                        <div
                                            className="text-4xl font-bold"
                                            style={{ color: '#D9441E' }}
                                        >
                                            ↓
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
