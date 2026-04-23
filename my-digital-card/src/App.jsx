import React from 'react';
import { profileData } from './data';
import { FiCalendar, FiCloud, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

// Icon Mapper remains the same
const IconMap = {
  calendar: <FiCalendar className="text-xl" />,
  cloud: <FiCloud className="text-xl" />,
  mail: <FiMail className="text-xl" />,
  linkedin: <FiLinkedin className="text-2xl" />,
  github: <FiGithub className="text-2xl" />
};

function App() {
  const { name, role, company, bio, avatarUrl, backgroundUrl, links, socials } = profileData;

  return (
    // The main container now forces a full-screen split layout (row on desktop, column on mobile)
    <main className="flex flex-col w-screen h-screen overflow-hidden md:flex-row bg-zinc-950">
      
      {/* LEFT PANEL: Visuals & Branding */}
      <section 
        className="relative flex flex-col justify-center w-full h-[45%] md:h-full md:w-1/2 p-8 lg:p-20 bg-center bg-cover"
        style={{ backgroundImage: `url(${backgroundUrl})` }}
      >
        {/* Deep gradient overlay to make text highly readable against any background */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent z-0"></div>
        
        <div className="relative z-10 flex flex-col items-center max-w-xl md:items-start">
          <div className="w-24 h-24 p-1 mb-6 border-2 rounded-full lg:w-32 lg:h-32 border-white/20 bg-black/30 backdrop-blur-sm">
            <img 
              src={avatarUrl} 
              alt={name} 
              className="object-cover w-full h-full rounded-full"
            />
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl mb-2">{name}</h1>
          <h2 className="text-sm font-medium tracking-widest text-gray-300 uppercase lg:text-lg mb-6">
            {role} <span className="mx-3 text-blue-500">|</span> {company}
          </h2>
          
          <p className="hidden md:block text-base lg:text-lg leading-relaxed text-gray-400 border-l-2 border-blue-500 pl-6">
            {bio}
          </p>

          {/* Social Icons mapped to the left panel */}
          <div className="flex gap-6 mt-10">
            {socials.map((social) => (
              <a 
                key={social.id} 
                href={social.url}
                aria-label={social.name}
                className="text-gray-400 transition-all duration-300 hover:text-white hover:-translate-y-1"
              >
                {IconMap[social.iconKey]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* RIGHT PANEL: Interactive Actions */}
      <section className="flex flex-col items-center justify-center w-full h-[55%] md:h-full md:w-1/2 p-8 lg:p-20 bg-zinc-950 border-t md:border-t-0 md:border-l border-white/5">
        
        <div className="w-full max-w-md space-y-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold text-white lg:text-3xl">Let's Connect</h3>
            <p className="mt-2 text-sm text-gray-400 md:hidden">{bio}</p> {/* Shows bio here only on mobile */}
          </div>

          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a 
                key={link.id} 
                href={link.url}
                className="flex items-center w-full px-6 py-5 transition-all duration-300 border rounded-xl group bg-white/[0.03] border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="flex items-center justify-center w-10 text-gray-400 transition-colors group-hover:text-blue-400">
                  {IconMap[link.iconKey]}
                </div>
                <span className="flex-1 pr-10 text-lg font-medium text-center text-gray-200 transition-colors group-hover:text-white">
                  {link.title}
                </span>
              </a>
            ))}
          </div>
        </div>

      </section>
    </main>
  );
}

export default App;