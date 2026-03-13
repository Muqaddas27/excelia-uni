import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Eye, Globe, Handshake, History, Lightbulb, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { president } from '../data/collegeData';
import PageHero from '../components/PageHero';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function About() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Excelia Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Admissions Team,\n\nPlease subscribe this email to Excelia updates:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  const values = [
    {
      title: 'Academic Courage',
      description: 'We challenge assumptions, ask difficult questions, and train students to think with clarity and confidence.',
      icon: Lightbulb,
      accent: 'text-orange-500'
    },
    {
      title: 'Global Citizenship',
      description: 'From local impact projects to international exchanges, we prepare students for a connected world.',
      icon: Globe,
      accent: 'text-blue-500'
    },
    {
      title: 'Collaborative Culture',
      description: 'Faculty, students, and partners solve real-world problems together through interdisciplinary learning.',
      icon: Handshake,
      accent: 'text-emerald-500'
    },
    {
      title: 'Purposeful Growth',
      description: 'We build character alongside competence so graduates lead with both skill and integrity.',
      icon: Target,
      accent: 'text-purple-500'
    }
  ];

  const milestones = [
    { year: '1950', title: 'Founded', detail: 'Established to widen access to future-facing education.' },
    { year: '1988', title: 'Global Exchange', detail: 'Launched our first international mobility program.' },
    { year: '2009', title: 'Research Expansion', detail: 'Opened advanced interdisciplinary innovation labs.' },
    { year: '2026', title: 'Innovation Campus', detail: 'Expanded with AI, sustainability, and startup hubs.' }
  ];

  const journey = [
    {
      step: '01',
      title: 'Discover Your Program',
      description: 'Explore departments designed around industry evolution and future careers.',
      to: '/departments',
      action: 'Explore Programs'
    },
    {
      step: '02',
      title: 'Connect With Advisors',
      description: 'Meet the admissions team to shape your pathway, deadlines, and scholarship options.',
      to: '/contact',
      action: 'Talk To Admissions'
    },
    {
      step: '03',
      title: 'Build Your Application',
      description: 'Submit your profile and receive guidance from interview to final enrollment.',
      to: '/admissions',
      action: 'Start Application'
    }
  ];

  const differentiators = [
    {
      title: 'Career-Connected Learning',
      description: 'Internships, capstone projects, and employer mentorship are built into every major.',
      icon: Sparkles,
      accent: 'from-blue-600 to-indigo-600'
    },
    {
      title: 'Verified Academic Quality',
      description: 'Programs align with international quality benchmarks and transparent outcome standards.',
      icon: ShieldCheck,
      accent: 'from-emerald-600 to-teal-600'
    },
    {
      title: 'Global Mobility Network',
      description: 'Semester exchange pathways and joint initiatives span high-impact institutions worldwide.',
      icon: Globe,
      accent: 'from-orange-500 to-rose-500'
    }
  ];

  const recognitions = [
    'Accredited by International Academic Council',
    'Top 50 Emerging Universities for Innovation',
    'Gold Standard in Student Employability Outcomes',
    '120+ Active Exchange and Research Partnerships'
  ];

  const testimonials = [
    {
      quote: 'Excelia made me industry-ready before graduation. My capstone partner hired me full-time right after final semester.',
      name: 'Ariana Miles',
      role: 'Alumni, Data Science (Class of 2024)'
    },
    {
      quote: 'Faculty here are mentors, not just lecturers. The feedback loop and studio-style learning changed how I think.',
      name: 'Daniel Ortiz',
      role: 'Student, Business Strategy'
    },
    {
      quote: 'The exchange semester and startup lab gave me both confidence and a global perspective I could never get from textbooks alone.',
      name: 'Leila Farouk',
      role: 'Alumni, Engineering Innovation (Class of 2025)'
    }
  ];

  return (
    <div className="overflow-hidden bg-slate-50 dark:bg-slate-950">
      <PageHero
        badge="Est. 1950"
        title="Beyond Boundaries"
        description="Excelia is a launchpad for bold thinkers, grounded leaders, and globally minded professionals shaping tomorrow."
        backgroundImage="https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Explore Programs"
        ctaTo="/departments"
        secondaryLabel="Contact Admissions"
        secondaryTo="/contact"
      />

      {/* Story + Timeline */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-start">
          <motion.div {...fadeInUp} className="space-y-7">
            <div className="flex items-center gap-3 text-blue-600">
              <History className="h-5 w-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight uppercase tracking-tight">
              A Legacy Built On
              <span className="block font-serif italic text-blue-600 normal-case">Relevance and Reinvention</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg font-medium leading-relaxed">
              Excelia began with one idea: education should evolve with the world, not trail behind it. Across decades, we have combined rigorous academics, global collaboration, and hands-on learning to prepare students for meaningful careers and leadership.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded border border-slate-200 dark:border-slate-800 p-5 bg-slate-50 dark:bg-slate-900/60">
                <div className="text-3xl font-black text-slate-900 dark:text-white">70+</div>
                <div className="text-[10px] mt-1 font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Years of Excellence</div>
              </div>
              <div className="rounded border border-slate-200 dark:border-slate-800 p-5 bg-slate-50 dark:bg-slate-900/60">
                <div className="text-3xl font-black text-slate-900 dark:text-white">50k+</div>
                <div className="text-[10px] mt-1 font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">Global Alumni</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {milestones.map((item, index) => (
              <div
                key={item.year}
                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 flex gap-5"
              >
                <div className="w-20 shrink-0 text-2xl font-black text-blue-600">{item.year}</div>
                <div>
                  <div className="text-lg font-black text-slate-900 dark:text-white">{item.title}</div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.detail}</p>
                </div>
                {index !== milestones.length - 1 ? <div className="hidden" /> : null}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision + Mission + Values */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              {...fadeInUp}
              className="rounded border border-blue-200 dark:border-blue-900/40 bg-white dark:bg-slate-900 p-8 shadow-xl"
            >
              <div className="w-14 h-14 rounded bg-blue-600 text-white flex items-center justify-center mb-6">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-3">Our Vision</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                To be a globally respected university known for educational excellence, practical innovation, and graduates who create positive social and economic change.
              </p>
            </motion.div>

            <motion.div
              {...fadeInUp}
              transition={{ delay: 0.1 }}
              className="rounded border border-emerald-200 dark:border-emerald-900/40 bg-white dark:bg-slate-900 p-8 shadow-xl"
            >
              <div className="w-14 h-14 rounded bg-emerald-600 text-white flex items-center justify-center mb-6">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-3">Our Mission</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                To deliver transformative learning through rigorous curriculum, interdisciplinary research, and partnerships that connect classroom insight to real-world outcomes.
              </p>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, idx) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  {...fadeInUp}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
                >
                  <Icon className={`h-6 w-6 ${value.accent}`} />
                  <h4 className="mt-4 text-lg font-black text-slate-900 dark:text-white">{value.title}</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-slate-100 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[340px_1fr] gap-8 items-stretch">
          <motion.div
            {...fadeInUp}
            className="rounded overflow-hidden border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900"
          >
            <img
              src={president.image}
              alt={president.name}
              className="w-full h-full min-h-95 object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="rounded border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-8 md:p-10 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="inline-flex items-center gap-3 text-blue-600 dark:text-blue-300">
                <Award className="h-5 w-5" />
                <span className="text-[10px] font-black uppercase tracking-widest">Leadership Message</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-slate-900 dark:text-white">Message from the President</h2>
              <blockquote className="text-xl md:text-2xl font-serif italic text-slate-700 dark:text-blue-100 leading-tight">
                "{president.quote}"
              </blockquote>
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm font-black text-slate-900 dark:text-white">{president.name}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1">{president.role}</div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-blue-600 text-white px-5 py-3 text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
              >
                Connect With Office
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Excelia */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Why Excelia Stands Out</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-medium">
              Designed for ambitious students who want both academic depth and measurable career momentum.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {differentiators.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  {...fadeInUp}
                  transition={{ delay: index * 0.08 }}
                  className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-xl"
                >
                  <div className={`w-14 h-14 rounded bg-linear-to-br ${item.accent} text-white flex items-center justify-center shadow-lg`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-6 text-2xl font-black text-slate-900 dark:text-white leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Impact At A Glance</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
              Every metric reflects years of commitment to outcomes that matter for students, employers, and communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: 'Global Ranking', value: '#42', icon: Award, tone: 'bg-blue-600 text-white' },
              { label: 'Placement Rate', value: '95%', icon: Users, tone: 'bg-emerald-600 text-white' },
              { label: 'Partner Universities', value: '120+', icon: Globe, tone: 'bg-orange-500 text-white' },
              { label: 'Research Projects', value: '200+', icon: BookOpen, tone: 'bg-purple-600 text-white' }
            ].map((item, idx) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  {...fadeInUp}
                  transition={{ delay: idx * 0.08 }}
                  className={`rounded p-7 ${item.tone} shadow-xl`}
                >
                  <Icon className="h-7 w-7" />
                  <div className="mt-6 text-4xl font-black">{item.value}</div>
                  <div className="mt-2 text-[10px] font-black uppercase tracking-widest opacity-90">{item.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Credibility */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-start">
          <motion.div {...fadeInUp} className="space-y-6">
            <div className="inline-flex items-center gap-3 text-blue-600 dark:text-blue-300">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Credibility</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Recognition That Builds Trust</h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Our quality benchmarks, partner network, and measurable outcomes signal real value for students and families.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {recognitions.map((item) => (
                <div key={item} className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8"
          >
            <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Partner Footprint</h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Active collaborations across technology, consulting, engineering, healthcare, and social impact sectors.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {['NovaTech Labs', 'BlueCore Systems', 'Atlas Consulting', 'Helios Health', 'Urban GreenWorks', 'Global Reach Institute'].map((partner) => (
                <div key={partner} className="rounded border border-slate-200 dark:border-slate-700 px-3 py-4 text-center text-[11px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">
                  {partner}
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded bg-blue-600 text-white px-5 py-3 text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
            >
              Partner With Excelia
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Student Journey */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Your Excelia Journey</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
              A clear pathway from discovery to enrollment, with expert support at each stage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {journey.map((item, idx) => (
              <motion.div
                key={item.step}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col"
              >
                <div className="text-3xl font-black text-blue-600">{item.step}</div>
                <h3 className="mt-5 text-2xl font-black text-slate-900 dark:text-white leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                <Link
                  to={item.to}
                  className="mt-8 inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700"
                >
                  {item.action}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Spotlight */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Faculty Spotlight</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl mt-3 font-medium">
                Meet educators who turn curiosity into capability through research-led, industry-aware teaching.
              </p>
            </div>
            <Link to="/faculty" className="inline-flex items-center gap-2 rounded border border-slate-300 dark:border-slate-700 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              View All Faculty
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: 'Dr. Sarah Johnson', role: 'Professor of CS', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
              { name: 'Prof. Michael Chen', role: 'Associate Prof of Business', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
              { name: 'Dr. Emily Brown', role: 'Head of Engineering', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
              { name: 'Dr. David Wilson', role: 'Assistant Prof of Arts', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' }
            ].map((member, i) => (
              <motion.div
                key={member.name}
                {...fadeInUp}
                transition={{ delay: i * 0.08 }}
                className="rounded overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-72 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-5">
                  <h4 className="text-lg font-black text-slate-900 dark:text-white">{member.name}</h4>
                  <p className="text-[10px] mt-2 font-black uppercase tracking-widest text-blue-600">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Voices */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Student Voices</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
              Real experiences from students and alumni who built momentum here.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.name}
                {...fadeInUp}
                transition={{ delay: index * 0.08 }}
                className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7"
              >
                <blockquote className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">"{item.quote}"</blockquote>
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-sm font-black text-slate-900 dark:text-white">{item.name}</div>
                  <div className="text-[10px] mt-2 font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">{item.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Band */}
      <section className="py-20 bg-linear-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded border border-white/15 bg-white/5 p-8 md:p-10 flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
            <div className="space-y-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-200">Take The Next Step</div>
              <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">Build Your Future With Excelia</h2>
              <p className="text-slate-200 max-w-2xl font-medium">
                Explore programs, compare pathways, and get personal guidance from our admissions advisors.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded bg-amber-300 text-slate-950 px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-amber-200 transition-colors"
              >
                Start Application
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded border border-white/35 text-white px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-white/15 transition-colors"
              >
                Book Campus Tour
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-linear-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">STAY CONNECTED WITH EXCELIA</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Get the latest updates on university milestones, research breakthroughs, and institutional achievements.
            Follow our story and be part of the Excelia legacy as it grows.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              required
              className="grow px-6 py-3 rounded bg-white dark:bg-slate-800 dark:text-white dark:border-slate-700 border-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-500 outline-none font-medium text-sm"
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
