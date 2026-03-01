import { useEffect } from 'react';
import { ArrowRight, Heart, Star, Package, Sparkles, Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from '@tanstack/react-router';
import VisitorStats from '@/components/VisitorStats';
import { useRecordVisit } from '@/hooks/useQueries';

const LOGO = '/assets/generated/zahra-creation-logo.dim_400x400.png';

const products = [
  {
    name: 'Crochet Flower Bouquet',
    description: 'Everlasting blooms handcrafted with premium cotton yarn. Perfect gift for any occasion.',
    price: '₹850',
    image: '/assets/generated/crochet-product-1.dim_600x600.png',
    tag: 'Bestseller',
  },
  {
    name: 'Sage Green Tote Bag',
    description: 'Sturdy and stylish handmade tote bag in calming sage green. Eco-friendly & durable.',
    price: '₹1,200',
    image: '/assets/generated/crochet-product-2.dim_600x600.png',
    tag: 'New',
  },
  {
    name: 'Baby Blanket',
    description: 'Ultra-soft, hypoallergenic baby blanket made with the gentlest yarn for your little one.',
    price: '₹1,800',
    image: '/assets/generated/crochet-product-3.dim_600x600.png',
    tag: 'Popular',
  },
  {
    name: 'Keychain Set',
    description: 'Adorable mini crochet keychains — a set of 3 in pastel shades. Great as gifts!',
    price: '₹350',
    image: '/assets/generated/crochet-product-4.dim_600x600.png',
    tag: 'Gift Idea',
  },
];

const whyChooseUs = [
  {
    icon: Heart,
    title: 'Handmade with Love',
    description:
      'Every stitch is placed with care and intention. No machines — just skilled hands and a loving heart creating something truly special for you.',
  },
  {
    icon: Star,
    title: 'Premium Yarn Quality',
    description:
      'We source only the finest, softest yarns — cotton, wool, and blends — ensuring your crochet pieces are beautiful, durable, and gentle on skin.',
  },
  {
    icon: Package,
    title: 'Custom Orders Welcome',
    description:
      "Have a specific color, size, or design in mind? We love bringing your vision to life! Reach out and let's create something uniquely yours.",
  },
  {
    icon: Sparkles,
    title: 'Unique & One-of-a-Kind',
    description:
      "Because each piece is handmade, no two are exactly alike. You receive a truly unique creation that carries the warmth of the maker's hands.",
  },
];

const instagramPosts = [
  {
    image: LOGO,
    caption: 'Handmade crochet bag in sage green 🌿 Perfect for everyday use!',
    likes: 142,
    comments: 18,
  },
  {
    image: LOGO,
    caption: 'Cozy amigurumi toy for your little one 🧸 Made with love & soft yarn.',
    likes: 218,
    comments: 34,
  },
  {
    image: LOGO,
    caption: 'Soft baby blanket in blush pink 🌸 Hypoallergenic & ultra-gentle.',
    likes: 305,
    comments: 47,
  },
  {
    image: LOGO,
    caption: 'Crochet flower bouquet — everlasting blooms 🌼 Great as a gift!',
    likes: 189,
    comments: 26,
  },
  {
    image: LOGO,
    caption: 'Pastel keychain set 🎀 Three adorable mini crochet charms.',
    likes: 97,
    comments: 12,
  },
  {
    image: LOGO,
    caption: 'Behind the scenes — every stitch placed with care ✨ #ZahraCreation',
    likes: 263,
    comments: 41,
  },
];

const INSTAGRAM_URL = 'https://www.instagram.com/zahra_creation_7';

export default function Home() {
  const { mutate: recordVisit } = useRecordVisit();

  useEffect(() => {
    recordVisit();
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/generated/crochet-hero.dim_1600x900.png')" }}
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30" />
        {/* Crochet dot pattern overlay */}
        <div className="absolute inset-0 crochet-pattern opacity-30" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="max-w-2xl">
            <Badge className="mb-6 bg-secondary/80 text-secondary-foreground font-body text-xs tracking-widest uppercase px-4 py-1.5 rounded-full border border-border">
              ✦ Handcrafted in India ✦
            </Badge>
            <h1 className="font-heading mb-4 text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
              Welcome to{' '}
              <span className="text-primary italic">Zahra Creation</span>
            </h1>
            <p className="font-body mb-4 text-xl text-foreground/80 md:text-2xl font-light italic">
              Handmade Crochet with Love & Care
            </p>
            <p className="font-body mb-10 text-base text-muted-foreground max-w-lg leading-relaxed">
              Each piece is lovingly crafted by hand using premium yarns, bringing warmth, beauty, 
              and a personal touch to your home and wardrobe.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <Link to="/gallery">
                <Button size="lg" className="group font-body rounded-full px-8 shadow-bloom">
                  Explore Gallery
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="font-body rounded-full px-8 border-primary/40 hover:bg-primary/10 hover:text-primary">
                  Custom Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lace divider */}
      <div className="lace-divider bg-background" />

      {/* Featured Products Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-2">Our Collection</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Featured Creations
            </h2>
            <p className="font-body mx-auto max-w-xl text-muted-foreground">
              Each piece is a labor of love — browse our most cherished handmade crochet items.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <Card
                key={index}
                className="group overflow-hidden border border-border/60 transition-all duration-300 hover:shadow-bloom hover:-translate-y-1 bg-card"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="font-body text-xs bg-primary text-primary-foreground rounded-full px-3">
                      {product.tag}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-heading text-base font-semibold text-foreground mb-1">
                    {product.name}
                  </h3>
                  <p className="font-body text-xs text-muted-foreground mb-3 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg font-bold text-primary">{product.price}</span>
                    <Link to="/contact">
                      <Button size="sm" variant="outline" className="font-body text-xs rounded-full border-primary/40 hover:bg-primary hover:text-primary-foreground">
                        Order Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/gallery">
              <Button variant="outline" size="lg" className="font-body rounded-full px-10 border-primary/40 hover:bg-primary hover:text-primary-foreground group">
                View Full Gallery
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-border bg-muted/40 crochet-pattern py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-2">Our Promise</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Why Choose Zahra Creation?
            </h2>
            <p className="font-body mx-auto max-w-xl text-muted-foreground">
              We pour our heart into every creation. Here's what makes our handmade pieces truly special.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group flex flex-col items-center text-center rounded-3xl bg-card border border-border/60 p-8 transition-all duration-300 hover:shadow-bloom hover:-translate-y-1"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading mb-3 text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-2">Follow Along</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our Instagram Feed
            </h2>
            <p className="font-body mx-auto max-w-xl text-muted-foreground mb-2">
              Daily crochet inspiration, new arrivals, and behind-the-scenes moments.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-primary hover:underline inline-flex items-center gap-1"
            >
              <Instagram className="h-4 w-4" />
              @zahra_creation_7
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
            {instagramPosts.map((post, index) => (
              <a
                key={index}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary/30 border border-border/40"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-foreground/0 opacity-0 transition-all duration-300 group-hover:bg-foreground/50 group-hover:opacity-100 rounded-2xl">
                  <div className="flex items-center gap-4 text-white">
                    <span className="flex items-center gap-1 text-sm font-medium">
                      <Heart className="h-4 w-4 fill-white" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-sm font-medium">
                      <MessageCircle className="h-4 w-4 fill-white" />
                      {post.comments}
                    </span>
                  </div>
                  <p className="mt-3 px-4 text-center text-xs text-white/90 line-clamp-2">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="font-body rounded-full px-10 shadow-bloom group">
                <Instagram className="mr-2 h-5 w-5" />
                Follow us on Instagram
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Visitor Stats Section */}
      <VisitorStats />

      {/* Bottom CTA */}
      <section className="border-t border-border bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Ready to Order?</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Let's Create Something{' '}
              <span className="text-primary italic">Beautiful Together</span>
            </h2>
            <p className="font-body mb-10 text-muted-foreground leading-relaxed">
              Whether you're looking for a ready-made piece or a custom creation, we're here to bring your 
              vision to life with love and craftsmanship.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/contact">
                <Button size="lg" className="font-body rounded-full px-10 shadow-bloom group">
                  Place a Custom Order
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="font-body rounded-full px-10 border-primary/40 hover:bg-primary/10 hover:text-primary">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
