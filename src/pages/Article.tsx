import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, User, ArrowLeft, Share2, Instagram, Twitter, Facebook } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Article() {
  const { id } = useParams();
  
  // In a real app, we'd fetch the post by ID. Here we'll just show a template.
  const post = {
    title: '5 ESSENTIAL LIFTS FOR RAW POWER',
    category: 'Workout',
    author: 'Alex Thorne',
    date: 'Oct 12, 2023',
    readTime: '8 min',
    image: 'https://picsum.photos/seed/blog1/1200/600',
    content: `
      <p>Building raw power isn't about fancy machines or complicated routines. It's about mastering the fundamental movements that allow you to move the most weight and engage the most muscle fibers. These five essential lifts form the bedrock of any serious strength program.</p>
      
      <h3>1. THE SQUAT</h3>
      <p>Often called the king of all exercises, the squat targets your entire lower body and core. It's not just a leg exercise; it's a full-body test of stability and strength. Focus on depth and keeping your chest up throughout the movement.</p>
      
      <h3>2. THE DEADLIFT</h3>
      <p>The ultimate measure of raw strength. Picking something heavy up off the floor engages your entire posterior chain—hamstrings, glutes, and back. Proper form is critical here to avoid injury, so start light and master the hinge.</p>
      
      <h3>3. THE BENCH PRESS</h3>
      <p>The gold standard for upper body pushing power. While it's primarily a chest exercise, a heavy bench press requires significant involvement from your triceps, shoulders, and even your lats for stability.</p>
      
      <h3>4. THE OVERHEAD PRESS</h3>
      <p>Often overlooked in favor of the bench press, the overhead press is a true test of shoulder strength and core stability. Pressing weight directly over your head requires your entire body to work as a single unit.</p>
      
      <h3>5. THE BENT-OVER ROW</h3>
      <p>To balance out all that pushing, you need a strong pull. The bent-over row builds a thick, powerful back and improves your posture, which in turn helps all your other lifts.</p>
      
      <p>Incorporate these five lifts into your routine, focus on progressive overload, and watch your strength reach new heights. Remember, consistency is the key to forging a legacy of power.</p>
    `
  };

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <Link to="/blog" className="inline-flex items-center gap-2 text-power-red font-bold uppercase tracking-widest text-xs mb-6 hover:translate-x-[-4px] transition-transform">
            <ArrowLeft className="w-4 h-4" /> BACK TO BLOG
          </Link>
          <div className="bg-power-red text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-6xl font-bebas tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-widest text-white/60">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-power-red" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-power-red" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-power-red" />
              <span>{post.readTime} READ</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_80px] gap-12">
          <article 
            className="prose prose-invert prose-red max-w-none text-white/70 leading-relaxed text-lg
              prose-headings:font-bebas prose-headings:tracking-widest prose-headings:text-white
              prose-h3:text-2xl prose-h3:text-power-red prose-h3:mt-12
              prose-p:mb-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          {/* Share Sidebar */}
          <aside className="hidden lg:flex flex-col items-center gap-6 sticky top-32 h-fit">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 rotate-90 mb-8 whitespace-nowrap">
              SHARE ARTICLE
            </div>
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-power-red transition-colors group">
              <Instagram className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-power-red transition-colors group">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-power-red transition-colors group">
              <Facebook className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-power-red transition-colors group">
              <Share2 className="w-5 h-5" />
            </button>
          </aside>
        </div>

        {/* Author Bio */}
        <div className="mt-24 p-8 md:p-12 bg-white/5 border border-white/10 rounded-[40px] flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-full overflow-hidden shrink-0 border-4 border-power-red/20">
            <img src="https://picsum.photos/seed/author/200/200" alt={post.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bebas tracking-widest mb-2">ABOUT THE AUTHOR: {post.author}</h4>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Alex is a certified CSCS with over 10 years of experience in strength and conditioning. He specializes in powerlifting and functional movement, helping athletes reach their peak physical potential.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <Instagram className="w-5 h-5 text-white/30 hover:text-power-red cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-white/30 hover:text-power-red cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="mt-24">
          <h3 className="text-3xl font-bebas tracking-widest mb-12">RELATED ARTICLES</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <Link key={i} to="/blog" className="group flex gap-6 items-center bg-white/5 p-4 rounded-3xl border border-white/10 hover:border-power-red transition-all">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                  <img src={`https://picsum.photos/seed/related${i}/200/200`} alt="Related" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <span className="text-power-red text-[10px] font-bold uppercase tracking-widest mb-1 block">Workout</span>
                  <h4 className="font-bebas tracking-wide text-lg group-hover:text-power-red transition-colors line-clamp-2">THE TRUTH ABOUT PROTEIN TIMING</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
