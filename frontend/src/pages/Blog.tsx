import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const blogPosts = [
  {
    id: 'beginners-guide',
    title: "Beginner's Guide to Crochet Stitches",
    excerpt:
      "Just picked up a crochet hook for the first time? Don't worry — we've got you covered! In this guide, we walk you through the most essential crochet stitches every beginner needs to know, from the magic ring to the single crochet and beyond.",
    date: 'February 20, 2026',
    readTime: '6 min read',
    category: 'Tutorial',
    image: '/assets/generated/blog-post-1.dim_800x500.png',
    featured: true,
  },
  {
    id: 'care-guide',
    title: 'How to Care for Your Handmade Crochet Items',
    excerpt:
      "Your handmade crochet pieces deserve the best care to keep them looking beautiful for years. Learn the right washing techniques, drying methods, and storage tips to preserve the softness and shape of your cherished crochet items.",
    date: 'February 10, 2026',
    readTime: '5 min read',
    category: 'Care Tips',
    image: '/assets/generated/blog-post-2.dim_800x500.png',
    featured: false,
  },
  {
    id: 'custom-order',
    title: 'Behind the Scenes: Creating a Custom Order',
    excerpt:
      "Ever wondered what happens after you place a custom crochet order? Join us behind the scenes as we walk through the entire journey — from your initial message to the moment your unique, handcrafted piece arrives at your door.",
    date: 'January 28, 2026',
    readTime: '7 min read',
    category: 'Process',
    image: '/assets/generated/blog-post-3.dim_800x500.png',
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  Tutorial: 'bg-primary/10 text-primary border-primary/20',
  'Care Tips': 'bg-secondary/60 text-foreground/80 border-border',
  Process: 'bg-accent/60 text-foreground/80 border-border',
};

export default function Blog() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background via-muted/30 to-background py-20 md:py-24 crochet-pattern-light">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Stories & Tips</p>
            <h1 className="font-heading mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              The Zahra Creation <span className="text-primary italic">Blog</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground md:text-xl leading-relaxed">
              Crochet tutorials, care guides, and behind-the-scenes stories from our little handmade world.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="border-b border-border bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <Badge className="font-body text-xs bg-primary text-primary-foreground rounded-full px-4 py-1">
              ✦ Featured Post
            </Badge>
          </div>
          <Card className="overflow-hidden border border-border/60 transition-all hover:shadow-bloom">
            <div className="grid md:grid-cols-2">
              <div className="aspect-video md:aspect-auto overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className={`font-body text-xs px-3 py-1 rounded-full border ${categoryColors[featured.category]}`}>
                    {featured.category}
                  </span>
                  <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {featured.date}
                  </div>
                  <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime}
                  </div>
                </div>
                <h2 className="font-heading mb-4 text-2xl font-bold text-foreground md:text-3xl leading-snug">
                  {featured.title}
                </h2>
                <p className="font-body mb-6 text-sm text-muted-foreground leading-relaxed">
                  {featured.excerpt}
                </p>
                <div>
                  <Link to="/blog/$postId" params={{ postId: featured.id }}>
                    <Button variant="outline" className="font-body rounded-full border-primary/40 hover:bg-primary hover:text-primary-foreground group">
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-muted/40 crochet-pattern py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10">
            <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">More Articles</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {rest.map((post, index) => (
              <Card
                key={index}
                className="group overflow-hidden border border-border/60 bg-card transition-all duration-300 hover:shadow-bloom hover:-translate-y-1"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className={`font-body text-xs px-3 py-1 rounded-full border ${categoryColors[post.category]}`}>
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1 font-body text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="font-heading mb-3 text-lg font-semibold text-foreground leading-snug">
                    {post.title}
                  </h3>
                  <p className="font-body mb-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link to="/blog/$postId" params={{ postId: post.id }}>
                    <Button variant="ghost" size="sm" className="font-body text-primary hover:text-primary hover:bg-primary/10 rounded-full px-0 group">
                      Read More
                      <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Stay Connected</p>
            <h2 className="font-heading mb-4 text-2xl font-bold text-foreground md:text-3xl">
              Love Crochet? So Do We!
            </h2>
            <p className="font-body text-muted-foreground mb-6 leading-relaxed">
              Follow us on Instagram and Pinterest for daily crochet inspiration, new product launches, 
              and behind-the-scenes peeks.
            </p>
            <Link to="/contact">
              <Button className="font-body rounded-full px-8 shadow-bloom">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
