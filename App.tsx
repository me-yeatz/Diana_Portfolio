
import React from 'react';
import { 
  PERSONAL_INFO, 
  EDUCATION, 
  WORK_EXPERIENCE, 
  CORE_COMPETENCIES, 
  ACHIEVEMENTS, 
  PROJECTS, 
  REFERENCES 
} from './constants';
import Pill from './components/Pill';

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-4 md:p-10 lg:p-20 flex flex-col gap-12 max-w-7xl mx-auto">
      
      {/* Hero Section */}
      <section className="relative">
        <div className="flex justify-between items-start">
          <span className="text-gray-500 uppercase font-bold tracking-widest text-xs mb-4 block">Updated</span>
          <div className="bg-orange-accent text-black font-black px-4 py-1 rounded-full text-lg">2025</div>
        </div>
        <h1 className="text-huge font-black tracking-tighter uppercase select-none opacity-90">
          PORTFOLIO
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-end mt-4">
          <div className="text-left">
            <h2 className="text-gray-400 font-medium uppercase tracking-widest text-sm">Clinical & Microbiology</h2>
            <p className="text-xl md:text-2xl font-bold mt-1 uppercase">Diana Idris</p>
          </div>
          <div className="text-right mt-6 md:mt-0 max-w-xs text-gray-500 text-xs md:text-sm leading-relaxed">
            This portfolio highlights my professional journey in applied sciences, clinical care, and laboratory research.
            <br />
            <span className="block mt-2">© 2025 Portfolio. Design inspired by Minimalist Brutalism.</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-[#1a1a1a] rounded-panel p-6 md:p-12 flex flex-col md:grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-5 w-full">
            <div className="aspect-[3/4] rounded-3xl bg-[#222] overflow-hidden relative grain-overlay vignette-overlay photo-shadow border border-white/5">
                <img 
                    src="/Profile Image.jpeg" 
                    alt="Diana Binti Mohd Idris" 
                    className="w-full h-full object-cover retro-filter"
                    style={{ objectPosition: 'center center' }}
                />
                <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 z-20">
                    <div className="text-[10px] text-orange-accent font-black uppercase tracking-[0.3em]">Verified Identity</div>
                    <div className="text-white text-sm font-bold mt-1 uppercase tracking-tight">Diana Binti Mohd Idris</div>
                </div>
            </div>
        </div>
        <div className="md:col-span-7 flex flex-col gap-6">
            <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter opacity-90 leading-none">HELLO!</h2>
            <div className="text-lg md:text-2xl font-medium leading-snug text-gray-300">
                My name is <span className="text-white font-bold underline decoration-orange-accent decoration-4 underline-offset-8">{PERSONAL_INFO.name}</span>. 
                <p className="mt-6 text-base md:text-lg text-gray-400 font-normal leading-relaxed italic border-l-4 border-orange-accent pl-6 py-2">{PERSONAL_INFO.summary}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
                <Pill label={PERSONAL_INFO.email} href={`mailto:${PERSONAL_INFO.email}`} icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                }/>
                <Pill label={PERSONAL_INFO.phone} href={`tel:${PERSONAL_INFO.phone}`} icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                }/>
                <Pill label={PERSONAL_INFO.address} icon={
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                }/>
            </div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Experience - Timeline */}
        <section className="lg:col-span-1 space-y-6">
            <h3 className="text-3xl font-black border-b border-gray-800 pb-2 flex items-center gap-3">
                <span className="text-orange-accent">/</span> Experience
            </h3>
            <div className="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-800">
                {WORK_EXPERIENCE.map((exp, idx) => (
                    <div key={idx} className="pl-8 relative group">
                        <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-orange-accent bg-black group-hover:bg-orange-accent transition-colors"></div>
                        <div className="text-gray-500 text-xs font-bold mb-1">{exp.period}</div>
                        <div className="text-white font-black uppercase text-sm mb-1">{exp.role}</div>
                        <div className="text-orange-accent font-medium text-xs mb-3 italic">{exp.company}</div>
                        <ul className="text-gray-400 text-xs space-y-1">
                            {exp.tasks.map((task, tidx) => (
                                <li key={tidx} className="leading-relaxed">• {task}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>

        {/* Education & Achievements */}
        <section className="space-y-12">
            <div className="space-y-6">
                <h3 className="text-3xl font-black border-b border-gray-800 pb-2 flex items-center gap-3">
                    <span className="text-orange-accent">/</span> Education
                </h3>
                <div className="space-y-6">
                    {EDUCATION.map((edu, idx) => (
                        <div key={idx} className="group">
                            <div className="text-gray-500 text-xs font-bold">{edu.period}</div>
                            <div className="text-white font-black uppercase mt-1 leading-tight group-hover:text-orange-accent transition-colors">{edu.institution}</div>
                            <div className="text-gray-400 text-xs mt-1">{edu.degree}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-3xl font-black border-b border-gray-800 pb-2 flex items-center gap-3">
                    <span className="text-orange-accent">/</span> Awards
                </h3>
                <div className="space-y-4">
                    {ACHIEVEMENTS.map((ach, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                            <div className="mt-1">
                                <svg className="w-5 h-5 text-orange-accent" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05l-3.293 3.293a1 1 0 01-1.414 0l-3.293-3.293a1 1 0 01-.285-1.05l1.738-5.42-1.233-.616a1 1 0 01.894-1.79l1.599.8L9 4.323V3a1 1 0 011-1z" clipRule="evenodd"></path></svg>
                            </div>
                            <span className="text-gray-300 font-medium text-sm">{ach}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Competencies & Languages */}
        <section className="space-y-12">
            <div className="space-y-6">
                <h3 className="text-3xl font-black border-b border-gray-800 pb-2 flex items-center gap-3">
                    <span className="text-orange-accent">/</span> Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                    {CORE_COMPETENCIES.map((skill, idx) => (
                        <span key={idx} className="border border-gray-700 text-gray-400 text-[10px] md:text-xs uppercase font-bold px-3 py-1.5 rounded-md hover:border-orange-accent hover:text-white transition-all cursor-default">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-3xl font-black border-b border-gray-800 pb-2 flex items-center gap-3">
                    <span className="text-orange-accent">/</span> Language
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center group">
                        <span className="text-white font-bold text-sm uppercase">Malay</span>
                        <span className="text-gray-500 text-[10px] font-bold italic group-hover:text-orange-accent">Native</span>
                    </div>
                    <div className="flex justify-between items-center group">
                        <span className="text-white font-bold text-sm uppercase">English</span>
                        <span className="text-gray-500 text-[10px] font-bold italic group-hover:text-orange-accent">Advanced</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-orange-accent rounded-xl text-black flex items-center justify-between">
                <div>
                    <div className="font-black text-xl uppercase leading-none">Scanned</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-70">Resume Code</div>
                </div>
                <div className="w-16 h-16 bg-white p-1 rounded-md">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://dianaidris.portfolio" alt="QR Code" className="w-full h-full" />
                </div>
            </div>
        </section>
      </div>

      {/* Projects Section */}
      <section className="mt-12">
        <h3 className="text-3xl font-black border-b border-gray-800 pb-6 mb-8 uppercase tracking-widest text-center">Research Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
                <div key={idx} className="bg-[#151515] p-8 rounded-3xl border border-gray-800 hover:border-orange-accent transition-all group flex flex-col justify-between">
                    <div>
                        <div className="text-orange-accent font-black text-4xl mb-4">0{idx + 1}</div>
                        <h4 className="text-white text-xl font-bold uppercase mb-4 leading-snug group-hover:text-orange-accent transition-colors">{project.title}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
                    </div>
                    <div className="mt-10 flex justify-end">
                        <button className="text-orange-accent font-black text-xs uppercase flex items-center gap-2 tracking-widest">
                            View Publication
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* References Section */}
      <footer className="mt-20 pt-10 border-t border-gray-800 mb-10">
        <h3 className="text-2xl font-black uppercase mb-8 opacity-60">References</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REFERENCES.map((ref, idx) => (
                <div key={idx} className="flex flex-col gap-1 border-l-2 border-orange-accent pl-6">
                    <span className="text-white font-black text-lg">{ref.name}</span>
                    <span className="text-gray-400 text-xs italic">{ref.position}</span>
                    <a href={`tel:${ref.phone}`} className="text-orange-accent font-bold mt-2 text-sm hover:underline">{ref.phone}</a>
                </div>
            ))}
        </div>
      </footer>
    </div>
  );
};

export default App;
