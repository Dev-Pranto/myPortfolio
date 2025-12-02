import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Hamim Ishthiaque. All rights reserved.
          </p>
        </div>
        <div className="flex space-x-6 text-slate-400">
          <span className="text-xs uppercase tracking-widest">Built with React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;