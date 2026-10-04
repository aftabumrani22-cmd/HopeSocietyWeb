import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const FacebookIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const LinkedInIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export const Footer = () => {
  const reduceMotion = useReducedMotion();
  return (
    <footer className="bg-blue-950 text-zinc-300 border-t border-blue-900">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeOut' }}
        className="container mx-auto px-4 md:px-6 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block focus-ring rounded-sm mb-4">
              <span className="text-3xl font-bold tracking-tight text-white">Hope Society Pakistan</span>
            </Link>
            <p className="text-blue-200 max-w-sm leading-relaxed">
              Empowering youth, fostering awareness, and building a just society based on Harmony, Opportunity, Patriotism, and Empowerment.
            </p>
          </div>

          {/* Organization */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-yellow-400">Organization</h3>
            <ul className="space-y-3">
              <li><Link to="/manifesto" className="text-blue-200 hover:text-yellow-400 transition-colors">Leadership</Link></li>
              <li><Link to="/board-of-advisors" className="text-blue-200 hover:text-yellow-400 transition-colors">Board of Advisors</Link></li>
              <li><Link to="/expert-forum" className="text-blue-200 hover:text-yellow-400 transition-colors">Expert Forum</Link></li>
              <li><Link to="/library" className="text-blue-200 hover:text-yellow-400 transition-colors">Hope Digital Library</Link></li>
            </ul>
          </div>

          {/* All Departments */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-yellow-400">All Departments</h3>
            <ul className="space-y-2">
              {[
                'Finance Club', 'Publication Club', 'Outreach Club', 'Information Club',
                'Peace League', 'Media Club', 'Writing Club', 'Poetry Club', 'Art Club', 'Music Club'
              ].map((item) => (
                <li key={item}>
                  <Link to="/departments" className="text-blue-200 hover:text-yellow-400 transition-colors focus-ring rounded-sm inline-block text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-blue-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-blue-400">
            © {new Date().getFullYear()} Hope Society Pakistan. All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-2 text-sm text-blue-200 sm:flex-row sm:gap-5">
            <a href="mailto:hopesociety92@gmail.com" className="hover:text-yellow-400">hopesociety92@gmail.com</a>
            <a href="tel:03334673015" className="hover:text-yellow-400">0333 HOPE(4673)015</a>
          </div>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/share/1DQAeYWArj/" aria-label="Facebook" className="text-blue-400 hover:text-[#1877F2] focus-ring rounded-full p-1 transition-colors">
              <FacebookIcon size={24} />
            </a>
            <a href="https://www.linkedin.com/company/hope-society-pakistan-attock-chapter/" aria-label="LinkedIn" className="text-blue-400 hover:text-[#0A66C2] focus-ring rounded-full p-1 transition-colors">
              <LinkedInIcon size={24} />
            </a>
            <a href="https://www.instagram.com/hope_society_pakistan?stkn=MWxkYWF3NG1tNWZpeQ==" aria-label="Instagram" className="text-blue-400 hover:text-[#E1306C] focus-ring rounded-full p-1 transition-colors">
              <InstagramIcon size={24} />
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
