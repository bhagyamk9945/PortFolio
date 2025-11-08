import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="w-full py-20 px-4 flex justify-center items-center bg-transparent relative">
      {/* Animated Blob Background */}
      <svg className="absolute left-[-10%] top-[-10%] w-[400px] h-[400px] opacity-20 blur-2xl animate-blob-move z-0" viewBox="0 0 600 600">
        <g transform="translate(300,300)">
          <path d="M120,-144.6C154.2,-120.2,180.2,-77.7,181.2,-37.7C182.2,2.3,158.2,40,129.2,70.2C100.2,100.4,66.2,123.1,28.2,139.2C-9.8,155.3,-51.8,164.8,-87.2,149.2C-122.6,133.6,-151.4,92.9,-157.2,51.2C-163,9.5,-145.8,-33.2,-120.2,-62.2C-94.6,-91.2,-60.6,-106.5,-23.2,-120.2C14.2,-133.9,57.2,-146.9,120,-144.6Z" fill="#a78bfa" />
        </g>
      </svg>
      <div className="w-full max-w-lg bg-white/90 border border-indigo-400 rounded-2xl shadow-2xl p-8 backdrop-blur-xl z-10 relative animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 text-indigo-700 text-center font-[Poppins]">Contact</h2>
        <div className="space-y-3 text-lg text-center mb-6">
          <p>Email: <a href="mailto:basavanth1111@gmail.com" className="text-indigo-700 hover:underline font-[Poppins]">bhagyashreemallikarjunkamatagi@gmail.com</a></p>
          <p>Phone: <span className="text-indigo-700 font-[Poppins]">+91 9945495115</span></p>
          <div className="flex gap-6 justify-center mt-2">
            <a href="https://github.com/bhagyamk9945" target="_blank" rel="noopener noreferrer" className="text-indigo-700 hover:text-emerald-500 text-2xl transition-transform transform hover:scale-125 duration-200"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/bhagyashree-mallikarjun-kamatagi-61704831a/" target="_blank" rel="noopener noreferrer" className="text-indigo-700 hover:text-emerald-500 text-2xl transition-transform transform hover:scale-125 duration-200"><FaLinkedin /></a>
            <a href="mailto:bhagyashreemallikarjunkamatagi@gmail.com" className="text-indigo-700 hover:text-emerald-500 text-2xl transition-transform transform hover:scale-125 duration-200"><FaEnvelope /></a>
          </div>
        </div>
        {submitted ? (
          <div className="text-green-600 text-center font-semibold py-4 font-[Poppins]">Thank you! Your message has been sent.</div>
        ) : (
          <form
            action="https://formsubmit.co/basavanth1111@gmail.com"
            method="POST"
            className="flex flex-col gap-4"
            onSubmit={() => setSubmitted(true)}
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="/thank-you" />
            <div className="relative">
              <input type="text" name="name" required className="peer rounded-lg px-4 py-2 bg-white/80 text-slate-800 placeholder-transparent border border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full font-[Poppins]" placeholder="Your Name" />
              <label className="absolute left-4 top-2 text-indigo-700 text-base transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-emerald-600 bg-transparent px-1 font-[Poppins]">Your Name</label>
            </div>
            <div className="relative">
              <input type="email" name="email" required className="peer rounded-lg px-4 py-2 bg-white/80 text-slate-800 placeholder-transparent border border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full font-[Poppins]" placeholder="Your Email" />
              <label className="absolute left-4 top-2 text-indigo-700 text-base transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-emerald-600 bg-transparent px-1 font-[Poppins]">Your Email</label>
            </div>
            <div className="relative">
              <textarea name="message" rows={4} required className="peer rounded-lg px-4 py-2 bg-white/80 text-slate-800 placeholder-transparent border border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full font-[Poppins]" placeholder="Your Message" />
              <label className="absolute left-4 top-2 text-indigo-700 text-base transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:-top-5 peer-focus:text-xs peer-focus:text-emerald-600 bg-transparent px-1 font-[Poppins]">Your Message</label>
            </div>
            <button type="submit" className="mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-400 to-emerald-400 text-white font-bold shadow-lg hover:from-pink-400 hover:to-violet-400 transition font-[Poppins]">Send Message</button>
          </form>
        )}
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes blob-move {
          0%, 100% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.1) translate(30px, 20px); }
        }
        .animate-blob-move {
          animation: blob-move 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default Contact;
