import React from 'react';
import { departments } from '../data/collegeData';
import { ArrowRight, BookOpen, Briefcase, CheckCircle, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import PageHero from '../components/PageHero';

export default function Departments() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const truncateText = (text: string, maxLength = 118) => {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength).trimEnd()}...`;
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.55 }
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Departments Page Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for department updates:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  const departmentHighlights = [
    { label: 'Academic Departments', value: '5', icon: BookOpen },
    { label: 'Specialized Programs', value: '40+', icon: GraduationCap },
    { label: 'Industry Partners', value: '120+', icon: Briefcase },
    { label: 'Student Clubs', value: '60+', icon: Users }
  ];

  const programPillars = [
    {
      title: 'Industry-Aligned Curriculum',
      description: 'Course structures are refreshed regularly with input from employers, researchers, and alumni in leading sectors.'
    },
    {
      title: 'Hands-On Learning',
      description: 'Labs, projects, hackathons, and internships are embedded directly in your learning pathway.'
    },
    {
      title: 'Mentorship And Guidance',
      description: 'You learn from faculty mentors who combine research excellence with practical field experience.'
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHero
        badge="Academic Excellence"
        title="Academic Departments"
        description="Choose from future-ready departments designed to build deep expertise, practical skills, and career confidence."
        backgroundImage="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Explore Admissions"
        ctaTo="/admissions"
        secondaryLabel="Talk To Advisors"
        secondaryTo="/contact"
      />

      {/* Key Metrics */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {departmentHighlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                {...fadeInUp}
                transition={{ delay: index * 0.08 }}
                className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-lg"
              >
                <Icon className="h-5 w-5 text-blue-600" />
                <div className="mt-4 text-3xl font-black text-slate-900 dark:text-white">{item.value}</div>
                <div className="text-[10px] mt-1 font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{item.label}</div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Departments Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Find Your Academic Path</h2>
          <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 text-lg font-medium">
            Every department combines rigorous academics with practical exposure so you graduate prepared for real-world challenges and opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.id}
              {...fadeInUp}
              transition={{ delay: index * 0.06 }}
              className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col h-full group shadow-lg"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800';
                  }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 to-transparent"></div>
                <div className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-widest px-3 py-2 bg-white/90 text-slate-900 rounded">
                  Department
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-black text-white leading-tight">{dept.name}</h3>
                </div>
              </div>

              <div className="p-6 space-y-5 grow flex flex-col">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">{truncateText(dept.description)}</p>
                
                <div className="space-y-4 grow">
                  <div className="flex items-center space-x-3 text-blue-600">
                    <BookOpen className="h-5 w-5" />
                    <span className="font-black text-xs uppercase tracking-widest">Featured Courses</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dept.courses.slice(0, 2).map((course, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold rounded border border-slate-200 dark:border-slate-700">
                        {course}
                      </span>
                    ))}
                    {dept.courses.length > 2 ? (
                      <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-xs font-bold rounded border border-blue-100 dark:border-blue-900/40">
                        +{dept.courses.length - 2} More
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded overflow-hidden border-2 border-slate-100 dark:border-slate-800">
                      <img 
                        src={dept.hodImage} 
                        alt={dept.hod} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Head of Dept</div>
                      <div className="text-sm font-black text-slate-900 dark:text-white">{dept.hod}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center rounded border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      Talk To Advisor
                    </Link>
                    <Link
                      to="/admissions"
                      className="inline-flex items-center justify-center rounded bg-blue-600 text-white px-4 py-2.5 text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Our Programs */}
      <section className="py-24 bg-white dark:bg-slate-950 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Why Choose Our Programs</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {programPillars.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeInUp}
                transition={{ delay: i * 0.08 }}
                className="space-y-6 p-8 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-800"
              >
                <div className="mx-auto w-10 h-10 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{item.description}</p>
                <Link to="/admissions" className="inline-flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest hover:text-blue-700 transition-colors">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Outcomes */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white uppercase">Program Outcomes</h2>
            <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 font-medium">
              Clear, career-focused outcomes that help you compare departments with confidence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { label: 'Placement Rate', value: '95%', detail: 'Graduates employed or in higher study within 6 months.' },
              { label: 'Internship Coverage', value: '90%', detail: 'Students complete at least one guided internship pathway.' },
              { label: 'Industry Projects', value: '200+', detail: 'Applied projects reviewed by external partners each year.' }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                {...fadeInUp}
                transition={{ delay: index * 0.08 }}
                className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-6"
              >
                <div className="text-[10px] font-black uppercase tracking-widest text-blue-600">{item.label}</div>
                <div className="mt-3 text-4xl font-black text-slate-900 dark:text-white">{item.value}</div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Newsletter */}
      <section className="bg-linear-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">GET PROGRAM UPDATES</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Receive updates on new courses, curriculum changes, departmental news, and academic opportunities.
            Stay informed about the programs shaping your future at Excelia University.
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
