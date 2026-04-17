import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-24">
      {/* HERO SECTION */}
      <header className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Hey there, I'm Ann.
          </h1>
          <p className="text-lg leading-relaxed text-slate-600 italic">
            I view software development as more than just writing code—it's about solving 
            challenges with creativity and ensuring that technical solutions are easily 
            understood and accessible to everyone. Inspired by insights from industry 
            professionals, I strive to make technology approachable and impactful. My 
            journey focuses on strengthening my technical expertise in Java, JavaScript, 
            HTML, and CSS, while also fostering essential soft skills like teamwork and 
            effective communication.
          </p>
        </div>
        <div className="w-64 h-64 bg-slate-200 rounded-lg flex items-center justify-center shadow-inner overflow-hidden relative">
          <svg className="w-20 h-20 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      </header>

      {/* SKILLS SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-b border-slate-200">
        <h2 className="text-2xl font-bold mb-12 text-slate-900">My skills:</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <SkillCard title="Java, JavaScript" label="Programming Languages" />
          <SkillCard title="HTML, CSS" label="Web Development" />
          <SkillCard title="Git/GitHub, VSCode" label="Tools & Frameworks" />
          <SkillCard title="Collaboration, Problem-Solving" label="Other Skills" />
        </div>
      </section>

      {/* EXPERIENCE & TESTIMONIALS SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-16">
        {/* Left: Experience */}
        <div className="flex-1">
          <div className="mb-8">
            <h2 className="inline-block border border-slate-300 px-4 py-1 text-slate-700 font-medium mb-6">
              My experience:
            </h2>
            <div className="border-2 border-indigo-500 rounded-lg p-6 bg-white min-h-[200px]">
              <p className="text-lg italic text-slate-700 leading-relaxed">
                "Each project reflects not only my technical skills but also my ability to clearly 
                communicate the purpose, process, and outcomes of my work."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-12">
            <ProjectLink label="Link to my project 1" />
            <ProjectLink label="Link to my project 2" />
            <ProjectLink label="Link to my project 3" />
          </div>
        </div>

        {/* Right: Testimonials */}
        <div className="lg:w-[400px] border border-slate-200 rounded-lg p-8 bg-slate-50 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
            </div>
            <h3 className="border border-slate-300 px-3 py-1 font-medium text-slate-700">What Others Say About Me</h3>
          </div>

          <div className="space-y-6">
            <Testimonial 
              text="It was a pleasure working with Ann Baatarkhuyag. Her technical skills, especially in backend development and database management, were top-notch..." 
              author="David Kim, Technical Lead"
            />
            <Testimonial 
              text="Ann Baatarkhuyag approached every task with professionalism and a drive to learn and grow..." 
              author="Cho Li, Project Manager"
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <footer className="max-w-6xl mx-auto px-6 pt-12 border-t border-slate-200">
        <h2 className="inline-block border border-slate-300 px-4 py-1 text-slate-400 mb-12">Contact me:</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <ContactItem icon="📞" text="+1 385-526-5772" />
          <ContactItem icon="✉️" text="anndev@gmail.com" />
          <ContactItem icon="🔗" text="Link to my linked in profile" isLink />
        </div>
      </footer >
    </div>
  );
}

// Small helper components to keep the code organized
function SkillCard({ title, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full h-32 border-2 border-slate-300 rounded-[100px] flex items-center justify-center mb-6 bg-white shadow-sm text-center px-4">
        <span className="font-semibold text-slate-700">{title}</span>
      </div>
      <div className="w-full text-center border border-slate-300 bg-white py-2 rounded shadow-sm text-sm font-medium text-slate-600 uppercase tracking-tight">
        {label}
      </div>
    </div>
  );
}

function ProjectLink({ label }) {
  return (
    <div className="flex flex-col items-center group cursor-pointer">
      <span className="text-indigo-600 underline text-sm mb-4 group-hover:text-indigo-800 font-medium">{label}</span>
      <div className="w-24 h-24 text-slate-600">
        <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>
      </div>
    </div>
  );
}

function Testimonial({ text, author }) {
  return (
    <div className="border border-slate-300 p-4 rounded bg-white">
      <p className="text-xs text-slate-600 leading-relaxed italic mb-2">"{text}"</p>
      <p className="text-[10px] font-bold text-slate-800">— {author}</p>
    </div>
  );
}

function ContactItem({ icon, text, isLink }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-2xl">{icon}</span>
      <div className={`border border-slate-200 px-4 py-2 rounded bg-white text-slate-500 text-sm ${isLink ? 'text-indigo-600 underline cursor-pointer' : ''}`}>
        {text}
      </div>
    </div>
  );
}