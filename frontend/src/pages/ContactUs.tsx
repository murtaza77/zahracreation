import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShoppingBag } from 'lucide-react';
import { SiInstagram, SiPinterest, SiFacebook } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const INSTAGRAM_URL = 'https://www.instagram.com/zahra_creation_7';

const faqs = [
  {
    question: 'Do you ship across India?',
    answer:
      'Yes! We ship to all states across India. Standard shipping takes 5–7 business days. We use trusted courier partners to ensure your handmade items arrive safely and beautifully packaged.',
  },
  {
    question: 'How do I place a custom order?',
    answer:
      "Simply fill out the contact form on this page or email us at zehraghadiyali@gmail.com with your requirements — including the item type, preferred colors, size, and any special details. We'll get back to you within 24 hours with a quote and timeline.",
  },
  {
    question: 'How should I care for my crochet items?',
    answer:
      'Hand wash in cold water with a gentle detergent. Lay flat to dry — never wring or tumble dry. Store in a cool, dry place away from direct sunlight. For delicate pieces, consider using a mesh laundry bag.',
  },
  {
    question: 'How long does a custom order take?',
    answer:
      "Custom orders typically take 7–14 business days depending on the complexity and size of the piece. We'll give you an estimated completion date when you place your order, and keep you updated throughout the process.",
  },
  {
    question: 'Can I return or exchange an item?',
    answer:
      "Since all our items are handmade to order, we do not accept returns unless the item arrives damaged or defective. For custom orders, please review all details carefully before confirming. We're committed to your satisfaction!",
  },
  {
    question: 'What yarn do you use?',
    answer:
      'We use premium quality cotton, wool, and acrylic yarns sourced from trusted suppliers. All yarns are soft, durable, and safe for all ages including babies. We can accommodate specific yarn preferences for custom orders.',
  },
];

interface CustomOrderForm {
  name: string;
  email: string;
  phone: string;
  itemType: string;
  colorYarn: string;
  size: string;
  quantity: string;
  deadline: string;
  notes: string;
}

