import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { navLinks } from '../data/collegeData';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) return;
    const subject = encodeURIComponent('Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for updates:\n${normalizedEmail}\n\nThank you.`
    );
    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand and About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-2 bg-amber-300 rounded">
                <GraduationCap className="h-5 w-5 text-slate-950" />
              </div>
              <span className="text-xl font-bold tracking-tight">EXCELIA UNIVERSITY</span>
            </Link>
            <p className="text-slate-300/80 text-sm leading-relaxed">
              Empowering minds and shaping futures through excellence in education, research, and innovation. Join our vibrant community of scholars.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded hover:bg-amber-300 hover:text-slate-950 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded hover:bg-amber-300 hover:text-slate-950 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded hover:bg-amber-300 hover:text-slate-950 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 rounded hover:bg-amber-300 hover:text-slate-950 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-300/80 hover:text-amber-300 text-sm transition-colors flex items-center">
                    <span className="mr-2">›</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-slate-300/80">
                <MapPin className="h-5 w-5 text-amber-300 shrink-0" />
                <span>123 University Ave, Academic City, ST 54321, USA</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-slate-300/80">
                <Phone className="h-5 w-5 text-amber-300 shrink-0" />
                <span>+1 (555) 000-1234</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-slate-300/80">
                <Mail className="h-5 w-5 text-amber-300 shrink-0" />
                <span>admissions@excelia.edu</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-white/10 pb-2">Newsletter</h3>
            <p className="text-sm text-slate-300/80 mb-4">Subscribe to get the latest news and updates.</p>
            <form className="space-y-3" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm"
              />
              <button type="submit" className="w-full bg-amber-300 hover:bg-amber-200 text-slate-950 py-2 rounded text-sm font-semibold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Excelia University. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
