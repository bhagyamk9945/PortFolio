import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="w-full bg-white/90 border-t-4 border-indigo-400 text-slate-800 text-center py-8 mt-8 backdrop-blur-xl shadow-2xl relative font-[Poppins]">
      <div className="flex flex-col items-center justify-center max-w-6xl mx-auto px-6 gap-4">
        <div className="flex gap-8 justify-center mb-2">
          <a href="https://github.com/bhagyamk9945" target="_blank" rel="noopener noreferrer" className="text-indigo-700 hover:text-emerald-500 text-3xl transition-transform transform hover:scale-125 duration-200 animate-fade-in"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/bhagyashree-mallikarjun-kamatagi-61704831a/" target="_blank" rel="noopener noreferrer" className="text-indigo-700 hover:text-emerald-500 text-3xl transition-transform transform hover:scale-125 duration-200 animate-fade-in"><FaLinkedin /></a>
          <a href="mailto:bhagyashreemallikarjunkamatagi@gmail.com" className="text-indigo-700 hover:text-emerald-500 text-3xl transition-transform transform hover:scale-125 duration-200 animate-fade-in"><FaEnvelope /></a>
        </div>
        <p className="text-base font-semibold tracking-wide animate-fade-in">&copy; {new Date().getFullYear()} Bhagyashree Mallikarjun Kamatagi. All rights reserved.</p>
      </div>
      <style>{`
        .border-t-indigo-400 {
          border-top: 4px solid #818cf8;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </footer>
  );
}

export default Footer;
