import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useParams, Link } from '@tanstack/react-router';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface BlogPostData {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: React.ReactNode;
}

const categoryColors: Record<string, string> = {
  Tutorial: 'bg-primary/10 text-primary border-primary/20',
  'Care Tips': 'bg-secondary/60 text-foreground/80 border-border',
  Process: 'bg-accent/60 text-foreground/80 border-border',
};

const blogPostsData: BlogPostData[] = [
  {
    id: 'beginners-guide',
    title: "Beginner's Guide to Crochet Stitches",
    excerpt:
      "Just picked up a crochet hook for the first time? Don't worry — we've got you covered! In this guide, we walk you through the most essential crochet stitches every beginner needs to know.",
    date: 'February 20, 2026',
    readTime: '6 min read',
    category: 'Tutorial',
    image: '/assets/generated/blog-post-1.dim_800x500.png',
    content: (
      <div className="space-y-6 font-body text-base text-foreground/80 leading-relaxed">
        <p>
          Welcome to the wonderful world of crochet! If you've just picked up your first hook and a ball of yarn, 
          you're about to embark on one of the most rewarding creative journeys imaginable. Crochet is a craft 
          that combines rhythm, patience, and artistry — and the best part? Anyone can learn it, no matter your age or background.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">The Magic Ring (Slip Knot)</h2>
        <p>
          Every crochet project begins with a slip knot. This is the very first loop you place on your hook, 
          and it anchors your entire work. To make one, simply create a loop with your yarn, pull the working 
          end through, and tighten gently onto your hook. It should slide freely — not too tight, not too loose. 
          This small step is the foundation of everything you'll create.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Chain Stitch (ch)</h2>
        <p>
          The chain stitch is the backbone of crochet. Think of it as your starting row — a series of interlocking 
          loops that form the base of most projects. To chain, yarn over (wrap the yarn around your hook from back 
          to front), then pull through the loop already on your hook. Repeat this motion to create a chain of the 
          desired length. Chains are also used to create turning chains at the end of rows, which give your work 
          the correct height for the next stitch type.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Single Crochet (sc)</h2>
        <p>
          The single crochet is the most fundamental stitch in crochet. It creates a tight, dense fabric — perfect 
          for amigurumi toys, bags, and dishcloths. Insert your hook into the designated stitch, yarn over and pull 
          up a loop (you now have two loops on your hook), yarn over again and pull through both loops. That's one 
          single crochet! Practice this stitch until it feels natural, as it forms the basis for nearly every other 
          stitch you'll learn.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Double Crochet (dc)</h2>
        <p>
          Once you're comfortable with single crochet, the double crochet opens up a whole new world of texture 
          and drape. It's taller than the single crochet and creates a more open, airy fabric — ideal for blankets, 
          scarves, and garments. Yarn over before inserting your hook, pull up a loop (three loops on hook), yarn 
          over and pull through two loops (two loops remain), yarn over and pull through the last two loops. 
          With practice, this stitch becomes second nature and you'll find yourself flying through rows in no time.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Tips for Beginners</h2>
        <p>
          Start with a medium-weight yarn (worsted weight, labeled #4) and a 5mm hook — this combination is 
          forgiving and easy to see your stitches clearly. Don't worry about tension at first; it will naturally 
          even out as you practice. Count your stitches at the end of each row to catch mistakes early. Most 
          importantly, be patient with yourself — every expert crocheter was once a beginner, and every stitch 
          you make is a step forward in your creative journey. At Zahra Creation, we believe that crochet is 
          not just a craft — it's a form of love made tangible.
        </p>
      </div>
    ),
  },
  {
    id: 'care-guide',
    title: 'How to Care for Your Handmade Crochet Items',
    excerpt:
      "Your handmade crochet pieces deserve the best care to keep them looking beautiful for years. Learn the right washing techniques, drying methods, and storage tips.",
    date: 'February 10, 2026',
    readTime: '5 min read',
    category: 'Care Tips',
    image: '/assets/generated/blog-post-2.dim_800x500.png',
    content: (
      <div className="space-y-6 font-body text-base text-foreground/80 leading-relaxed">
        <p>
          A handmade crochet item is more than just a product — it's a piece of art, a labor of love, and a 
          cherished keepsake. Whether it's a delicate baby blanket, a cozy winter scarf, or a decorative flower 
          bouquet, proper care ensures your crochet pieces remain beautiful and vibrant for years to come. 
          Here's everything you need to know to keep your handmade treasures in perfect condition.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Washing Your Crochet Items</h2>
        <p>
          The golden rule for handmade crochet is always hand wash in cold water. Fill a basin with cool or 
          lukewarm water and add a small amount of gentle, pH-neutral detergent — baby shampoo works wonderfully 
          for delicate yarns. Submerge your item and gently squeeze the soapy water through the fibers. Never 
          scrub, twist, or wring the fabric, as this can distort the stitches and stretch the yarn out of shape. 
          Rinse thoroughly with clean cold water until all soap is removed.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Drying Methods</h2>
        <p>
          After washing, gently press (do not wring) your item between two clean towels to remove excess water. 
          Then lay it flat on a dry towel or a mesh drying rack, reshaping it to its original dimensions while 
          still damp. This process, called "blocking," is especially important for garments and blankets as it 
          helps the piece hold its shape. Keep it away from direct sunlight and heat sources, which can fade 
          colors and weaken yarn fibers. Allow it to air dry completely before storing or using.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Storage Tips</h2>
        <p>
          Store your crochet items in a cool, dry place away from direct sunlight. For long-term storage, 
          fold items loosely (never hang them, as this can stretch the fabric) and place them in breathable 
          cotton bags or pillowcases. Avoid plastic bags, which can trap moisture and lead to mildew. 
          For woolens, add a few cedar balls or lavender sachets to deter moths naturally. If you're storing 
          multiple items together, place acid-free tissue paper between them to prevent color transfer.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Special Care for Different Yarn Types</h2>
        <p>
          Different yarn fibers require slightly different care. Cotton yarn is the most durable and can 
          withstand gentle machine washing on a delicate cycle in a mesh bag. Wool and alpaca blends are 
          more delicate and should always be hand washed to prevent felting. Acrylic yarns are the most 
          low-maintenance and can often be machine washed, but always check the label first. At Zahra Creation, 
          we include care instructions with every order so you always know exactly how to treat your unique piece. 
          With a little love and attention, your handmade crochet items will remain beautiful heirlooms for generations.
        </p>
      </div>
    ),
  },
  {
    id: 'custom-order',
    title: 'Behind the Scenes: Creating a Custom Order',
    excerpt:
      "Ever wondered what happens after you place a custom crochet order? Join us behind the scenes as we walk through the entire journey from your initial message to delivery.",
    date: 'January 28, 2026',
    readTime: '7 min read',
    category: 'Process',
    image: '/assets/generated/blog-post-3.dim_800x500.png',
    content: (
      <div className="space-y-6 font-body text-base text-foreground/80 leading-relaxed">
        <p>
          One of the most magical aspects of Zahra Creation is our custom order process. Every custom piece 
          begins with a conversation — a dream, a vision, a special occasion — and ends with a one-of-a-kind 
          handcrafted creation that carries a piece of our heart. We love bringing your ideas to life, and 
          we want to give you a peek behind the curtain at exactly how that journey unfolds.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Step 1: Your Initial Message</h2>
        <p>
          It all starts when you reach out to us — whether through our website contact form, Instagram DM 
          (@zahra_creation_7), or WhatsApp. Tell us what you have in mind: the type of item, your preferred 
          colors, the size, any special details, and when you need it. Don't worry if you're not sure about 
          all the specifics — that's what we're here for! We love helping customers refine their ideas and 
          discover possibilities they hadn't even considered. Within 24 hours, we'll respond with questions, 
          suggestions, and an initial quote.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Step 2: Design Consultation & Yarn Selection</h2>
        <p>
          Once we understand your vision, we move into the design consultation phase. We'll discuss yarn 
          options — showing you swatches of colors and textures that match your requirements. We source 
          premium yarns from trusted suppliers, and we'll help you choose the perfect fiber for your item's 
          purpose. A baby blanket needs ultra-soft, hypoallergenic yarn; a tote bag needs sturdy cotton; 
          a decorative piece might call for a luxurious blend. We'll also finalize the design details, 
          stitch patterns, and any embellishments like buttons, ribbons, or embroidery.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Step 3: The Crafting Process</h2>
        <p>
          With everything confirmed and a deposit received, the real magic begins. We start with a small 
          swatch to test the stitch pattern and ensure the colors look exactly right. Then we begin the 
          main piece, working stitch by stitch with complete focus and care. Depending on the complexity 
          and size, this can take anywhere from a few hours to several days. Throughout the process, we 
          take progress photos and share them with you, so you can see your piece coming to life in real time. 
          Your feedback is always welcome — if you'd like a slight adjustment, just let us know.
        </p>
        <h2 className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">Step 4: Finishing & Quality Check</h2>
        <p>
          Once the main crocheting is complete, we move into the finishing stage. This involves weaving in 
          all yarn ends securely, blocking the piece to its final shape, adding any embellishments, and 
          conducting a thorough quality check. We examine every stitch, every seam, and every detail to 
          ensure it meets our high standards. Only when we're completely satisfied does the piece move to 
          packaging. We wrap each custom order in tissue paper, add a handwritten note, and pack it carefully 
          to ensure it arrives in perfect condition. From your first message to the moment it lands at your 
          door, every custom order at Zahra Creation is handled with the same love and dedication we'd give 
          to something made for our own family.
        </p>
      </div>
    ),
  },
];

export default function BlogPost() {
  const { postId } = useParams({ from: '/blog/$postId' });
  const post = blogPostsData.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
        <p className="font-body text-muted-foreground mb-8">
          The blog post you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/blog">
          <Button className="font-body rounded-full px-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-transparent" />
      </div>

      {/* Article Content */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            {/* Back Button */}
            <div className="mb-8">
              <Link to="/blog">
                <Button
                  variant="ghost"
                  className="font-body text-muted-foreground hover:text-primary rounded-full px-0 group"
                >
                  <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Back to Blog
                </Button>
              </Link>
            </div>

            {/* Meta */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span
                className={`font-body text-xs px-3 py-1 rounded-full border ${categoryColors[post.category] ?? 'bg-muted text-foreground border-border'}`}
              >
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

            {/* Title */}
            <h1 className="font-heading mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="font-body text-lg text-muted-foreground mb-10 leading-relaxed border-l-4 border-primary/40 pl-5 italic">
              {post.excerpt}
            </p>

            {/* Lace divider */}
            <div className="lace-divider mb-10" />

            {/* Full Content */}
            <article>{post.content}</article>

            {/* Footer CTA */}
            <div className="mt-16 rounded-3xl bg-muted/50 border border-border/60 p-8 text-center">
              <p className="font-body text-xs uppercase tracking-widest text-primary mb-3">Inspired?</p>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                Ready to Order Your Own Handmade Piece?
              </h3>
              <p className="font-body text-sm text-muted-foreground mb-6">
                Browse our gallery or reach out to place a custom order — we'd love to create something special just for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/gallery">
                  <Button className="font-body rounded-full px-8 shadow-bloom">
                    View Gallery
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="font-body rounded-full px-8 border-primary/40 hover:bg-primary/10">
                    Custom Order
                  </Button>
                </Link>
              </div>
            </div>

            {/* Back to Blog */}
            <div className="mt-10 text-center">
              <Link to="/blog">
                <Button variant="ghost" className="font-body text-muted-foreground hover:text-primary rounded-full group">
                  <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Back to All Articles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
