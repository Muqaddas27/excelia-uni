import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, BookOpen, Award, Calendar, GraduationCap, Trophy, Building2 } from 'lucide-react';
import { departments, events } from '../data/collegeData';
import { motion } from 'motion/react';
import PageHero from '../components/PageHero';

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Home Page Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for campus updates:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <PageHero
        badge="Admissions Open For Fall 2026"
        title="Future-Focused University Experience Starts Here"
        description="Study in a dynamic campus environment where academic excellence meets real-world practice. Excelia helps you build strong skills, global networks, and a career-ready profile from day one."
        backgroundImage="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Apply Now"
        ctaTo="/admissions"
        secondaryLabel="Explore Programs"
        secondaryTo="/departments"
      />

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-5 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6 md:mb-8">
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Excelia By The Numbers</div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Performance You Can Trust</h3>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Measured outcomes from academics, faculty strength, and global impact.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: <GraduationCap className="h-5 w-5" />,
                value: '5,000+',
                label: 'Enrolled Students',
                desc: 'Across all programs',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-50 dark:bg-blue-900/20',
                line: 'from-blue-500/80 to-blue-300/80'
              },
              {
                icon: <Users className="h-5 w-5" />,
                value: '12+',
                label: 'Expert Faculty',
                desc: 'PhDs & industry leaders',
                color: 'text-emerald-600 dark:text-emerald-400',
                bg: 'bg-emerald-50 dark:bg-emerald-900/20',
                line: 'from-emerald-500/80 to-emerald-300/80'
              },
              {
                icon: <Building2 className="h-5 w-5" />,
                value: '5',
                label: 'Departments',
                desc: 'Spanning all disciplines',
                color: 'text-orange-600 dark:text-orange-400',
                bg: 'bg-orange-50 dark:bg-orange-900/20',
                line: 'from-orange-500/80 to-orange-300/80'
              },
              {
                icon: <Trophy className="h-5 w-5" />,
                value: '45+',
                label: 'Awards Won',
                desc: 'Global recognitions',
                color: 'text-rose-600 dark:text-rose-400',
                bg: 'bg-rose-50 dark:bg-rose-900/20',
                line: 'from-rose-500/80 to-rose-300/80'
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded border border-slate-200 dark:border-slate-700 bg-linear-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${stat.line}`}></div>
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded ${stat.bg} ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className={`text-4xl font-black tracking-tight ${stat.color}`}>{stat.value}</div>
                <div className="mt-1 text-sm font-black text-slate-900 dark:text-white">{stat.label}</div>
                <div className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - New Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
              <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded">
                Why Excelia
              </div>
              <h2 className="text-4xl font-black text-slate-900 dark:text-white leading-tight uppercase tracking-tighter">
                A HUB FOR <span className="text-blue-600">INNOVATION</span> AND GROWTH
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                We don't just teach; we inspire. Our curriculum is designed to challenge your thinking and prepare you for a rapidly changing world.
              </p>
              <div className="pt-4">
                <Link to="/about" className="btn-primary inline-flex">
                  LEARN MORE <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {[
                { 
                  icon: <BookOpen className="h-6 w-6" />, 
                  title: 'Innovative Curriculum', 
                  desc: 'Stay ahead with courses designed by industry leaders and academic experts.' 
                },
                { 
                  icon: <Users className="h-6 w-6" />, 
                  title: 'Global Networking', 
                  desc: 'Connect with alumni and partners across 50+ countries for global opportunities.' 
                },
                { 
                  icon: <Award className="h-6 w-6" />, 
                  title: 'Prestigious Rankings', 
                  desc: 'Consistently ranked among the top 5% of universities worldwide for research.' 
                },
                { 
                  icon: <CheckCircle className="h-6 w-6" />, 
                  title: 'Practical Learning', 
                  desc: 'Hands-on projects and internships are integrated into every program.' 
                }
              ].map((item, i) => (
                <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/50 transition-colors group">
                  <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3">{item.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="section-title">
              A Tradition of <span className="text-blue-600">Excellence</span> and Global Impact
            </h2>
            <p className="section-subtitle mx-0">
              Founded in 1950, Excelia University has been at the forefront of higher education for over seven decades. We provide a transformative learning experience that combines rigorous academics with practical, real-world application.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: 'World-class Faculty', desc: 'Learn from industry experts and researchers.' },
              { title: 'Global Community', desc: 'Students from over 100 countries.' },
              { title: 'Career Support', desc: '95% placement rate for our graduates.' },
              { title: 'Modern Campus', desc: 'State-of-the-art labs and facilities.' }
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3">
                <div className="mt-1 p-1 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/about" className="inline-flex items-center text-blue-600 font-black hover:underline group">
            READ OUR FULL STORY <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-linear-to-tr from-blue-600 to-emerald-500 rounded-xl blur-2xl opacity-20 dark:opacity-40"></div>
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
            alt="Students"
            className="relative rounded-xl shadow-2xl border-4 border-white dark:border-slate-800"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-xl shadow-xl hidden md:block">
            <div className="text-4xl font-black">70+</div>
            <div className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Excellence</div>
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="bg-slate-100 dark:bg-slate-900/50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded">
              Our Programs
            </div>
            <h2 className="section-title">Academic Departments</h2>
            <p className="section-subtitle">
              Choose from a wide range of undergraduate and postgraduate programs designed to prepare you for the challenges of tomorrow.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.slice(0, 3).map((dept) => (
              <motion.div 
                key={dept.id} 
                whileHover={{ y: -10 }}
                className="card group overflow-hidden flex flex-col border-t-4 border-t-blue-600"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={dept.image}
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6`}>
                    <p className="text-white text-xs font-medium leading-relaxed">{dept.description}</p>
                  </div>
                </div>
                <div className="p-8 space-y-6 grow flex flex-col">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{dept.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {dept.courses.map((course, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded border border-blue-100 dark:border-blue-800">
                        {course}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/departments"
                    className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 px-5 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                  >
                    Explore Programs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/departments"
              className="inline-flex items-center justify-center gap-2 rounded bg-linear-to-r from-blue-600 to-indigo-600 px-10 py-4 text-sm font-black uppercase tracking-[0.14em] text-white shadow-xl shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700"
            >
              View All Departments
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Career Pathways */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="space-y-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-blue-600">Career Pathways</div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Choose Your Future Track</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
                Every pathway includes internship support, portfolio-based assessment, and direct employer interactions.
              </p>
            </div>
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 rounded bg-blue-600 px-6 py-3 text-xs font-black uppercase tracking-widest text-white hover:bg-blue-700 transition-colors"
            >
              Compare Admission Routes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Tech & Data',
                detail: 'Software engineering, AI, cybersecurity, and analytics with applied lab projects.',
                stat: '88% internship placement by year 3'
              },
              {
                title: 'Business & Leadership',
                detail: 'Finance, product, entrepreneurship, and consulting tracks with live case simulations.',
                stat: '120+ hiring partners in business sectors'
              },
              {
                title: 'Design & Society',
                detail: 'Social innovation, policy, media, and communication with community impact studios.',
                stat: '70+ funded student-led impact projects'
              }
            ].map((track) => (
              <div key={track.title} className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6 space-y-3">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">{track.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{track.detail}</p>
                <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">{track.stat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Life Highlight - New Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=400" 
                  alt="Campus Life 1" 
                  className="rounded-2xl shadow-lg w-full aspect-3/4 object-cover"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=400" 
                  alt="Campus Life 2" 
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400" 
                  alt="Campus Life 3" 
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=400" 
                  alt="Campus Life 4" 
                  className="rounded-2xl shadow-lg w-full aspect-3/4 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-widest rounded">
                  Life at Excelia
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight uppercase tracking-tighter">
                  MORE THAN JUST <span className="text-purple-600">ACADEMICS</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-lg">
                  Experience a vibrant campus life filled with clubs, sports, cultural events, and lifelong friendships. At Excelia, we nurture the whole person.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: '50+ Student Clubs', color: 'text-purple-600' },
                  { label: 'Olympic Sports Hub', color: 'text-blue-600' },
                  { label: 'Annual Tech Fest', color: 'text-emerald-600' },
                  { label: 'Global Food Court', color: 'text-orange-600' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full bg-current ${item.color}`}></div>
                    <span className="font-black uppercase tracking-widest text-[10px] text-slate-500 dark:text-slate-400">{item.label}</span>
                  </div>
                ))}
              </div>
              <Link to="/gallery" className="btn-primary inline-flex">
                EXPLORE GALLERY <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News & Events */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="space-y-4">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle mx-0">Stay updated with the latest happenings at our campus.</p>
          </div>
          <Link to="/events" className="text-blue-600 font-black hover:underline flex items-center group">
            VIEW ALL EVENTS <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.slice(0, 3).map((event) => (
            <Link key={event.id} to="/events" className="space-y-6 group cursor-pointer block">
              <div className="aspect-16/10 rounded-xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-blue-600 text-xs font-black uppercase tracking-widest">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors leading-tight">{event.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">{event.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-100 dark:bg-slate-950 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">

          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-white/10 border border-blue-200 dark:border-white/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded">
              Success Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Alumni Who <span className="text-blue-600 dark:text-blue-400">Made It Big</span></h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base font-medium">Real stories from real graduates — discover how an Excelia education launched careers across the globe.</p>
          </div>

          {/* Outcome Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { value: '94%', label: 'Graduate Employment Rate' },
              { value: '50+', label: 'Countries Our Alumni Work In' },
              { value: '$72K', label: 'Average Starting Salary' },
              { value: '3 Mos', label: 'Avg. Time to First Job' },
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded p-5 text-center shadow-sm">
                <div className="text-3xl font-black text-blue-600 dark:text-blue-400">{stat.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                name: "Sarah Jenkins",
                role: "Software Engineer",
                company: "Google",
                program: "Computer Science '23",
                text: "Excelia gave me the technical depth and problem-solving mindset I needed. Within 2 months of graduation, I had three offers — I chose Google.",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
                outcome: "Hired at Google"
              },
              {
                name: "Michael Chen",
                role: "Product Manager",
                company: "Microsoft",
                program: "Business Admin '24",
                text: "The global exposure at Excelia is real. I interned in 3 countries, built a network I still rely on, and landed a product role at Microsoft straight out of uni.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
                outcome: "Promoted in 6 Months"
              },
              {
                name: "Elena Rodriguez",
                role: "Research Scientist",
                company: "WHO",
                program: "Psychology '22",
                text: "I co-authored two published papers as an undergrad. That research experience opened doors I didn't expect — including a fellowship with the WHO.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
                outcome: "WHO Fellowship"
              }
            ].map((t, i) => (
              <div key={i} className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded p-7 space-y-5 hover:border-blue-400 dark:hover:border-blue-500/40 hover:shadow-md transition-all group flex flex-col">
                {/* Stars */}
                <div className="flex text-yellow-400 gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <svg key={s} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-slate-600 dark:text-slate-300 italic leading-relaxed font-medium grow">"{t.text}"</p>
                {/* Outcome badge */}
                <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-600/20 border border-blue-200 dark:border-blue-500/30 rounded px-3 py-1.5 w-fit">
                  <div className="w-2 h-2 rounded-full bg-blue-500 dark:bg-blue-400"></div>
                  <span className="text-blue-600 dark:text-blue-300 text-[11px] font-black uppercase tracking-widest">{t.outcome}</span>
                </div>
                {/* Person */}
                <div className="flex items-center space-x-3 pt-2 border-t border-slate-100 dark:border-white/10">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-blue-200 dark:border-blue-500/50"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white">{t.name}</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-bold">{t.role} · {t.program}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-4">Join thousands of graduates who transformed their future at Excelia.</p>
            <Link to="/admissions" className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded font-black text-sm uppercase tracking-widest transition-colors">
              Start Your Journey
            </Link>
          </div>

        </div>
      </section>

     

     
   

      {/* Newsletter */}
      <section className="bg-linear-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">STAY AHEAD OF CAMPUS LIFE</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Subscribe to receive the latest news, events, and academic announcements from Excelia University.
            Be the first to know about new programs, scholarship opportunities, and campus highlights.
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
