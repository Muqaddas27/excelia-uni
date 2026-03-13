import React, { useState } from 'react';
import { ArrowRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter } from 'lucide-react';
import { motion } from 'motion/react';
import PageHero from '../components/PageHero';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [statusMessage, setStatusMessage] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage('Please fill in your name, email, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`${formData.subject} - ${formData.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone || 'Not provided'}`,
        '',
        'Message:',
        formData.message
      ].join('\n')
    );

    setStatusMessage('Opening your email app with your message draft...');
    setTimeout(() => setStatusMessage(''), 5000);
    window.location.href = `mailto:info@excelia.edu?subject=${subject}&body=${body}`;
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Contact Page Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for contact and support updates:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:info@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/' },
    { icon: Twitter, label: 'Twitter', href: 'https://x.com/' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/' }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHero
        badge="We Are Here To Help"
        title="Contact Us"
        description="Questions about admissions, programs, or campus life? Our team is ready to help you make your next move with clarity."
        backgroundImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Explore Admissions"
        ctaTo="/admissions"
        secondaryLabel="Explore Programs"
        secondaryTo="/departments"
      />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8">
          <motion.div
            {...fadeInUp}
            className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10 space-y-8"
          >
            <div className="space-y-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-600">Contact Channels</div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Reach The Team Fast</h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                Whether you need admissions guidance, financial aid support, or campus information, we are ready to help.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:admissions@excelia.edu"
                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-start gap-4 hover:border-blue-400 transition-colors"
              >
                <div className="w-11 h-11 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Admissions</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-1">admissions@excelia.edu</div>
                </div>
              </a>

              <a
                href="tel:+15550001234"
                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-start gap-4 hover:border-blue-400 transition-colors"
              >
                <div className="w-11 h-11 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Call Us</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-1">+1 (555) 000-1234</div>
                </div>
              </a>

              <a
                href="https://www.google.com/maps?q=123+University+Ave,+Academic+City"
                target="_blank"
                rel="noreferrer"
                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-start gap-4 hover:border-blue-400 transition-colors"
              >
                <div className="w-11 h-11 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Visit Campus</div>
                  <div className="text-sm font-black text-slate-900 dark:text-white mt-1">123 University Ave, Academic City</div>
                </div>
              </a>
            </div>

            <div className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Clock className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Office Hours</span>
              </div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Mon - Fri: 9:00 AM - 5:00 PM</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Sat: 10:00 AM - 2:00 PM</div>
            </div>

            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">Social Channels</div>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:border-blue-400 transition-colors flex items-center justify-center"
                      aria-label={social.label}
                      title={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10"
          >
            <div className="space-y-3 mb-8">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Send A Message</h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium">
                Submit your details and we will reply quickly. On submit, your email app opens with a pre-filled message.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  >
                    <option>General Inquiry</option>
                    <option>Admissions</option>
                    <option>Financial Aid</option>
                    <option>International Students</option>
                    <option>Technical Support</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="How can we help you?"
                  className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded bg-amber-300 text-slate-950 px-6 py-4 text-sm font-black uppercase tracking-widest hover:bg-amber-200 transition-colors"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>

              {statusMessage ? (
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{statusMessage}</p>
              ) : null}

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <a
                  href="tel:+15550001234"
                  className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 dark:border-slate-700 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Call Now
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href="mailto:info@excelia.edu"
                  className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 dark:border-slate-700 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Email Direct
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-linear-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 p-8 md:p-10 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 py-6">
            <div className="text-[10px] font-black uppercase tracking-widest text-blue-200">Priority Support</div>
            <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">Need A Faster Response?</h3>
            <p className="text-slate-200 font-medium">Choose your preferred channel and our team will route your query to the right desk.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+15550001234"
              className="inline-flex items-center gap-2 rounded bg-amber-300 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-950 hover:bg-amber-200 transition-colors"
            >
              Call Admissions
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="mailto:admissions@excelia.edu"
              className="inline-flex items-center gap-2 rounded border border-white/35 px-6 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-white/15 transition-colors"
            >
              Email Admissions
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10">
          <div className="mb-8 space-y-3">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Quick Help</h3>
            <p className="text-slate-600 dark:text-slate-400 font-medium">Common questions answered before you submit your request.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                q: 'When will I get a response?',
                a: 'Most queries receive a response within one business day.'
              },
              {
                q: 'Can I schedule a campus tour?',
                a: 'Yes. Use Book Counseling or include your preferred date in your message.'
              },
              {
                q: 'Do you support international applicants?',
                a: 'Absolutely. Our admissions office provides complete onboarding guidance.'
              }
            ].map((item) => (
              <div key={item.q} className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5">
                <h4 className="text-lg font-black text-slate-900 dark:text-white">{item.q}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="rounded overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="relative h-96">
            <iframe
              src="https://www.google.com/maps?q=Excelia+University&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="Excelia University Campus Location"
              className="w-full h-full"
            ></iframe>

            <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 rounded px-4 py-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Main Campus</div>
              <div className="text-sm font-black text-slate-900 dark:text-white mt-1">Excelia University</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">KEEP IN TOUCH WITH US</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Subscribe to hear from our admissions, student services, and faculty teams directly in your inbox.
            We'll keep you updated on responses, announcements, and ways to connect with Excelia.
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
