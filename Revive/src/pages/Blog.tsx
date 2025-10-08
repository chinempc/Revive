import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const posts = [
    {
      title: "The Science Behind Sustainable Weight Loss",
      excerpt: "Discover the evidence-based approaches that lead to long-term weight management success.",
      category: "Weight Loss",
      author: "Dr. Sarah Johnson",
      date: "October 1, 2025",
      readTime: "5 min read",
    },
    {
      title: "IV Therapy: Benefits and What to Expect",
      excerpt: "Learn how intravenous nutrient therapy can boost your energy and support overall wellness.",
      category: "Wellness",
      author: "Dr. Michael Chen",
      date: "September 28, 2025",
      readTime: "4 min read",
    },
    {
      title: "Creating Healthy Eating Habits That Last",
      excerpt: "Practical strategies from our nutritionists to build sustainable eating patterns.",
      category: "Nutrition",
      author: "Emily Rodriguez, RD",
      date: "September 25, 2025",
      readTime: "6 min read",
    },
    {
      title: "Stress Management for Better Health",
      excerpt: "Effective techniques to reduce stress and improve your overall well-being.",
      category: "Lifestyle",
      author: "Dr. James Williams",
      date: "September 22, 2025",
      readTime: "5 min read",
    },
    {
      title: "Understanding Your Metabolism",
      excerpt: "How your body processes energy and what you can do to optimize metabolic health.",
      category: "Weight Loss",
      author: "Dr. Sarah Johnson",
      date: "September 18, 2025",
      readTime: "7 min read",
    },
    {
      title: "The Role of Sleep in Weight Management",
      excerpt: "Why quality sleep is essential for achieving and maintaining a healthy weight.",
      category: "Lifestyle",
      author: "Dr. Michael Chen",
      date: "September 15, 2025",
      readTime: "4 min read",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Our Blog
              </h1>
              <p className="text-xl sm:text-2xl max-w-3xl mx-auto opacity-90">
                Expert insights on health, wellness, and living your best life
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="text-sm text-muted-foreground">{post.readTime}</span>
                    </div>
                    <CardTitle className="text-2xl mb-3">{post.title}</CardTitle>
                    <CardDescription className="text-base">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full group">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
