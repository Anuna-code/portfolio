import Image from 'next/image';
// Importing real icons
import { FaJava, FaJs, FaHtml5, FaCss3Alt, FaGithub, FaLinkedin, FaPhoneAlt, FaEnvelope, FaLaptopCode } from 'react-icons/fa';
import { SiVisualstudiocode } from 'react-icons/si';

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
        
        {/* PROFILE IMAGE */}
        <div className="w-64 h-64 relative rounded-lg shadow-xl overflow-hidden border-4 border-white">
          <Image 
            src="/profile.jpg" // Make sure to upload 'profile.jpg' to your public folder!
            alt="Ann's Profile"
            fill
            className="object-cover"
            priority
          />
        </div>
      </header>

      {/* SKILLS SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-b border-slate-200">
        <h2 className="text-2xl font-bold mb-12 text-slate-900">My skills:</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <SkillCard 
            icons={<div className="flex gap-2 text-3xl text-blue-600"><FaJava /><FaJs className="text-yellow-500" /></div>} 
            title="Java, JavaScript" 
            label="Programming Languages" 
          />
          <SkillCard 
            icons={<div className="flex gap-2 text-3xl text-orange-500"><FaHtml5 /><FaCss3Alt className="text-blue-500" /></div>} 
            title="HTML, CSS" 
            label="Web Development" 
          />
          <SkillCard 
            icons={<div className="flex gap-2 text-3xl text-slate-700"><FaGithub /><SiVisualstudiocode className="text-blue-400" /></div>} 
            title="Git/GitHub, VSCode" 
            label="Tools & Frameworks" 
          />
          <SkillCard 
            icons={<div className="text-3xl text-indigo-500"><FaLaptopCode /></div>} 
            title="Collaboration, Problem-Solving" 
            label="Other Skills" 
          />
        </div>
      </section>

      {/* EXPERIENCE & TESTIMONIALS SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-16">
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
            <ProjectLink label="Project 1" href="https://github.com/your-username/project1" />
            <ProjectLink label="Project 2" href="https://github.com/your-username/project2" />
            <ProjectLink label="Project 3" href="https://github.com/your-username/project3" />
          </div>
        </div>

        <div className="lg:w-[400px] border border-slate-200 rounded-lg p-8 bg-slate-50 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
              <FaJs />
            </div>
            <h3 className="border border-slate-300 px-3 py-1 font-medium text-slate-700">What Others Say About Me</h3>
          </div>
          <div className="space-y-6">
            <Testimonial text="It was a pleasure working with Ann..." author="David Kim" />
            <Testimonial text="Ann approached every task with professionalism..." author="Cho Li" />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <footer className="max-w-6xl mx-auto px-6 pt-12 border-t border-slate-200">
        <h2 className="inline-block border border-slate-300 px-4 py-1 text-slate-400 mb-12">Contact me:</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <ContactItem icon={<FaPhoneAlt />} text="+1 385-526-5772" />
          <ContactItem icon={<FaEnvelope />} text="anndev@gmail.com" href="mailto:anndev@gmail.com" />
          <ContactItem icon={<FaLinkedin />} text="LinkedIn Profile" href="https://linkedin.com/in/your-profile" isLink />
        </div>
      </footer>
    </div>
  );
}

// COMPONENTS
function SkillCard({ icons, title, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full h-32 border-2 border-slate-300 rounded-[100px] flex flex-col items-center justify-center mb-6 bg-white shadow-sm gap-2">
        {icons}
        <span className="font-semibold text-slate-700 text-sm">{title}</span>
      </div>
      <div className="w-full text-center border border-slate-300 bg-white py-2 rounded shadow-sm text-xs font-bold text-slate-500 uppercase">
        {label}
      </div>
    </div>
  );
}

function ProjectLink({ label, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
      <span className="text-indigo-600 underline text-sm mb-4 group-hover:text-indigo-800 font-medium">Link to my {label}</span>
      <div className="w-20 h-20 text-slate-400 group-hover:text-indigo-500 transition-colors">
        <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>
      </div>
    </a>
  );
}

function Testimonial({ text, author }) {
  return (
    <div className="border border-slate-300 p-4 rounded bg-white shadow-sm">
      <p className="text-xs text-slate-600 italic mb-2">"{text}"</p>
      <p className="text-[10px] font-bold text-slate-800">— {author}</p>
    </div>
  );
}

function ContactItem({ icon, text, href, isLink }) {
  const content = (
    <div className="flex items-center gap-4 group">
      <span className="text-xl text-slate-500 group-hover:text-indigo-600">{icon}</span>
      <div className={`border border-slate-200 px-4 py-2 rounded bg-white text-slate-500 text-sm transition-all group-hover:border-indigo-300 ${isLink ? 'text-indigo-600 font-medium' : ''}`}>
        {text}
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noopener noreferrer">{content}</a> : content;
}