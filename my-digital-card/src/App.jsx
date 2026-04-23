import React from 'react';
import { profileData } from './data';
import { FiCalendar, FiCloud, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

// Icon Mapper to keep data.js strictly strings/data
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
    <main 
      className="relative flex items-center justify-center w-screen h-screen overflow-hidden bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      {/* Dark overlay for better text contrast over any background */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-0"></div>

      {/* Glassmorphism Card */}
      <section className="relative z-10 w-full max-w-md p-8 mx-4 transition-all duration-500 border rounded-2xl shadow-2xl bg-white/10 backdrop-blur-lg border-white/20">
        
        {/* Header / Avatar */}
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 p-1 mb-4 border-2 rounded-full border-white/30 bg-white/5 shadow-inner">
            <img 
              src={avatarUrl} 
              alt={name} 
              className="object-cover w-full h-full rounded-full"
            />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">{name}</h1>
          <h2 className="mt-1 text-sm font-medium tracking-widest text-gray-300 uppercase">
            {role} <span className="mx-1 text-white/50">•</span> {company}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-gray-200">
            {bio}
          </p>
        </div>

        {/* Action Links Grid */}
        <div className="flex flex-col gap-3 mt-8">
          {links.map((link) => (
            <a 
              key={link.id} 
              href={link.url}
              className="flex items-center w-full px-6 py-4 transition-all duration-300 border rounded-xl group bg-white/5 border-white/10 hover:bg-white/20 hover:border-white/30 hover:-translate-y-0.5 shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-center w-8 text-white/70 group-hover:text-white">
                {IconMap[link.iconKey]}
              </div>
              <span className="flex-1 text-center font-medium text-white/90 group-hover:text-white pr-8">
                {link.title}
              </span>
            </a>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-8">
          {socials.map((social) => (
            <a 
              key={social.id} 
              href={social.url}
              aria-label={social.name}
              className="text-white/60 transition-colors duration-300 hover:text-white hover:scale-110"
            >
              {IconMap[social.iconKey]}
            </a>
          ))}
        </div>

      </section>
    </main>
  );
}

export default App;