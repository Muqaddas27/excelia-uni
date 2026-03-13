import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, CreditCard, Calendar, CheckCircle, ArrowRight, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { jsPDF } from 'jspdf';
import PageHero from '../components/PageHero';

export default function Admissions() {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const handleDownloadFeeStructure = () => {
    const doc = new jsPDF();
    const issuedOn = new Date().toLocaleDateString();

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text('Excelia University', 20, 25);
    doc.setFontSize(14);
    doc.text('Fee Structure 2026', 20, 35);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(`Issued on: ${issuedOn}`, 20, 45);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('Tuition Bands', 20, 60);
    doc.setFont('helvetica', 'normal');
    doc.text('- Undergraduate (Per Year): $25,000 - $35,000', 20, 70);
    doc.text('- Postgraduate (Per Year): $30,000 - $45,000', 20, 78);

    doc.setFont('helvetica', 'bold');
    doc.text('Notes', 20, 95);
    doc.setFont('helvetica', 'normal');
    doc.text('- Fees vary by department and program.', 20, 105);
    doc.text('- Scholarships and financial aid are available for eligible students.', 20, 113);
    doc.text('- Contact admissions@excelia.edu for program-specific details.', 20, 121);

    doc.save('excelia-fee-structure-2026.pdf');
  };

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = newsletterEmail.trim();
    if (!normalizedEmail) {
      return;
    }

    const subject = encodeURIComponent('Admissions Update Subscription');
    const body = encodeURIComponent(
      `Hello Admissions Team,\n\nPlease subscribe this email for admissions updates:\n${normalizedEmail}\n\nThank you.`
    );

    window.location.href = `mailto:admissions@excelia.edu?subject=${subject}&body=${body}`;
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-20">
      <PageHero
        badge="Admissions 2026"
        title="Admissions"
        description="Start your journey with us. Everything you need to know about joining Excelia University."
        backgroundImage="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=2200"
        ctaLabel="Request Information"
        ctaTo="/contact"
        secondaryLabel="Explore Programs"
        secondaryTo="/departments"
      />

      {/* Admission Process */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full">
            The Journey
          </div>
          <h2 className="section-title">Application Process</h2>
          <p className="section-subtitle">Follow these simple steps to apply for your desired program.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Choose Program', desc: 'Explore our departments and select the course that fits your goals.', color: 'from-blue-500 to-blue-600' },
            { step: '02', title: 'Check Eligibility', desc: 'Review the academic and language requirements for your program.', color: 'from-indigo-500 to-indigo-600' },
            { step: '03', title: 'Submit Application', desc: 'Fill out the online application form and upload required documents.', color: 'from-purple-500 to-purple-600' },
            { step: '04', title: 'Interview & Offer', desc: 'Successful candidates will be invited for an interview and receive an offer.', color: 'from-emerald-500 to-emerald-600' }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative p-10 card space-y-6 group hover:-translate-y-2 border-b-4 border-b-transparent hover:border-b-blue-500 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center font-black text-xl shadow-lg`}>
                {item.step}
              </div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">{item.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium text-sm">{item.desc}</p>
              {i < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="h-6 w-6 text-slate-200 dark:text-slate-800" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Admission Timeline */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 md:p-10 space-y-10">
          <div className="space-y-4 text-center">
            <div className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-[10px] font-black uppercase tracking-widest rounded-full">
              Timeline 2026
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Plan Your Admission Journey</h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium max-w-3xl mx-auto">
              Use this schedule to submit confidently and avoid last-minute stress.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: 'Jan - Mar', title: 'Research Programs', detail: 'Compare curriculum, outcomes, and eligibility requirements.' },
              { label: 'Apr - May', title: 'Prepare Documents', detail: 'Transcripts, SOP, references, and language score reports.' },
              { label: 'Jun - Jul', title: 'Submit Application', detail: 'Complete online form and track your status portal updates.' },
              { label: 'Aug - Sep', title: 'Finalize Enrollment', detail: 'Offer acceptance, tuition planning, and orientation onboarding.' }
            ].map((item) => (
              <div key={item.title} className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 space-y-3">
                <div className="text-[10px] font-black uppercase tracking-widest text-blue-600">{item.label}</div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white leading-tight">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Documents */}
      <section className="bg-slate-100 dark:bg-slate-900/50 py-24">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-12 space-y-10"
          >
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Required Documents</h3>
            </div>
            <ul className="space-y-5">
              {[
                'Completed online application form',
                'Official high school/college transcripts',
                'Statement of Purpose (SOP)',
                'Letters of Recommendation (LOR)',
                'Proof of English proficiency (TOEFL/IELTS)',
                'Copy of valid passport/ID'
              ].map((doc, i) => (
                <li key={i} className="flex items-center space-x-4 text-slate-700 dark:text-slate-300 font-medium">
                  <div className="p-1 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-12 space-y-10"
          >
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-xl">
                <CreditCard className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Tuition & Fees</h3>
            </div>
            <div className="space-y-8">
              <div className="flex justify-between items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-400 font-bold">Undergraduate (Per Year)</span>
                <span className="text-2xl font-black text-blue-600">$25,000 - $35,000</span>
              </div>
              <div className="flex justify-between items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                <span className="text-slate-600 dark:text-slate-400 font-bold">Postgraduate (Per Year)</span>
                <span className="text-2xl font-black text-blue-600">$30,000 - $45,000</span>
              </div>
              <p className="text-sm text-slate-400 italic font-medium">
                * Fees vary by department and program. Financial aid and scholarships are available for eligible students.
              </p>
              <button type="button" onClick={handleDownloadFeeStructure} className="btn-primary w-full">
                DOWNLOAD FEE STRUCTURE (PDF)
              </button>
            </div>
          </motion.div>
        </div>
      </section>

    

      {/* Scholarships Section - New */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-600 to-blue-500 rounded-xl blur-2xl opacity-20 dark:opacity-40"></div>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
              alt="Scholarships"
              className="relative rounded-xl shadow-2xl border-4 border-white dark:border-slate-800"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full">
                Financial Aid
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight uppercase tracking-tighter">
                INVESTING IN <span className="text-emerald-600">YOUR</span> POTENTIAL
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium text-lg">
                We believe that financial constraints should never stand in the way of a world-class education. Excelia offers a variety of merit-based and need-based scholarships.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Merit Excellence Award', desc: 'Up to 100% tuition waiver for top academic performers.' },
                { title: 'Global Diversity Grant', desc: 'Supporting students from underrepresented regions.' },
                { title: 'Innovation & Leadership Scholarship', desc: 'For students with exceptional extracurricular achievements.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="mt-1 p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <Award className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - New */}
      <section className="bg-slate-50 dark:bg-slate-950 py-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Got questions? We've got answers.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "When is the application deadline?", a: "For Fall 2026, the regular deadline is June 15, 2026. Early action deadlines vary by program." },
              { q: "What is the minimum GPA requirement?", a: "While it varies by department, a minimum GPA of 3.0 on a 4.0 scale is generally expected for undergraduate programs." },
              { q: "Do you offer online programs?", a: "Yes, we offer several fully online and hybrid programs in Business, Data Science, and Education." },
              { q: "How do I apply for a scholarship?", a: "Most scholarships are automatically considered during the application process. Some specific grants may require a separate essay." }
            ].map((faq, i) => (
              <div key={i} className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">{faq.q}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Newsletter */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-900/40 dark:to-slate-900/40 py-12">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6 py-4">
          <h2 className="text-3xl font-black text-white dark:text-blue-300">GET ADMISSIONS UPDATES</h2>
          <p className="text-base text-blue-50 dark:text-slate-300 leading-relaxed font-medium">
            Stay informed about application deadlines, open days, scholarship announcements, and admission tips.
            Never miss a critical date — subscribe now and plan your path to Excelia with confidence.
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
