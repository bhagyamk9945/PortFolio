import React from 'react';

function About() {
  return (
    <section id="about" className="w-full min-h-[70vh] flex flex-col items-center justify-center gap-6 px-2 py-16 bg-transparent relative overflow-hidden">
      {/* Animated Blob Background */}
      <svg className="absolute left-[-10%] top-[-20%] w-[400px] h-[400px] opacity-20 blur-2xl animate-blob-move z-0" viewBox="0 0 600 600">
        <g transform="translate(300,300)">
          <path d="M120,-144.6C154.2,-120.2,180.2,-77.7,181.2,-37.7C182.2,2.3,158.2,40,129.2,70.2C100.2,100.4,66.2,123.1,28.2,139.2C-9.8,155.3,-51.8,164.8,-87.2,149.2C-122.6,133.6,-151.4,92.9,-157.2,51.2C-163,9.5,-145.8,-33.2,-120.2,-62.2C-94.6,-91.2,-60.6,-106.5,-23.2,-120.2C14.2,-133.9,57.2,-146.9,120,-144.6Z" fill="#a78bfa" />
        </g>
      </svg>
      
      {/* Profile Image Centered */}
      <div className="flex flex-col items-center z-10">
        <div className="backdrop-blur-xl bg-white/90 border-4 border-indigo-400 rounded-3xl shadow-2xl p-4 md:p-6 flex flex-col items-center animate-about-fade-in">
          <img
            src="/profile.png"
            alt="Bhagyashree M K"
            className="w-56 h-56 md:w-60 md:h-60 object-contain rounded-2xl shadow-2xl border-4 border-emerald-400 bg-gray-900 mb-2 animate-glow"
          />
        </div>
      </div>
      
      {/* About Text Centered */}
      <div className="max-w-2xl z-10 flex flex-col items-center">
        <div className="backdrop-blur-xl bg-white/90 border-4 border-indigo-400 rounded-3xl shadow-2xl p-6 md:p-10 animate-about-fade-in w-full text-center">
          <h3 className="text-indigo-700 text-2xl font-bold mb-4 md:mb-6 uppercase tracking-widest font-[Poppins]">About Me</h3>
          <p className="text-slate-800 text-lg md:text-xl leading-relaxed font-medium font-[Poppins]">
            <span className="font-bold text-indigo-700">Motivated</span> and <span className="font-bold text-emerald-600">detail-oriented</span> aspiring <span className="font-bold text-pink-600">Full Stack Developer</span> with a strong foundation in full-stack development and database management.<br/><br/>
            Currently pursuing a <span className="font-bold text-indigo-700">Master of Computer Applications</span> at <span className="font-bold text-indigo-700">RajaRajeswari College of Engineering, Bangalore</span>.<br/><br/>
            Proficient in building dynamic web applications using <span className="font-bold text-emerald-600">JavaScript, React, Node.js, and SQL</span>. Passionate about solving real-world problems, contributing to tech communities, and continuously learning new tools and frameworks to stay ahead in the industry.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes about-fade-in {
          from { opacity: 0; transform: scale(0.95) translateY(40px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-about-fade-in {
          animation: about-fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 32px 8px #a78bfa44; }
          50% { box-shadow: 0 0 48px 16px #34d39966; }
        }
        .animate-glow {
          animation: glow 2.5s ease-in-out infinite;
        }
        @keyframes blob-move {
          0%, 100% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.1) translate(30px, 20px); }
        }
        .animate-blob-move {
          animation: blob-move 14s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default About;
