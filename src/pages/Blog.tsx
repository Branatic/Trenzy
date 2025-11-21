import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Benefits of Prebiotic Fiber for Gut Health",
      excerpt: "Discover how prebiotic fiber can transform your digestive health and overall wellness.",
      category: "Health",
      date: "Jan 15, 2025",
      readTime: "5 min read",
      image: "bg-gradient-to-br from-pink-100 to-pink-200",
    },
    {
      id: 2,
      title: "5 Reasons to Switch to Low-Calorie Sodas",
      excerpt: "Learn why making the switch to healthier alternatives doesn't mean sacrificing taste.",
      category: "Lifestyle",
      date: "Jan 12, 2025",
      readTime: "4 min read",
      image: "bg-gradient-to-br from-blue-100 to-blue-200",
    },
    {
      id: 3,
      title: "Meet the Flavors: Behind Our Recipe Development",
      excerpt: "Go behind the scenes to see how we create bold, delicious flavors without added sugar.",
      category: "Company",
      date: "Jan 10, 2025",
      readTime: "6 min read",
      image: "bg-gradient-to-br from-green-100 to-green-200",
    },
    {
      id: 4,
      title: "Hydration Hacks for a Healthier You",
      excerpt: "Simple tips to stay hydrated and energized throughout your busy day.",
      category: "Wellness",
      date: "Jan 8, 2025",
      readTime: "3 min read",
      image: "bg-gradient-to-br from-orange-100 to-orange-200",
    },
    {
      id: 5,
      title: "The Science Behind Natural Sweeteners",
      excerpt: "Understanding the alternatives to sugar and how they keep Quenzy delicious and healthy.",
      category: "Health",
      date: "Jan 5, 2025",
      readTime: "7 min read",
      image: "bg-gradient-to-br from-purple-100 to-purple-200",
    },
    {
      id: 6,
      title: "Sustainable Packaging: Our Commitment",
      excerpt: "How we're working towards a greener future with eco-friendly packaging solutions.",
      category: "Sustainability",
      date: "Jan 3, 2025",
      readTime: "4 min read",
      image: "bg-gradient-to-br from-teal-100 to-teal-200",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12 animate-fade-in">
                <h1 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                  The Quenzy <span className="text-primary">Blog</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Stories, tips, and insights about healthy living, gut health, and the fizzy fun side of life
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
                  <Card 
                    key={post.id}
                    className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`h-48 ${post.image} flex items-center justify-center`}>
                      <div className="text-6xl font-black text-foreground/10">
                        {post.title.charAt(0)}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <Badge className="mb-3 bg-primary/10 text-primary hover:bg-primary/20">
                        {post.category}
                      </Badge>
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Stay Updated
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Subscribe to our newsletter for the latest articles, tips, and exclusive offers
              </p>
              <div className="flex gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
