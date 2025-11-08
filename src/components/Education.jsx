import React from 'react';
// import { FaUserGraduate } from 'react-icons/fa';

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'RajRajeswari College of Engineering',
    years: '12/2024 – 09/2026, Bangalore',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Rani Channamma University',
    years: '01/2021 – 12/2024, Karnataka',
  },
];

function Education() {
  return (
    <section id="education" className="w-full py-20 px-4 bg-gradient-to-br from-[#18192b] via-[#232946] to-[#0f766e] flex justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-[#6366f1] via-[#06b6d4] to-[#22d3ee] bg-clip-text text-transparent drop-shadow-lg font-[Poppins]">Educations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white/10 border border-indigo-400 rounded-3xl shadow-2xl p-8 flex flex-col gap-6 backdrop-blur-md transition-transform duration-300 hover:scale-105 hover:shadow-indigo-400/40 font-[Poppins] animate-edu-fade-in"
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl text-indigo-400">🎓</span>
                <h3 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-indigo-500 via-emerald-400 to-pink-400 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-violet-400 transition-colors duration-300">
                  {edu.degree}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 text-white px-4 py-1 rounded-full text-xs font-semibold shadow font-[Poppins]">{edu.years}</span>
              </div>
              <p className="text-slate-100 text-base font-[Poppins]">{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes edu-fade-in {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-edu-fade-in {
          animation: edu-fade-in 1s cubic-bezier(0.4, 0, 0.2, 1) both;
        }
      `}</style>
    </section>
  );
}

export default Education; 