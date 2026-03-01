import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { SiInstagram, SiPinterest, SiFacebook } from 'react-icons/si';

const INSTAGRAM_URL = 'https://www.instagram.com/zahra_creation_7';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'zahra-creation'
  );

  return (
    <footer className="border-t border-border bg-muted/40 crochet-pattern">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <span className="font-heading text-sm font-bold text-primary-foreground">ZC</span>
              </div>
              <div>
                <span className="font-heading text-lg font-bold text-foreground">Zahra Creation</span>
                <p className="font-body text-xs text-muted-foreground">Handmade Crochet with Love & Care</p>
              </div>
            </div>
            <p className="font-body text-sm text-muted-foreground mb-4 max-w-xs">
              Every piece is crafted with love, premium yarn, and meticulous attention to detail. 
              Bringing warmth and beauty to your everyday life.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @zahra_creation_7"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/60 text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <SiPinterest className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/60 text-foreground/70 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <SiFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2 font-body text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/gallery', label: 'Gallery' },
                { href: '/blog', label: 'Blog' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:zehraghadiyali@gmail.com" className="hover:text-primary transition-colors">
                  zehraghadiyali@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:+917718932123" className="hover:text-primary transition-colors">
                  +91 7718932123
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>ALLI CHAMBER 4TH FLOOR,<br />DAHOD, GUJARAT</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Lace divider */}
        <div className="lace-divider my-8" />

        <div className="text-center font-body text-sm text-muted-foreground">
          <p className="mb-2 flex items-center justify-center gap-1 flex-wrap">
            © {currentYear} Zahra Creation. All rights reserved. | Built with{' '}
            <Heart className="h-4 w-4 fill-primary text-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4 hover:text-primary"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-sm font-semibold text-foreground">Design by ZM Tech</p>
        </div>
      </div>
    </footer>
  );
}
