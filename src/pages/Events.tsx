import React from 'react';
import { events } from '../data/collegeData';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import PageHero from '../components/PageHero';

export default function Events() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const fadeInUp = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.55 }
  };

  const handleRegisterNow = (eventTitle: string) => {
    const subject = encodeURIComponent(`Event Registration Interest - ${eventTitle}`);
    const body = encodeURIComponent(
      `Hello Events Team,\n\nI would like to register interest for:\n${eventTitle}\n\nPlease share next steps.\n\nThank you.`
    );

    window.location.href = `mailto:events@excelia.edu?subject=${subject}&body=${body}`;
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Events Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Events Team,\n\nPlease subscribe this email for event alerts:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:events@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHero
        badge="Campus Updates"
        title="Campus Events"
        description="Stay updated with the latest happenings, seminars, and workshops at Excelia."
        backgroundImage="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Register Interest"
        ctaTo="/contact"
        secondaryLabel="View Gallery"
        secondaryTo="/gallery"
      />

      {/* Event Metrics */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Annual Events', value: '80+' },
            { label: 'Guest Speakers', value: '140+' },
            { label: 'Student Clubs Hosting', value: '60+' },
            { label: 'Avg. Attendance', value: '2.5k+' }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              {...fadeInUp}
              transition={{ delay: index * 0.08 }}
              className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-lg"
            >
              <div className="text-3xl font-black text-slate-900 dark:text-white">{item.value}</div>
              <div className="mt-1 text-[10px] font-black uppercase tracking-widest text-blue-600">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Events List */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="mb-12 text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Upcoming Signature Events</h2>
          <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
            Engage with scholars, industry leaders, and student communities through a calendar built for growth and exposure.
          </p>
        </div>
        <div className="space-y-12">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              {...fadeInUp}
              transition={{ delay: index * 0.06 }}
              className="card overflow-hidden flex flex-col md:flex-row group"
            >
              <div className="md:w-1/3 h-72 md:h-auto overflow-hidden relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-2xl text-center min-w-[80px]">
                  <div className="text-3xl font-black text-blue-600 leading-none">{event.date.split(' ')[1].replace(',', '')}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{event.date.split(' ')[0]}</div>
                </div>
              </div>
              <div className="md:w-2/3 p-12 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-6 text-slate-500 dark:text-slate-400 font-bold text-xs uppercase tracking-widest">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-rose-500" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">{event.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">{event.description}</p>
                </div>
                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Attendee" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-black text-slate-500 dark:text-slate-300">
                      +42
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRegisterNow(event.title)}
                    className="btn-primary px-8 py-3 text-sm flex items-center group"
                  >
                    REGISTER NOW <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">NEVER MISS AN EVENT</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Subscribe to get updates on upcoming seminars, workshops, and campus activities.
            Never be the last to know — join thousands of students staying ahead of every opportunity.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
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
