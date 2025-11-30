import { useEffect, useState, useRef } from "react";

const StatsCounter = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [counts, setCounts] = useState({ customers: 0, cans: 0, rating: 0 });

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !isVisible) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        const targets = { customers: 10000, cans: 50000, rating: 4.9 };
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;

            setCounts({
                customers: Math.floor(targets.customers * progress),
                cans: Math.floor(targets.cans * progress),
                rating: parseFloat((targets.rating * progress).toFixed(1)),
            });

            if (currentStep >= steps) {
                clearInterval(timer);
                setCounts(targets);
            }
        }, interval);

        return () => clearInterval(timer);
    }, [isVisible]);

    const stats = [
        {
            value: `${(counts.customers / 1000).toFixed(0)}K+`,
            label: "Happy Customers",
            icon: "😊",
        },
        {
            value: `${(counts.cans / 1000).toFixed(0)}K+`,
            label: "Cans Sold",
            icon: "🥤",
        },
        {
            value: counts.rating.toFixed(1),
            label: "Average Rating",
            icon: "⭐",
        },
    ];

    return (
        <section
            ref={sectionRef}
            className="py-16 md:py-20 relative overflow-hidden"
            style={{
                background: 'radial-gradient(circle at center, #FFB77A 0%, #FFA85C 30%, #FF9A47 60%, #FF8C33 100%)'
            }}
        >
            {/* Gradient Overlay for Smooth Transition - Top */}
            <div
                className="absolute top-0 left-0 right-0 h-16 z-[5]"
                style={{
                    background: 'linear-gradient(to bottom, #FF943E 0%, transparent 100%)'
                }}
            ></div>

            {/* Gradient Overlay at Bottom */}
            <div
                className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
                style={{
                    background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
                }}
            ></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="text-center p-8 rounded-3xl shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                    backdropFilter: 'blur(10px)'
                                }}
                            >
                                <div className="text-6xl mb-4">{stat.icon}</div>
                                <div
                                    className="text-5xl md:text-6xl font-black mb-2"
                                    style={{
                                        fontFamily: "'Baloo 2', cursive",
                                        color: '#D9441E'
                                    }}
                                >
                                    {stat.value}
                                </div>
                                <div
                                    className="text-lg font-semibold"
                                    style={{
                                        fontFamily: "'Baloo 2', cursive",
                                        color: '#622503'
                                    }}
                                >
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
