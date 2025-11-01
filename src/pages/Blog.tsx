import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, Clock, User } from "lucide-react";
import weightLossImage from "@/assets/blog-weight-loss.png";
import healthPhysicalImage from "@/assets/blog-health-physical.jpg";
import ivTherapyImage from "@/assets/blog-iv-therapy.png";
import nutritionImage from "@/assets/blog-nutrition.jpg";
import stdTestingImage from "@/assets/blog-std-testing.jpg";
import medicationImage from "@/assets/blog-medication.jpg";

const blogPosts = [
  {
    id: 1,
    title: "Understanding Medical Weight Loss: A Comprehensive Guide",
    excerpt: "Discover how medical weight loss programs differ from traditional diets and why they might be the right choice for your health journey.",
    author: "Dr. Sarah Mitchell",
    date: "October 15, 2025",
    readTime: "8 min read",
    category: "Weight Loss",
    image: weightLossImage,
  },
  {
    id: 2,
    title: "The Importance of Regular Health Physicals",
    excerpt: "Learn why annual health examinations are crucial for preventive care and early detection of potential health issues.",
    author: "Dr. James Rodriguez",
    date: "October 10, 2025",
    readTime: "6 min read",
    category: "Preventive Care",
    image: healthPhysicalImage,
  },
  {
    id: 3,
    title: "IV Hydration Therapy: Benefits and What to Expect",
    excerpt: "Everything you need to know about IV hydration therapy, from its benefits to what happens during a treatment session.",
    author: "Lisa Thompson, NP",
    date: "October 5, 2025",
    readTime: "7 min read",
    category: "Wellness",
    image: ivTherapyImage,
  },
  {
    id: 4,
    title: "Nutrition Counseling: Creating Sustainable Eating Habits",
    excerpt: "Expert tips on building a nutrition plan that works for your lifestyle and supports your long-term health goals.",
    author: "Dr. Sarah Mitchell",
    date: "September 28, 2025",
    readTime: "9 min read",
    category: "Nutrition",
    image: nutritionImage,
  },
  {
    id: 5,
    title: "STD Testing: Breaking Down the Stigma",
    excerpt: "Understanding the importance of regular STD testing and how we provide confidential, judgment-free care.",
    author: "Dr. James Rodriguez",
    date: "September 20, 2025",
    readTime: "5 min read",
    category: "Sexual Health",
    image: stdTestingImage,
  },
  {
    id: 6,
    title: "Managing Your Medications: A Guide to Successful Treatment",
    excerpt: "Learn best practices for medication management and how our refill services make it easier to stay on track.",
    author: "Lisa Thompson, NP",
    date: "September 15, 2025",
    readTime: "6 min read",
    category: "Medication",
    image: medicationImage,
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Health & Wellness Blog</h1>
              <p className="text-xl text-muted-foreground">
                Expert insights, health tips, and wellness advice from our team of healthcare professionals
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card
                  key={post.id}
                  className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up flex flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <CardDescription className="text-base mb-4 flex-1">
                      {post.excerpt}
                    </CardDescription>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <Link to={`/blog/${post.id}`}>
                      <Button variant="default" className="w-full">
                        Read More
                      </Button>
                    </Link>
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
