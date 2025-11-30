import { Check, X } from "lucide-react";

const ComparisonTable = () => {
    const comparisons = [
        { feature: "Calories per can", trenzy: "<15", regular: "140+" },
        { feature: "Added Sugar", trenzy: "0g", regular: "39g" },
        { feature: "Prebiotic Fiber", trenzy: "5g", regular: "0g" },
        { feature: "Natural Ingredients", trenzy: true, regular: false },
        { feature: "Gut Health Support", trenzy: true, regular: false },
        { feature: "Artificial Sweeteners", trenzy: false, regular: true },
    ];

    return (
        <section
            className="py-16 md:py-24 relative overflow-hidden"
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
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12 animate-fade-in">
                        <h2
                            className="text-4xl md:text-6xl font-black mb-4"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#622503'
                            }}
                        >
                            Trenzy vs <span style={{ color: '#D9441E' }}>Regular Soda</span>
                        </h2>
                        <p
                            className="text-lg"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#3d3d3d'
                            }}
                        >
                            See the difference for yourself
                        </p>
                    </div>

                    <div
                        className="rounded-3xl overflow-hidden shadow-2xl"
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        {/* Table Header */}
                        <div className="grid grid-cols-3 gap-4 p-6 border-b-2" style={{ borderColor: '#FFD6AA' }}>
                            <div></div>
                            <div
                                className="text-center font-black text-xl"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    color: '#D9441E'
                                }}
                            >
                                Trenzy
                            </div>
                            <div
                                className="text-center font-black text-xl"
                                style={{
                                    fontFamily: "'Baloo 2', cursive",
                                    color: '#666'
                                }}
                            >
                                Regular Soda
                            </div>
                        </div>

                        {/* Table Rows */}
                        {comparisons.map((item, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-3 gap-4 p-6 border-b"
                                style={{
                                    borderColor: '#f0f0f0',
                                    backgroundColor: index % 2 === 0 ? 'transparent' : 'rgba(255, 214, 170, 0.1)'
                                }}
                            >
                                <div
                                    className="font-semibold"
                                    style={{
                                        fontFamily: "'Baloo 2', cursive",
                                        fontWeight: 500,
                                        color: '#2d2d2d'
                                    }}
                                >
                                    {item.feature}
                                </div>
                                <div className="text-center">
                                    {typeof item.trenzy === 'boolean' ? (
                                        item.trenzy ? (
                                            <Check className="w-6 h-6 mx-auto" style={{ color: '#22c55e' }} />
                                        ) : (
                                            <X className="w-6 h-6 mx-auto" style={{ color: '#ef4444' }} />
                                        )
                                    ) : (
                                        <span
                                            className="font-bold"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                color: '#D9441E'
                                            }}
                                        >
                                            {item.trenzy}
                                        </span>
                                    )}
                                </div>
                                <div className="text-center">
                                    {typeof item.regular === 'boolean' ? (
                                        item.regular ? (
                                            <Check className="w-6 h-6 mx-auto" style={{ color: '#22c55e' }} />
                                        ) : (
                                            <X className="w-6 h-6 mx-auto" style={{ color: '#ef4444' }} />
                                        )
                                    ) : (
                                        <span
                                            className="font-bold"
                                            style={{
                                                fontFamily: "'Baloo 2', cursive",
                                                color: '#666'
                                            }}
                                        >
                                            {item.regular}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <p
                            className="text-sm"
                            style={{
                                fontFamily: "'Montserrat', sans-serif",
                                color: '#3d3d3d'
                            }}
                        >
                            * Based on average 12oz can comparison
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComparisonTable;
