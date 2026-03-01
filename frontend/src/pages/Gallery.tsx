import { useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';

const galleryImages = [
  {
    src: '/assets/generated/crochet-gallery-1.dim_800x800.png',
    alt: 'Handmade Crochet Creation 1',
    title: 'Floral Crochet Piece',
  },
  {
    src: '/assets/generated/crochet-gallery-2.dim_800x800.png',
    alt: 'Handmade Crochet Creation 2',
    title: 'Pastel Yarn Basket',
  },
  {
    src: '/assets/generated/crochet-gallery-3.dim_800x800.png',
    alt: 'Handmade Crochet Creation 3',
    title: 'Crochet Bouquet',
  },
  {
    src: '/assets/generated/crochet-gallery-4.dim_800x800.png',
    alt: 'Handmade Crochet Creation 4',
    title: 'Baby Lovey Blanket',
  },
  {
    src: '/assets/generated/crochet-gallery-5.dim_800x800.png',
    alt: 'Handmade Crochet Creation 5',
    title: 'Sage Tote Bag',
  },
  {
    src: '/assets/generated/crochet-gallery-6.dim_800x800.png',
    alt: 'Handmade Crochet Creation 6',
    title: 'Keychain Collection',
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null
    );
  }, []);

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryImages.length : null
    );
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    },
    [closeLightbox, goToPrev, goToNext]
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background via-muted/30 to-background py-20 md:py-24 crochet-pattern-light">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Our Work</p>
            <h1 className="font-heading mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Crochet <span className="text-primary italic">Gallery</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground md:text-xl leading-relaxed">
              A collection of our most beloved handmade crochet creations. 
              Click any image to view it in full detail.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-background py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="group relative aspect-square overflow-hidden rounded-3xl border border-border/60 bg-muted shadow-soft transition-all duration-300 hover:shadow-bloom hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label={`View ${image.title}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-foreground/0 transition-all duration-300 group-hover:bg-foreground/30">
                  <div className="flex flex-col items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/90 shadow-soft">
                      <ZoomIn className="h-5 w-5 text-foreground" />
                    </div>
                    <span className="font-heading text-sm font-semibold text-white drop-shadow-lg">
                      {image.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="font-body text-sm text-muted-foreground mb-4">
              Love what you see? We take custom orders!
            </p>
            <a href="/contact">
              <Button className="font-body rounded-full px-8 shadow-bloom">
                Order a Custom Piece
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 backdrop-blur-sm"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Modal content */}
          <div
            className="relative mx-4 max-h-[90vh] max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-background/20 text-white transition-colors hover:bg-background/40 z-10"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Image */}
            <div className="overflow-hidden rounded-3xl bg-background shadow-2xl">
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                className="max-h-[80vh] w-full object-contain"
              />
              <div className="bg-background px-6 py-4 text-center">
                <p className="font-heading text-base font-semibold text-foreground">
                  {galleryImages[lightboxIndex].title}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-1">
                  {lightboxIndex + 1} of {galleryImages.length}
                </p>
              </div>
            </div>

            {/* Prev button */}
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev(); }}
              className="absolute left-0 top-1/2 -translate-x-14 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-soft transition-all hover:bg-background hover:shadow-bloom"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next button */}
            <button
              onClick={(e) => { e.stopPropagation(); goToNext(); }}
              className="absolute right-0 top-1/2 translate-x-14 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-soft transition-all hover:bg-background hover:shadow-bloom"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnail strip */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(i); }}
                className={`h-2 w-2 rounded-full transition-all ${
                  i === lightboxIndex
                    ? 'bg-white w-6'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
