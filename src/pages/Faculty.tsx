import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Building2, GraduationCap, Linkedin, Mail, Search, Users } from 'lucide-react';
import { faculty } from '../data/collegeData';
import PageHero from '../components/PageHero';

const FALLBACK_FACULTY_IMAGE = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400';

export default function Faculty() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDepartment, setActiveDepartment] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) return;
    const subject = encodeURIComponent('Faculty Network Newsletter Subscription');
    const body = encodeURIComponent(
      `Hello Excelia Team,\n\nPlease subscribe this email for faculty and research updates:\n${normalizedEmail}\n\nThank you.`
    );
    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  const departmentOptions = useMemo(
    () => ['All', ...new Set(faculty.map((member) => member.department))],
    []
  );

  const filteredFaculty = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase().trim();

    return faculty.filter((member) => {
      const matchesDepartment =
        activeDepartment === 'All' || member.department === activeDepartment;
      const matchesSearch =
        normalizedSearch.length === 0
        || member.name.toLowerCase().includes(normalizedSearch)
        || member.position.toLowerCase().includes(normalizedSearch)
        || member.qualification.toLowerCase().includes(normalizedSearch);

      return matchesDepartment && matchesSearch;
    });
  }, [activeDepartment, searchTerm]);

  const facultyStats = [
    { label: 'Faculty Members', value: `${faculty.length}+`, icon: Users },
    { label: 'Departments', value: `${departmentOptions.length - 1}`, icon: Building2 },
    {
      label: 'PhD Qualified',
      value: `${faculty.filter((member) => member.qualification.includes('Ph.D')).length}+`,
      icon: Award,
    },
    {
      label: 'Professors',
      value: `${faculty.filter((member) => member.position.includes('Professor')).length}+`,
      icon: GraduationCap,
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHero
        badge="Meet Our Experts"
        title="Our Faculty"
        description="Learn with accomplished professors, researchers, and mentors dedicated to helping you grow academically and professionally."
        backgroundImage="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&q=80&w=2200"
        centered
        ctaLabel="Contact Admissions"
        ctaTo="/contact"
        secondaryLabel="Explore Departments"
        secondaryTo="/departments"
      />

      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {facultyStats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-lg"
              >
                <Icon className="h-5 w-5 text-blue-600" />
                <div className="mt-4 text-3xl font-black text-slate-900 dark:text-white">{item.value}</div>
                <div className="text-[10px] mt-1 font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pt-14">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              Faculty Directory
            </h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              Find faculty by department, expertise, or designation.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_auto] gap-4 items-start">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name, position, or qualification"
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded bg-blue-600 text-white px-5 py-3 text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
            >
              Contact Faculty Office
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {departmentOptions.map((department) => (
              <button
                key={department}
                onClick={() => setActiveDepartment(department)}
                className={`px-4 py-2 rounded text-[11px] font-black uppercase tracking-widest transition-colors ${
                  activeDepartment === department
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {department}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        {filteredFaculty.length === 0 ? (
          <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">No faculty found</h3>
            <p className="text-slate-600 dark:text-slate-400 mt-2 font-medium">
              Try adjusting your search or selecting a different department filter.
            </p>
          </div>
        ) : null}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredFaculty.map((member) => (
            <div
              key={member.id}
              className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden group shadow-lg flex flex-col h-full"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    (event.currentTarget as HTMLImageElement).src = FALLBACK_FACULTY_IMAGE;
                  }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 to-transparent"></div>
                <div className="absolute top-4 left-4 px-3 py-2 rounded bg-white/90 text-slate-900 text-[10px] font-black uppercase tracking-widest">
                  {member.department}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-black text-white leading-tight">{member.name}</h3>
                  <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mt-1">
                    {member.position}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-4 grow flex flex-col">
                <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                  <GraduationCap className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-relaxed">{member.qualification}</span>
                </div>

                <div className="pt-4 mt-auto border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                  <a
                    href={`https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(member.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                    Search LinkedIn
                  </a>
                  <Link
                    to="/contact"
                    className="col-span-2 inline-flex items-center justify-center gap-2 rounded bg-blue-600 text-white px-3 py-2.5 text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
                  >
                    Schedule Meeting
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>



      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">JOIN OUR ACADEMIC NETWORK</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Stay updated on research publications, faculty openings, academic conferences, and collaboration opportunities.
            Connect with the minds shaping education and innovation at Excelia.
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
