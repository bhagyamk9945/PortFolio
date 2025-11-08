import React from 'react';
import { FaReact, FaNodeJs, FaJs, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiHtml5, SiCss3 } from 'react-icons/si';

const skills = [
  { name: 'CSS', icon: <SiCss3 className="text-blue-300" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-300" /> },
  { name: 'HTML', icon: <SiHtml5 className="text-orange-400" /> },
  { name: 'Java', icon: <FaJs className="text-yellow-300" /> },
  { name: 'Mongodb', icon: <SiMongodb className="text-green-500" /> },
  { name: 'React', icon: <FaReact className="text-cyan-400" /> },
  { name: 'SQL', icon: <FaDatabase className="text-blue-400" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-400" /> },
  { name: 'JavaScript', icon: <FaJs className="text-yellow-300" /> },
];

function Skills() {
  return (
    <section id="skills" className="w-full py-16 flex flex-col items-center bg-transparent overflow-x-hidden">
      <div className="flex flex-col items-center w-full">
        <h2 className="text-5xl font-extrabold tracking-widest mb-4 text-blue-800 drop-shadow-glow animate-fade-in relative z-10">Skills</h2>
        <div className="w-32 h-2 rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 to-pink-400 mb-10 animate-underline-glow"></div>
      </div>
      <div className="relative w-full max-w-7xl mx-auto overflow-x-hidden">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[...skills, ...skills].map((skill, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center bg-white/70 border border-blue-600/30 rounded-2xl shadow-xl p-6 min-w-[180px] transition-transform duration-300 hover:scale-110 hover:shadow-emerald-400/40 backdrop-blur-xl group mx-2"
            >
              <div className="text-5xl mb-4 animate-float group-hover:animate-bounce-skill">{skill.icon}</div>
              <span className="text-lg font-bold text-gray-900 font-[Poppins]">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 22s linear infinite;
        }
        @keyframes bounce-skill {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px) scale(1.1); }
        }
        .group-hover:animate-bounce-skill:hover {
          animation: bounce-skill 0.6s;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }
        .drop-shadow-glow {
          text-shadow: 0 0 16px #60a5fa, 0 0 32px #a78bfa;
        }
        .animate-underline-glow {
          box-shadow: 0 0 16px 2px #60a5fa88, 0 0 32px 4px #a78bfa44;
          animation: underline-glow 2.5s ease-in-out infinite alternate;
        }
        @keyframes underline-glow {
          from { box-shadow: 0 0 8px 2px #60a5fa88, 0 0 16px 4px #a78bfa44; }
          to { box-shadow: 0 0 24px 6px #60a5fa, 0 0 48px 12px #a78bfa; }
        }
      `}</style>
    </section>
  );
}

export default Skills; 