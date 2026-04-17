import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

export default function Projects() {
  const projectList = [
    {
      title: "Coding Challenge 1",
      description: "A deep dive into Java fundamentals and logic structures built during the first phase of my technical training.",
      tech: ["Java", "Logic"],
      link: "https://github.com/Anuna-code/coding-challenge-1",
      icon: <FaIcons.FaJava className="text-4xl text-blue-600" />
    },
    {
      title: "Portfolio Website",
      description: "My personal professional portfolio built with Next.js and Tailwind CSS, focusing on clean design and responsiveness.",
      tech: ["Next.js", "Tailwind"],
      link: "https://github.com/Anuna-code/portfolio",
      icon: <SiIcons.SiNextdotjs className="text-4xl text-black" />
    },
    {
      title: "Web Development Basics",
      description: "An exploration of semantic HTML and modern CSS layouts to create accessible user interfaces.",
      tech: ["HTML", "CSS"],
      link: "https://github.com/Anuna-code/web-basics",
      icon: <FaIcons.FaHtml5 className="text-4xl text-orange-500" />
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-24">
      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        
        <header className="max-w-2xl mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Things I’ve made.</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            I’ve worked on a variety of little projects over the years, but these are the ones 
            that best showcase my growth as a developer and my commitment to clean, 
            functional code.
          </p>
        </header>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectList.map((project, index) => (
            <div key={index} className="group relative bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col items-start">
              
              {/* Project Icon Header */}
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {project.icon}
              </div>

              <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h2>
              
              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tech Badges */}
              <div className="flex gap-2 mb-6">
                {project.tech.map((tag, tIndex) => (
                  <span key={tIndex} className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-2 py-1 rounded border border-indigo-100">
                    {tag}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-indigo-500 transition-colors"
              >
                <FaIcons.FaLink className="text-slate-400" />
                View on GitHub
              </a>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}