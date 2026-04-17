import Image from 'next/image';
import * as FaIcons from 'react-icons/fa';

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
        <div className="w-64 h-64 relative rounded-lg shadow-xl overflow-hidden border-4 border-white bg-slate-200">
            <Image 
                src="/profile.jpg" 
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
            icon={<FaIcons.FaJs className="text-3xl text-yellow-500" />} 
            title="Java, JavaScript" 
            label="Programming Languages" 
          />
          <SkillCard 
            icon={<FaIcons.FaHtml5 className="text-3xl text-orange-500" />} 
            title="HTML, CSS" 
            label="Web Development" 
          />
          <SkillCard 
            icon={<FaIcons.FaGithub className="text-3xl text-slate-700" />} 
            title="Git/GitHub, VSCode" 
            label="Tools & Frameworks" 
          />
          <SkillCard 
            icon={<FaIcons.FaLaptopCode className="text-3xl text-indigo-500" />} 
            title="Collaboration, Problem-Solving" 
            label="Other Skills" 
          />
        </div>
      </section>

      {/* EXPERIENCE & TESTIMONIALS SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row gap-16 border-b border-slate-200">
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
            <ProjectLink label="Project 1" />
            <ProjectLink label="Project 2" />
            <ProjectLink label="Project 3" />
          </div>
        </div>

        <div className="lg:w-[400px] border border-slate-200 rounded-lg p-8 bg-slate-50 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
              <FaIcons.FaQuoteLeft />
            </div>
            <h3 className="border border-slate-300 px-3 py-1 font-medium text-slate-700">What Others Say</h3>
          </div>
          <div className="space-y-6">
            <Testimonial text="It was a pleasure working with Ann..." author="David Kim" />
            <Testimonial text="Ann approached every task with professionalism..." author="Cho Li" />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <footer className="max-w-6xl mx-auto px-6 pt-12">
        <h2 className="inline-block border border-slate-300 px-4 py-1 text-slate-400 mb-12">Contact me:</h2>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <ContactItem icon={<FaIcons.FaPhoneAlt />} text="+1 385-526-5772" />
          <ContactItem icon={<FaIcons.FaEnvelope />} text="anndev@gmail.com" />
          <ContactItem icon={<FaIcons.FaLinkedin />} text="LinkedIn Profile" isLink />
        </div>
      </footer>
    </div>
  );
}

function SkillCard({ icon, title, label }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-full h-32 border-2 border-slate-300 rounded-[100px] flex flex-col items-center justify-center mb-6 bg-white shadow-sm gap-2">
        {icon}
        <span className="font-semibold text-slate-700 text-sm">{title}</span>
      </div>
      <div className="w-full border border-slate-300 bg-white py-2 rounded shadow-sm text-xs font-bold text-slate-500 uppercase">
        {label}
      </div>
    </div>
  );
}

function ProjectLink({ label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-indigo-600 underline text-sm mb-4 font-medium">Link to my {label}</span>
      <div className="w-20 h-20 text-slate-400">
        <FaIcons.FaLaptop className="text-6xl" />
      </div>
    </div>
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

function ContactItem({ icon, text, isLink }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-xl text-slate-500">{icon}</span>
      <div className={`border border-slate-200 px-4 py-2 rounded bg-white text-slate-500 text-sm ${isLink ? 'text-indigo-600 font-medium' : ''}`}>
        {text}
      </div>
    </div>
  );
}