import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="text-center space-y-8 max-w-lg">
        <div className="flex justify-center">
          <div className="p-4 bg-amber-300 rounded inline-block">
            <GraduationCap className="h-10 w-10 text-slate-950" />
          </div>
        </div>
        <div className="space-y-3">
          <div className="text-8xl font-black text-slate-200 dark:text-slate-800 select-none">404</div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
            Page Not Found
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            The page you are looking for does not exist or has been moved. Let's get you back on track.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded bg-amber-300 text-slate-950 px-6 py-3 text-sm font-black uppercase tracking-widest hover:bg-amber-200 transition-colors"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-6 py-3 text-sm font-black uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
