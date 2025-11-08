import React from 'react';
// import { FaBriefcase } from 'react-icons/fa';

const experience = [
  {
    role: 'Placement Co-ordinator',
    organization: 'RajaRajeswari College of Engineering',
    period: '01/2024 – 01/2026, Bangalore',
    department: 'MCA Department',
    details: [
      'Organized and contributed to tech events/workshops.'
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="w-full py-20 px-4 bg-gradient-to-br from-[#18192b] via-[#232946] to-[#0f766e] flex justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-[#6366f1] via-[#06b6d4] to-[#22d3ee] bg-clip-text text-transparent drop-shadow-lg font-[Poppins]">Experience</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white/10 border border-indigo-400 rounded-3xl shadow-2xl p-8 flex flex-col gap-6 backdrop-blur-xl transition-transform duration-300 hover:scale-105 hover:shadow-indigo-400/40 font-[Poppins] animate-experience-fade-in"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl text-indigo-400">💼</span>
                <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-500 via-emerald-400 to-pink-400 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-violet-400 transition-colors duration-300">
                  {exp.role}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 text-white px-4 py-1 rounded-full text-xs font-semibold shadow font-[Poppins]">{exp.period}</span>
                <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 text-white px-4 py-1 rounded-full text-xs font-semibold shadow font-[Poppins]">{exp.organization}</span>
                <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 text-white px-4 py-1 rounded-full text-xs font-semibold shadow font-[Poppins]">{exp.department}</span>
              </div>
              <ul className="list-disc list-inside text-white text-base mb-3 pl-2 space-y-2 font-[Poppins]">
                {exp.details.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes experience-fade-in {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-experience-fade-in {
          animation: experience-fade-in 1s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
      `}</style>
    </section>
  );
}

export default Experience; 