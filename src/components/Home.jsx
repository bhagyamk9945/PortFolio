import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';

function CodeBlockCard() {
  return (
    <div className="w-full max-w-md bg-gradient-to-br from-[#232946] to-[#18192b] border border-blue-400/40 rounded-2xl shadow-2xl p-8 font-mono text-left relative overflow-hidden backdrop-blur-md">
      <div className="flex gap-2 mb-4">
        <span className="w-3 h-3 rounded-full bg-red-400 inline-block" />
        <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />
        <span className="w-3 h-3 rounded-full bg-green-400 inline-block" />
      </div>
      <div className="text-white text-base leading-relaxed">
        <div>
          <span className="text-pink-400">Full Name:</span> <span className="text-blue-300">Bhagyashree Mallikarjun Kamatagi</span>
        </div>
        <div>
          <span className="text-pink-400">Role:</span> <span className="text-blue-300">Full Stack Developer</span>
        </div>
        <div>
          <span className="text-pink-400">Skills:</span>
          <ul className="ml-4 list-disc text-green-300">
            <li>React.js</li>
            <li>Node.js</li>
            <li>Express.js</li>
            <li>MongoDB</li>
            <li>JavaScript</li>
            <li>Java</li>
            <li>SQL</li>
          </ul>
        </div>
        <div>
          <span className="text-pink-400">Traits:</span>
          <span className="text-blue-300"> Hard Worker, Quick Learner, Problem Solver</span>
        </div>
        <div>
          <span className="text-pink-400">Available for Hire:</span> <span className="text-green-400">Yes</span>
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-[90vh] pt-24 pb-12 overflow-hidden bg-gradient-to-br from-[#18192b] via-[#232946] to-[#0f766e]"
    >
      {/* Animated Blob Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <svg
          className="absolute left-[-10%] top-[-10%] w-[500px] h-[500px] opacity-30 blur-2xl animate-blob-move"
          viewBox="0 0 600 600"
        >
          <g transform="translate(300,300)">
            <path
              d="M120,-144.6C154.2,-120.2,180.2,-77.7,181.2,-37.7C182.2,2.3,158.2,40,129.2,70.2C100.2,100.4,66.2,123.1,28.2,139.2C-9.8,155.3,-51.8,164.8,-87.2,149.2C-122.6,133.6,-151.4,92.9,-157.2,51.2C-163,9.5,-145.8,-33.2,-120.2,-62.2C-94.6,-91.2,-60.6,-106.5,-23.2,-120.2C14.2,-133.9,57.2,-146.9,120,-144.6Z"
              fill="#a78bfa"
            />
          </g>
        </svg>
        <svg
          className="absolute right-[-10%] bottom-[-10%] w-[400px] h-[400px] opacity-20 blur-3xl animate-blob-move2"
          viewBox="0 0 600 600"
        >
          <g transform="translate(300,300)">
            <path
              d="M120,-144.6C154.2,-120.2,180.2,-77.7,181.2,-37.7C182.2,2.3,158.2,40,129.2,70.2C100.2,100.4,66.2,123.1,28.2,139.2C-9.8,155.3,-51.8,164.8,-87.2,149.2C-122.6,133.6,-151.4,92.9,-157.2,51.2C-163,9.5,-145.8,-33.2,-120.2,-62.2C-94.6,-91.2,-60.6,-106.5,-23.2,-120.2C14.2,-133.9,57.2,-146.9,120,-144.6Z"
              fill="#34d399"
            />
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="w-11/12 md:w-10/12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        {/* Left: Profile Card */}
        <div className="flex-1 flex flex-col items-center md:items-start justify-center max-w-xl gap-8">
          <div className="relative w-full flex flex-col items-center md:items-start">
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-400 to-blue-400 text-white px-4 py-1 rounded-full shadow-lg font-bold text-xs animate-bounce z-10">
              Open to Work
            </div>
            <div className="backdrop-blur-xl bg-white/10 border border-blue-400/30 rounded-3xl shadow-2xl p-8 w-full flex flex-col items-center md:items-start">
              <img
                src="/profile.png"
                alt="Bhagyashree Mallikarjun Kamatagi"
                className="w-48 h-48 md:w-52 md:h-52 object-contain rounded-full border-4 border-blue-400 shadow-2xl mb-4 animate-glow"
                style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)' }}
              />
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-2 text-center md:text-left font-[Poppins]">
                <span className="block text-white">Hello,</span>
                <span className="block">
                  <span className="text-pink-400 font-extrabold">Bhagyashree Mallikarjun Kamatagi</span>
                </span>
                <span className="block text-2xl md:text-3xl mt-2 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent font-extrabold animate-typewriter">
                  Aspiring Full Stack Developer
                </span>
              </h1>
              <p className="text-lg text-blue-200 font-medium mb-4 text-center md:text-left">
                I build modern, scalable web applications and love solving real-world problems with code.
              </p>
              <div className="flex gap-6 mt-2 mb-4 justify-center md:justify-start">
                <a
                  href="https://github.com/bhagyamk9945"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-white text-3xl transition-transform transform hover:scale-125 duration-200"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/bhagyashree-mallikarjun-kamatagi-61704831a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-white text-3xl transition-transform transform hover:scale-125 duration-200"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="mailto:bhagyashreemallikarjunkamatagi@gmail.com"
                  className="text-pink-400 hover:text-white text-3xl transition-transform transform hover:scale-125 duration-200"
                >
                  <FaEnvelope />
                </a>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center md:justify-start">
                <a
                  href="#contact"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-bold shadow-lg hover:from-pink-400 hover:to-emerald-400 transition flex items-center gap-2 text-base justify-center"
                >
                  CONTACT ME <FaEnvelope />
                </a>
                <a
                  href="/BHAGYA RESUME 2.pdf"
                  download="BHAGYA RESUME 2.pdf"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg hover:from-emerald-400 hover:to-cyan-500 transition flex items-center gap-2 text-base justify-center"
                >
                  DOWNLOAD RESUME <FaDownload />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Developer Code Card */}
        <div className="flex-1 flex justify-center items-center w-full mt-10 md:mt-0 animate-fade-in">
          <CodeBlockCard />
        </div>
      </div>

      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 10s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1);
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
          animation: blob-move 12s ease-in-out infinite;
        }
        @keyframes blob-move2 {
          0%, 100% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.08) translate(-20px, -30px); }
        }
        .animate-blob-move2 {
          animation: blob-move2 14s ease-in-out infinite;
        }
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        .animate-typewriter {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid #34d399;
          width: 0;
          animation: typewriter 2.5s steps(30, end) 0.5s 1 normal both;
        }
      `}</style>
    </section>
  );
}

export default Home;
