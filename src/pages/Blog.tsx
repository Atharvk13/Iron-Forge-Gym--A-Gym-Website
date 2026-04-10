import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { cn } from '../lib/utils';

const BLOG_POSTS = [
  {
    id: '1',
    title: '5 ESSENTIAL LIFTS FOR RAW POWER',
    excerpt: 'Master these compound movements to build a solid foundation of strength and muscle mass.',
    category: 'Workout',
    author: 'Alex Thorne',
    date: 'Oct 12, 2023',
    readTime: '8 min',
    image: 'https://picsum.photos/seed/blog1/800/600'
  },
  {
    id: '2',
    title: 'THE TRUTH ABOUT PROTEIN TIMING',
    excerpt: 'Does it really matter when you drink your shake? We dive into the science of nutrient timing.',
    category: 'Nutrition',
    author: 'Elena Rodriguez',
    date: 'Oct 10, 2023',
    readTime: '6 min',
    image: 'https://picsum.photos/seed/blog2/800/600'
  },
  {
    id: '3',
    title: 'RECOVERY: THE MISSING PIECE',
    excerpt: 'Why rest days are just as important as your training days for long-term progress.',
    category: 'Lifestyle',
    author: 'Sarah Chen',
    date: 'Oct 08, 2023',
    readTime: '5 min',
    image: 'https://picsum.photos/seed/blog3/800/600'
  },
  {
    id: '4',
    title: 'HOW TO STAY MOTIVATED IN WINTER',
    excerpt: 'Practical tips to keep your fitness routine on track when the temperature drops.',
    category: 'Lifestyle',
    author: 'David Miller',
    date: 'Oct 05, 2023',
    readTime: '7 min',
    image: 'https://picsum.photos/seed/blog4/800/600'
  },
  {
    id: '5',
    title: 'HIIT VS STEADY STATE CARDIO',
    excerpt: 'Which one is better for fat loss? We compare the two most popular cardio methods.',
    category: 'Workout',
    author: 'Elena Rodriguez',
    date: 'Oct 02, 2023',
    readTime: '10 min',
    image: 'https://picsum.photos/seed/blog5/800/600'
  },
  {
    id: '6',
    title: 'FROM COUCH TO CROSSFIT: A JOURNEY',
    excerpt: 'How one member transformed their life through the power of functional fitness.',
    category: 'Success Stories',
    author: 'Marcus Thorne',
    date: 'Sep 28, 2023',
    readTime: '12 min',
    image: 'https://picsum.photos/seed/blog6/800/600'
  }
];

const CATEGORIES = ['All', 'Workout', 'Nutrition', 'Lifestyle', 'Success Stories'];

export function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bebas tracking-tighter mb-6"
          >
            FITNESS <span className="text-power-red italic">INSIGHTS</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Expert advice, workout tips, and nutrition guides to help you stay informed and motivated on your fitness journey.
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-30 bg-charcoal/80 backdrop-blur-md border-b border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full font-bebas tracking-widest text-sm transition-all",
                  activeCategory === cat 
                    ? "bg-power-red text-white" 
                    : "bg-white/5 text-white/60 hover:bg-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="SEARCH ARTICLES..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-2 text-sm focus:outline-none focus:border-power-red transition-all font-bebas tracking-widest"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <Link to={`/blog/${post.id}`} className="relative aspect-video rounded-3xl overflow-hidden mb-6 block">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-power-red text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </Link>
              
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime} READ</span>
                </div>
              </div>

              <h3 className="text-2xl font-bebas tracking-wide mb-4 group-hover:text-power-red transition-colors line-clamp-2">
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h3>
              
              <p className="text-white/50 text-sm leading-relaxed mb-6 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-power-red/20 flex items-center justify-center">
                    <User className="w-4 h-4 text-power-red" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/60">{post.author}</span>
                </div>
                <Link 
                  to={`/blog/${post.id}`}
                  className="text-power-red text-xs font-bold uppercase tracking-widest flex items-center gap-1 group/link"
                >
                  READ MORE <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading 
            title="STAY UPDATED" 
            subtitle="Subscribe to our newsletter and get the latest fitness tips and gym updates delivered to your inbox."
          />
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-8 py-4 text-white placeholder:text-white/50 focus:outline-none focus:border-power-red transition-all font-bebas tracking-widest"
              required
            />
            <button className="bg-power-red text-white px-10 py-4 rounded-full font-bebas tracking-widest hover:bg-power-red/90 transition-all">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
