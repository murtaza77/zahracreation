import { useEffect, useRef, useState } from 'react';
import { Users, Heart, Star } from 'lucide-react';
import { useGetStats } from '@/hooks/useQueries';

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || target === 0) return;
    let startTime: number | null = null;
    const startValue = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(startValue + eased * (target - startValue)));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

interface StatCardProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
  animate: boolean;
  accentClass: string;
}

function StatCard({ icon, value, label, suffix = '', animate, accentClass }: StatCardProps) {
  const count = useCountUp(value, 2200, animate);

  return (
    <div className={`relative flex flex-col items-center justify-center rounded-3xl border border-border/60 bg-card p-10 shadow-bloom transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden`}>
      {/* Decorative background circle */}
      <div className={`absolute -top-8 -right-8 h-32 w-32 rounded-full opacity-10 ${accentClass}`} />
      <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-full ${accentClass} bg-opacity-20`}>
        {icon}
      </div>
      <div className="font-heading text-5xl font-bold text-foreground mb-2 tabular-nums">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-body text-sm uppercase tracking-widest text-muted-foreground text-center">
        {label}
      </div>
    </div>
  );
}

export default function VisitorStats() {
  const { data: stats, isLoading } = useGetStats();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const visitorsCount = stats?.visitorsCount ?? 0;
  const customersCount = stats?.customersCount ?? 0;

  return (
    <section ref={sectionRef} className="border-t border-border bg-gradient-to-br from-background via-muted/20 to-background py-20 md:py-28 crochet-pattern-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Our Community</p>
          <h2 className="font-heading mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Loved by Many, <span className="text-primary italic">Crafted for You</span>
          </h2>
          <p className="font-body mx-auto max-w-xl text-muted-foreground leading-relaxed">
            Every stitch we make is for someone special. Here's a glimpse of the community we've built together.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-8 sm:grid-cols-2 max-w-2xl mx-auto">
          {isLoading ? (
            <>
              <div className="h-56 rounded-3xl bg-muted animate-pulse" />
              <div className="h-56 rounded-3xl bg-muted animate-pulse" />
            </>
          ) : (
            <>
              <StatCard
                icon={<Users className="h-8 w-8 text-primary" />}
                value={visitorsCount}
                label="Website Visitors"
                animate={hasAnimated}
                accentClass="bg-primary"
              />
              <StatCard
                icon={<Heart className="h-8 w-8 text-rose-400 fill-rose-400" />}
                value={customersCount}
                suffix="+"
                label="Satisfied Customers"
                animate={hasAnimated}
                accentClass="bg-rose-400"
              />
            </>
          )}
        </div>

        {/* Decorative stars */}
        <div className="mt-12 flex items-center justify-center gap-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-primary text-primary" />
          ))}
          <span className="font-body text-sm text-muted-foreground ml-2">Trusted by our community</span>
        </div>
      </div>
    </section>
  );
}
