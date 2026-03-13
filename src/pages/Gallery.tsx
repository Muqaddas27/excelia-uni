import React, { useState } from 'react';
import { galleryImages } from '../data/collegeData';
import { Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import PageHero from '../components/PageHero';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) return;
    const subject = encodeURIComponent('Gallery Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for gallery and campus updates:\n${normalizedEmail}\n\nThank you.`
    );
    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.dataset.fallbackApplied === 'true') {
      return;
    }

    e.currentTarget.dataset.fallbackApplied = 'true';
    e.currentTarget.src = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800';
  };

  return (
    <div className="bg-white dark:bg-slate-950">
      <PageHero
        badge="Visual Stories"
        title="Campus Gallery"
        description="Explore our vibrant campus life, world-class facilities, and memorable events."
        backgroundImage="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Visit Campus"
        ctaTo="/contact"
        secondaryLabel="Upcoming Events"
        secondaryTo="/events"
      />

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded text-sm font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((image, index) => (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.02 }}
              key={`${activeCategory}-${image.id}`}
              className="relative overflow-hidden rounded group cursor-pointer break-inside-avoid shadow-sm hover:shadow-xl transition-shadow duration-500"
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.title}
                onError={handleImageError}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">{image.category}</div>
                  <h3 className="text-lg font-black text-white leading-tight">{image.title}</h3>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/98 flex items-center justify-center p-4 md:p-10 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-full rounded shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instagram Feed CTA */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-20 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Follow Our Journey</h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Get a daily glimpse into life at Excelia University. Use <span className="text-blue-600 font-bold">#LifeAtExcelia</span> to get featured in our community feed.
          </p>
          <div className="flex justify-center">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded font-black text-sm tracking-widest hover:scale-105 transition-transform inline-block"
            >
              @EXCELIAUNIVERSITY
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">NEVER MISS A MOMENT</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Subscribe to get notified whenever new photo galleries, campus event recaps, and visual stories go live.
            Relive the best moments of Excelia University life — right in your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="flex-grow px-6 py-3 rounded bg-white dark:bg-slate-800 dark:text-white dark:border-slate-700 border-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500 outline-none font-medium text-sm"
            />
            <button type="submit" className="px-8 py-3 bg-slate-900 dark:bg-slate-700 text-white rounded font-black hover:bg-slate-800 dark:hover:bg-slate-600 transition-all text-sm">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
