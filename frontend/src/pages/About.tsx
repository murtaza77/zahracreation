import { Leaf, Scissors, Heart, Gem } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const values = [
  {
    icon: Leaf,
    title: 'Sustainability',
    description:
      'We choose eco-friendly, natural yarns and sustainable packaging. Every purchase supports mindful crafting that respects our planet.',
  },
  {
    icon: Scissors,
    title: 'Craftsmanship',
    description:
      'Years of practice and passion go into every stitch. We follow traditional crochet techniques while adding our own creative flair.',
  },
  {
    icon: Heart,
    title: 'Love for Details',
    description:
      'From the first loop to the final knot, every detail matters. We inspect each piece carefully to ensure it meets our high standards.',
  },
  {
    icon: Gem,
    title: 'Premium Quality',
    description:
      'Only the finest yarns make it into our creations — soft, durable, and beautiful. Quality is never compromised at Zahra Creation.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Yarn Selection',
    description:
      'We carefully choose premium, soft yarns in the perfect colors — considering texture, durability, and how it will feel against your skin.',
  },
  {
    step: '02',
    title: 'Design & Planning',
    description:
      'Each piece begins with a thoughtful design. We sketch patterns, choose stitch combinations, and plan every detail before the first loop.',
  },
  {
    step: '03',
    title: 'Handcrafting',
    description:
      'With hook in hand, we bring the design to life — stitch by stitch, row by row. This is where the magic truly happens.',
  },
  {
    step: '04',
    title: 'Quality Check',
    description:
      'Every finished piece is carefully inspected for consistency, strength, and beauty. Only perfect pieces leave our hands.',
  },
  {
    step: '05',
    title: 'Finishing Touches',
    description:
      'We block, steam, and add any final embellishments. Then it\'s lovingly packaged and ready to bring joy to its new home.',
  },
];

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background via-muted/30 to-background py-20 md:py-28 crochet-pattern-light">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Our Story</p>
            <h1 className="font-heading mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              About <span className="text-primary italic">Zahra Creation</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground md:text-xl leading-relaxed">
              Born from a deep love of handcraft, Zahra Creation is where passion meets artistry — 
              one stitch at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="border-b border-border bg-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="order-2 md:order-1">
              <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">How It Began</p>
              <h2 className="font-heading mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                A Passion Project That Became a Dream
              </h2>
              <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                <p>
                  Zahra Creation started in a small room with a single crochet hook, a ball of soft 
                  cotton yarn, and an overflowing heart full of creativity. What began as a way to 
                  unwind after long days quickly became an all-consuming passion.
                </p>
                <p>
                  Zahra, the founder, discovered crochet during a quiet afternoon and was immediately 
                  captivated by the meditative rhythm of each stitch. She spent months learning 
                  techniques, experimenting with patterns, and gifting her creations to friends and 
                  family — who fell in love with every piece.
                </p>
                <p>
                  Encouraged by the joy her handmade items brought to others, Zahra decided to share 
                  her craft with the world. Today, Zahra Creation is a thriving small business built 
                  on love, dedication, and the belief that handmade is always better.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-square overflow-hidden rounded-4xl border-2 border-border bg-muted shadow-bloom">
                <img
                  src="/assets/generated/founder-profile.dim_600x600.png"
                  alt="Zahra - Founder of Zahra Creation"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="border-b border-border bg-muted/40 crochet-pattern py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-6 h-24 w-24 overflow-hidden rounded-full border-4 border-primary/30 shadow-bloom">
              <img
                src="/assets/generated/founder-profile.dim_600x600.png"
                alt="Zahra Ghadiyali"
                className="h-full w-full object-cover"
              />
            </div>
            <h2 className="font-heading mb-2 text-2xl font-bold text-foreground">Zahra Ghadiyali</h2>
            <p className="font-body text-sm text-primary font-medium mb-4 uppercase tracking-wider">
              Founder & Lead Crafter
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              "I believe that handmade items carry a piece of the maker's soul. When you hold 
              something I've created, you're holding hours of love, care, and creativity. 
              That's what makes crochet so magical to me."
            </p>
            <p className="font-body text-sm text-muted-foreground mt-4 italic">
              — Zahra, Dahod, Gujarat
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="border-b border-border bg-background py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-2">What We Stand For</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our Values
            </h2>
            <p className="font-body mx-auto max-w-xl text-muted-foreground">
              These principles guide every creation and every interaction at Zahra Creation.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group border border-border/60 transition-all duration-300 hover:shadow-bloom hover:-translate-y-1 text-center"
              >
                <CardHeader className="items-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="font-heading text-base">{value.title}</CardTitle>
                  <CardDescription className="font-body text-sm leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-muted/40 crochet-pattern-light py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-2">Behind the Scenes</p>
            <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our Creation Process
            </h2>
            <p className="font-body mx-auto max-w-xl text-muted-foreground">
              From the first strand of yarn to the final package — here's how each Zahra Creation piece comes to life.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-0.5 -translate-x-1/2 bg-border md:block" />

            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col gap-6 md:flex-row md:items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div
                      className={`inline-block rounded-3xl bg-card border border-border/60 p-6 shadow-soft transition-all hover:shadow-bloom max-w-sm ${
                        index % 2 === 0 ? 'md:ml-auto' : ''
                      }`}
                    >
                      <h3 className="font-heading mb-2 text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Step number bubble */}
                  <div className="relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-bloom mx-auto md:mx-0">
                    <span className="font-heading text-lg font-bold">{step.step}</span>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact">
              <Button size="lg" className="font-body rounded-full px-10 shadow-bloom">
                Start Your Custom Order
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