const defaultCustomOrder: CustomOrderForm = {
  name: '',
  email: '',
  phone: '',
  itemType: '',
  colorYarn: '',
  size: '',
  quantity: '1',
  deadline: '',
  notes: '',
};

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const [customOrder, setCustomOrder] = useState<CustomOrderForm>(defaultCustomOrder);
  const [customOrderSubmitted, setCustomOrderSubmitted] = useState(false);
  const [customOrderErrors, setCustomOrderErrors] = useState<Partial<CustomOrderForm>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const validateCustomOrder = (): boolean => {
    const errors: Partial<CustomOrderForm> = {};
    if (!customOrder.name.trim()) errors.name = 'Name is required';
    if (!customOrder.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customOrder.email)) errors.email = 'Enter a valid email';
    if (!customOrder.phone.trim()) errors.phone = 'Phone number is required';
    if (!customOrder.itemType) errors.itemType = 'Please select an item type';
    if (!customOrder.quantity || Number(customOrder.quantity) < 1) errors.quantity = 'Quantity must be at least 1';
    setCustomOrderErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCustomOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCustomOrder()) {
      setCustomOrderSubmitted(true);
      setCustomOrder(defaultCustomOrder);
      setCustomOrderErrors({});
    }
  };

  const updateCustomOrder = (field: keyof CustomOrderForm, value: string) => {
    setCustomOrder((prev) => ({ ...prev, [field]: value }));
    if (customOrderErrors[field]) {
      setCustomOrderErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background via-muted/30 to-background py-20 md:py-24 crochet-pattern-light">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">We'd Love to Hear From You</p>
            <h1 className="font-heading mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Get in <span className="text-primary italic">Touch</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground md:text-xl leading-relaxed">
              Whether you have a question, want to place a custom order, or just want to say hello — 
              we're always happy to chat!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="border-b border-border bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card className="border border-border/60 text-center transition-all hover:shadow-bloom">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading mb-1 text-sm font-semibold text-foreground">Email Us</h3>
                <a
                  href="mailto:zehraghadiyali@gmail.com"
                  className="font-body text-sm text-primary hover:underline"
                >
                  zehraghadiyali@gmail.com
                </a>
                <p className="font-body text-xs text-muted-foreground mt-1">We reply within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="border border-border/60 text-center transition-all hover:shadow-bloom">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading mb-1 text-sm font-semibold text-foreground">Call Us</h3>
                <a
                  href="tel:+917718932123"
                  className="font-body text-sm text-primary hover:underline"
                >
                  +91 7718932123
                </a>
                <p className="font-body text-xs text-muted-foreground mt-1">Mon–Sat, 10am–6pm IST</p>
              </CardContent>
            </Card>

            <Card className="border border-border/60 text-center transition-all hover:shadow-bloom">
              <CardContent className="p-6">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading mb-1 text-sm font-semibold text-foreground">Visit Us</h3>
                <p className="font-body text-sm text-muted-foreground">
                  ALLI CHAMBER 4TH FLOOR,<br />DAHOD, GUJARAT
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form + Social */}
      <section className="border-b border-border bg-muted/40 crochet-pattern py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-start">
            {/* Contact Form */}
            <div>
              <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Send a Message</p>
              <h2 className="font-heading mb-6 text-2xl font-bold text-foreground md:text-3xl">
                We'd Love to Hear From You
              </h2>

              {submitted ? (
                <div className="rounded-3xl bg-primary/10 border border-primary/20 p-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/20">
                    <Send className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    Message Sent! 🌸
                  </h3>
                  <p className="font-body text-sm text-muted-foreground">
                    Thank you for reaching out! We'll get back to you within 24 hours.
                  </p>
                  <Button
                    className="mt-6 font-body rounded-full"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Your Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="font-body rounded-xl border-border/60 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g. priya@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="font-body rounded-xl border-border/60 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your custom order or ask us anything..."
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="font-body rounded-xl border-border/60 focus:border-primary resize-none"
                    />
                  </div>
                  <Button type="submit" size="lg" className="font-body w-full rounded-full shadow-bloom group">
                    Send Message
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              )}
            </div>

            {/* Social Media + Info */}
            <div className="space-y-8">
              <div>
                <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Follow Along</p>
                <h2 className="font-heading mb-4 text-2xl font-bold text-foreground md:text-3xl">
                  Find Us on Social Media
                </h2>
                <p className="font-body text-sm text-muted-foreground mb-6 leading-relaxed">
                  Follow us for daily crochet inspiration, new product launches, and behind-the-scenes peeks into our creative process.
                </p>

                <div className="space-y-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 transition-all hover:shadow-bloom hover:border-primary/30 group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 text-white flex-shrink-0">
                      <SiInstagram className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        Instagram
                      </p>
                      <p className="font-body text-xs text-muted-foreground">@zahra_creation_7</p>
                    </div>
                  </a>

                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 transition-all hover:shadow-bloom hover:border-primary/30 group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white flex-shrink-0">
                      <SiPinterest className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        Pinterest
                      </p>
                      <p className="font-body text-xs text-muted-foreground">Zahra Creation</p>
                    </div>
                  </a>

                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 transition-all hover:shadow-bloom hover:border-primary/30 group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white flex-shrink-0">
                      <SiFacebook className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-heading text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        Facebook
                      </p>
                      <p className="font-body text-xs text-muted-foreground">Zahra Creation</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Quick Info */}
              <div className="rounded-3xl bg-primary/5 border border-primary/20 p-6">
                <h3 className="font-heading text-base font-semibold text-foreground mb-4">
                  ✦ Quick Info
                </h3>
                <ul className="space-y-3 font-body text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    Custom orders accepted year-round
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    Ships across all of India
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    Reply within 24 hours guaranteed
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    100% handmade with premium yarn
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Orders Form */}
      <section className="border-b border-border bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <ShoppingBag className="h-7 w-7 text-primary" />
              </div>
              <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Bespoke Creations</p>
              <h2 className="font-heading mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Request a Custom Order
              </h2>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                Have something specific in mind? Fill out the form below and we'll get back to you with a quote and timeline within 24 hours.
              </p>
            </div>

            {customOrderSubmitted ? (
              <div className="rounded-3xl bg-primary/10 border border-primary/20 p-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
                  Order Request Received! 🌸
                </h3>
                <p className="font-body text-muted-foreground mb-2">
                  Thank you for your custom order request! We'll review your details and get back to you within 24 hours with a quote and estimated timeline.
                </p>
                <p className="font-body text-sm text-muted-foreground mb-8">
                  In the meantime, feel free to browse our gallery for inspiration.
                </p>
                <Button
                  className="font-body rounded-full px-8"
                  onClick={() => setCustomOrderSubmitted(false)}
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleCustomOrderSubmit} className="space-y-6 rounded-3xl border border-border/60 bg-card p-8 shadow-sm">
                {/* Name & Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="co-name" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Full Name *
                    </Label>
                    <Input
                      id="co-name"
                      type="text"
                      placeholder="Your full name"
                      value={customOrder.name}
                      onChange={(e) => updateCustomOrder('name', e.target.value)}
                      className={`font-body rounded-xl border-border/60 focus:border-primary ${customOrderErrors.name ? 'border-destructive' : ''}`}
                    />
                    {customOrderErrors.name && (
                      <p className="font-body text-xs text-destructive mt-1">{customOrderErrors.name}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="co-email" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Email Address *
                    </Label>
                    <Input
                      id="co-email"
                      type="email"
                      placeholder="your@email.com"
                      value={customOrder.email}
                      onChange={(e) => updateCustomOrder('email', e.target.value)}
                      className={`font-body rounded-xl border-border/60 focus:border-primary ${customOrderErrors.email ? 'border-destructive' : ''}`}
                    />
                    {customOrderErrors.email && (
                      <p className="font-body text-xs text-destructive mt-1">{customOrderErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="co-phone" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                    Phone Number *
                  </Label>
                  <Input
                    id="co-phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={customOrder.phone}
                    onChange={(e) => updateCustomOrder('phone', e.target.value)}
                    className={`font-body rounded-xl border-border/60 focus:border-primary ${customOrderErrors.phone ? 'border-destructive' : ''}`}
                  />
                  {customOrderErrors.phone && (
                    <p className="font-body text-xs text-destructive mt-1">{customOrderErrors.phone}</p>
                  )}
                </div>

                {/* Item Type */}
                <div>
                  <Label className="font-body text-sm font-medium text-foreground mb-1.5 block">
                    Item Type *
                  </Label>
                  <Select
                    value={customOrder.itemType}
                    onValueChange={(value) => updateCustomOrder('itemType', value)}
                  >
                    <SelectTrigger className={`font-body rounded-xl border-border/60 ${customOrderErrors.itemType ? 'border-destructive' : ''}`}>
                      <SelectValue placeholder="Select item type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bag">Bag / Tote</SelectItem>
                      <SelectItem value="blanket">Blanket</SelectItem>
                      <SelectItem value="bouquet">Flower Bouquet</SelectItem>
                      <SelectItem value="amigurumi">Amigurumi / Toy</SelectItem>
                      <SelectItem value="keychain">Keychain</SelectItem>
                      <SelectItem value="clothing">Clothing / Wearable</SelectItem>
                      <SelectItem value="home-decor">Home Décor</SelectItem>
                      <SelectItem value="other">Other (specify in notes)</SelectItem>
                    </SelectContent>
                  </Select>
                  {customOrderErrors.itemType && (
                    <p className="font-body text-xs text-destructive mt-1">{customOrderErrors.itemType}</p>
                  )}
                </div>

                {/* Color & Size */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="co-color" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Preferred Color / Yarn
                    </Label>
                    <Input
                      id="co-color"
                      type="text"
                      placeholder="e.g. Sage green, blush pink"
                      value={customOrder.colorYarn}
                      onChange={(e) => updateCustomOrder('colorYarn', e.target.value)}
                      className="font-body rounded-xl border-border/60 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="co-size" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Size / Dimensions
                    </Label>
                    <Input
                      id="co-size"
                      type="text"
                      placeholder="e.g. Small, 30x40cm"
                      value={customOrder.size}
                      onChange={(e) => updateCustomOrder('size', e.target.value)}
                      className="font-body rounded-xl border-border/60 focus:border-primary"
                    />
                  </div>
                </div>

                {/* Quantity & Deadline */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="co-quantity" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Quantity *
                    </Label>
                    <Input
                      id="co-quantity"
                      type="number"
                      min="1"
                      placeholder="1"
                      value={customOrder.quantity}
                      onChange={(e) => updateCustomOrder('quantity', e.target.value)}
                      className={`font-body rounded-xl border-border/60 focus:border-primary ${customOrderErrors.quantity ? 'border-destructive' : ''}`}
                    />
                    {customOrderErrors.quantity && (
                      <p className="font-body text-xs text-destructive mt-1">{customOrderErrors.quantity}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="co-deadline" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                      Needed By (Date)
                    </Label>
                    <Input
                      id="co-deadline"
                      type="date"
                      value={customOrder.deadline}
                      onChange={(e) => updateCustomOrder('deadline', e.target.value)}
                      className="font-body rounded-xl border-border/60 focus:border-primary"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <Label htmlFor="co-notes" className="font-body text-sm font-medium text-foreground mb-1.5 block">
                    Additional Notes / Special Requests
                  </Label>
                  <Textarea
                    id="co-notes"
                    placeholder="Any special details, patterns, embellishments, or other requirements..."
                    rows={4}
                    value={customOrder.notes}
                    onChange={(e) => updateCustomOrder('notes', e.target.value)}
                    className="font-body rounded-xl border-border/60 focus:border-primary resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="font-body w-full rounded-full shadow-bloom group">
                  Submit Custom Order Request
                  <ShoppingBag className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/40 crochet-pattern py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-10 text-center">
              <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Got Questions?</p>
              <h2 className="font-heading mb-4 text-2xl font-bold text-foreground md:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="font-body text-sm text-muted-foreground">
                Everything you need to know about ordering, shipping, and caring for your handmade pieces.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="rounded-2xl border border-border/60 bg-card px-6 data-[state=open]:shadow-bloom"
                >
                  <AccordionTrigger className="font-heading text-sm font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
