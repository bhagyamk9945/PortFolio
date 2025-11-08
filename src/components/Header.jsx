import React from 'react';

function Header() {
  // Enable smooth scrolling for anchor links
  React.useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-violet-400/30 shadow-lg">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="text-2xl font-extrabold text-violet-500 tracking-widest select-none">BMK</div>
        <ul className="flex gap-6 text-lg font-semibold">
          <li><a href="#home" className="text-gray-100 hover:text-violet-400 transition">Home</a></li>
          <li><a href="#about" className="text-gray-100 hover:text-violet-400 transition">About</a></li>
          <li><a href="#skills" className="text-gray-100 hover:text-violet-400 transition">Skills</a></li>
          <li><a href="#projects" className="text-gray-100 hover:text-violet-400 transition">Projects</a></li>
          <li><a href="#contact" className="text-gray-100 hover:text-violet-400 transition">Contact</a></li>
          <li><a href="#education" className="text-gray-100 hover:text-violet-400 transition">Education</a></li>

        </ul>
      </nav>
    </header>
  );
}

export default Header;
