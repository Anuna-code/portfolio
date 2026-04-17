import Image from 'next/image';
import * as FaIcons from 'react-icons/fa';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-24">
      <main className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        
        {/* TOP SECTION: STORY & PHOTO */}
        <div className="flex flex-col md:flex-row gap-16 items-start mb-24">
          {/* Left: Story */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-slate-900 mb-8 border-b-4 border-indigo-500 inline-block">
              About Me
            </h1>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                My name is Ann, and I am a software developer driven by the intersection of 
                technology and human connection. I believe that the best code isn't just 
                functional—it's empathetic. It anticipates the user's needs and solves 
                real-world problems with elegance.
              </p>
              <p>
                Currently, I am honing my skills in <strong>Java and JavaScript</strong>, 
                focusing on creating accessible web solutions. My technical journey is 
                complemented by a background in collaborative environments, where I've 
                learned that clear communication is just as vital as a bug-free script.
              </p>
              <p>
                When I'm not coding, I'm likely exploring new industry insights or 
                brainstorming ways to make technology feel more approachable for everyone. 
                I strive to be a lifelong learner who contributes meaningfully to every 
                team I join.
              </p>
            </div>
          </div>

          {/* Right: Personal Image */}
          <div className="w-full md:w-80 h-96 relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white -rotate-2">
            <Image 
              src="/profile.jpg" 
              alt="Ann"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* BOTTOM SECTION: EDUCATION & GOALS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Education Box */}
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <FaIcons.FaGraduationCap className="text-indigo-500" />
              Education
            </h2>
            <div className="border-l-2 border-indigo-100 pl-6 space-y-4">
              <div>
                <h3 className="font-bold text-slate-800">Ensign College</h3>
                <p className="text-sm text-slate-500 italic">Software Development Major</p>
                <p className="text-sm text-slate-600 mt-2">
                  Focusing on full-stack development, database management, and UI/UX principles.
                </p>
              </div>
            </div>
          </div>

          {/* Goals Box */}
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <FaIcons.FaRocket className="text-indigo-500" />
              My Goals
            </h2>
            <ul className="space-y-4 text-slate-600 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✔</span> 
                Master modern frontend frameworks like React and Next.js.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✔</span> 
                Contribute to open-source projects that improve accessibility.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✔</span> 
                Build technical solutions that empower small businesses.
              </li>
            </ul>
          </div>
        </div>

      </main>
    </div>
  );
}