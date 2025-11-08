import React from 'react';

const projects = [
  {
    title: 'E-Commerce',
    description: [
      'Architected a full-stack e-commerce platform using the MERN stack, featuring a responsive user interface with dynamic product filtering, intuitive cart management, and a secure checkout process. ',
      'Engineered a secure RESTful API with role-based access control (RBAC) to power a comprehensive admin dashboard for streamlined inventory and order management. Tech Stack: React, Node.js, Express.js, MongoDB. ',

    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'REST API'],
    link: 'https://github.com/bhagyamk9945/E-Commerce',
  },
  {
    title: 'Book-Store',
    description: [
      'Engineered a full-stack Book Store application using the MERN stack, implementing secure user authentication and seamless CRUD operations for managing books and orders.  ',
      'Designed a responsive, modern UI with role-based dashboards and advanced category filtering to deliver an optimal and personalized browsing experience across all devices. Tech Stack: MongoDB, Express.js, React.js, Node.js. ',
    
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://github.com/bhagyamk9945/Book-Store',
  },
];

function Projects() {
  return (
    <section id="projects" className="w-full py-20 px-4 bg-transparent flex justify-center">
      <div className="w-full max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-[#6366f1] via-[#06b6d4] to-[#22d3ee] bg-clip-text text-transparent drop-shadow-lg">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-white/90 border border-indigo-400 rounded-3xl shadow-2xl p-8 flex flex-col gap-5 backdrop-blur-xl hover:scale-[1.04] hover:shadow-indigo-400/40 transition-transform duration-300 relative group animate-fade-in"
              style={{ boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.17)' }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl text-indigo-400">🚀</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-indigo-700 group-hover:text-emerald-600 transition-colors duration-300 font-[Poppins]">
                  {project.title}
                </h3>
              </div>
              <ul className="list-disc list-inside text-slate-800 text-base mb-3 pl-2 space-y-2 font-[Poppins]">
                {project.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-gradient-to-r from-indigo-400 to-emerald-400 text-white px-3 py-1 rounded-lg text-xs font-semibold shadow hover:from-pink-400 hover:to-violet-400 transition-colors duration-300 font-[Poppins]">
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold text-white bg-gradient-to-r from-indigo-400 to-emerald-400 px-4 py-2 rounded-full shadow hover:from-pink-400 hover:to-violet-400 transition-colors duration-200 mt-2 flex items-center gap-2 w-max animate-bounce-on-hover font-[Poppins]"
              >
                View on GitHub
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.263.82-.582 0-.288-.012-1.243-.018-2.25-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.606-2.665-.304-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.399 3-.404 1.02.005 2.04.137 3 .404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.803 5.624-5.475 5.92.43.37.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.699.825.58C20.565 21.796 24 17.297 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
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
        @keyframes bounce-on-hover {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .group:hover .animate-bounce-on-hover {
          animation: bounce-on-hover 0.6s;
        }
      `}</style>
    </section>
  );
}

export default Projects;
