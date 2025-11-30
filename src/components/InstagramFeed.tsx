import { Instagram, Heart } from "lucide-react";

const InstagramFeed = () => {
    const posts = [
        {
            id: 1,
            placeholder: "Customer photo with Trenzy can at beach",
            likes: "2.3k",
        },
        {
            id: 2,
            placeholder: "Gym workout with Trenzy can",
            likes: "1.8k",
        },
        {
            id: 3,
            placeholder: "Trenzy can with healthy meal",
            likes: "3.1k",
        },
        {
            id: 4,
            placeholder: "Friends enjoying Trenzy at picnic",
            likes: "2.7k",
        },
        {
            id: 5,
            placeholder: "Trenzy can with yoga mat",
            likes: "1.9k",
        },
        {
            id: 6,
            placeholder: "Trenzy variety pack display",
            likes: "4.2k",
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

            {/* Gradient Overlay at Bottom for Smooth Transition */}
            <div
                className="absolute bottom-0 left-0 right-0 h-16 z-[5]"
                style={{
                    background: 'linear-gradient(to top, #FF943E 0%, transparent 100%)'
                }}
            ></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12 animate-fade-in">
                        {/* Instagram Handle Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6 shadow-lg"
                            style={{
                                background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                                color: '#ffffff'
                            }}
                        >
                            <Instagram className="w-5 h-5" />
                            <span
                                className="font-bold text-lg"
                                style={{ fontFamily: "'Baloo 2', cursive" }}
                            >
                                @TrenzyOfficial
                            </span>
                        </div>

                        {/* Heading */}
                        <h2
                            className="text-4xl md:text-6xl font-black mb-4"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#622503'
                            }}
                        >
                            Join the <span style={{ color: '#D9441E' }}>#TrenzyLife</span>
                        </h2>

                        {/* Subheading */}
                        <p
                            className="text-lg"
                            style={{
                                fontFamily: "'Baloo 2', cursive",
                                color: '#3d3d3d'
                            }}
                        >
                            See how our community is living their best, healthiest lives
                        </p>
                    </div>

                    {/* Instagram Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-10">
                        {posts.map((post, index) => (
                            <div
                                key={post.id}
                                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Actual Instagram Image - WEBP format */}
                                <img
                                    src={`/instagram-${post.id}.webp`}
                                    alt={post.placeholder}
                                    className="w-full h-full object-cover"
                                />

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="text-white flex items-center gap-2">
                                        <Heart className="w-6 h-6 fill-white" />
                                        <span
                                            className="font-bold text-xl"
                                            style={{ fontFamily: "'Baloo 2', cursive" }}
                                        >
                                            {post.likes}
                                        </span>
                                    </div>
                                </div>

                                {/* Instagram icon overlay */}
                                <div
                                    className="absolute top-3 right-3 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.3)',
                                        backdropFilter: 'blur(10px)'
                                    }}
                                >
                                    <Instagram className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="text-center">
                        <button
                            className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
                            style={{
                                background: 'linear-gradient(135deg, #FF8C33 0%, #FF943E 100%)',
                                color: '#ffffff',
                                fontFamily: "'Baloo 2', cursive",
                                fontSize: '1.125rem'
                            }}
                        >
                            <Instagram className="w-6 h-6" />
                            Follow Us on Instagram
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
