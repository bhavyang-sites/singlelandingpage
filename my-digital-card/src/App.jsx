import React from 'react';
import { profileData } from './data';
import { 
  FiShield, FiTrendingUp, FiPieChart, FiHeart, 
  FiPhone, FiMail, FiMapPin, FiLinkedin 
} from 'react-icons/fi';

// Updated Icon Mapper for Financial Services
const IconMap = {
  shield: <FiShield className="text-2xl" />,
  trending: <FiTrendingUp className="text-2xl" />,
  piechart: <FiPieChart className="text-2xl" />,
  heart: <FiHeart className="text-2xl" />,
  phone: <FiPhone className="text-xl" />,
  mail: <FiMail className="text-xl" />,
  location: <FiMapPin className="text-xl" />,
  linkedin: <FiLinkedin className="text-2xl" />
};

function App() {
  const { name, role, company, bio, avatarUrl, backgroundUrl, services, contact, socials } = profileData;

  return (
    <main className="flex flex-col w-screen h-screen overflow-hidden md:flex-row bg-slate-900">
      
      {/* LEFT PANEL: Visuals & Branding */}
      <section 
        className="relative flex flex-col justify-center w-full h-[40%] md:h-full md:w-[45%] p-8 lg:p-16 bg-center bg-cover"
        style={{ backgroundImage: `url(${backgroundUrl})` }}
      >
        {/* Deep navy gradient overlay for a trustworthy financial look */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40"></div>
        
        <div className="relative z-10 flex flex-col items-center max-w-lg md:items-start">
          <div className="w-24 h-24 p-1 mb-6 border-2 border-white/20 rounded-full lg:w-32 lg:h-32 bg-white/10 backdrop-blur-md shadow-xl">
            <img 
              src={avatarUrl} 
              alt={name} 
              className="object-cover w-full h-full rounded-full"
            />
          </div>
          
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-white lg:text-5xl">{name}</h1>
          <h2 className="mb-6 text-sm font-semibold tracking-widest uppercase text-slate-300 lg:text-base">
            {role} <span className="mx-2 text-blue-400">|</span> {company}
          </h2>
          
          <p className="hidden pl-6 text-base leading-relaxed border-l-2 border-blue-400 md:block lg:text-lg text-slate-400">
            {bio}
          </p>

          <div className="flex gap-6 mt-8">
            {socials.map((social) => (
              <a 
                key={social.id} 
                href={social.url}
                aria-label={social.name}
                className="text-slate-400 transition-all duration-300 hover:text-white hover:-translate-y-1"
              >
                {IconMap[social.iconKey]}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* RIGHT PANEL: Interactive Actions & Contact */}
      <section className="flex flex-col w-full h-[60%] md:h-full md:w-[55%] bg-slate-900 border-t md:border-t-0 md:border-l border-white/5">
        
        {/* Scrollable container just in case they add many services, but hides scrollbar */}
        <div className="flex-1 p-8 overflow-y-auto lg:p-16 no-scrollbar">
          
          <div className="max-w-2xl mx-auto space-y-10">
            {/* Header */}
            <div>
              <h3 className="text-2xl font-semibold text-white lg:text-3xl">Areas of Expertise</h3>
              <p className="mt-2 text-sm md:hidden text-slate-400">{bio}</p>
            </div>

            {/* Service Blocks Grid */}
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {services.map((service) => (
                <div 
                  key={service.id} 
                  className="flex flex-col p-6 transition-all duration-300 border rounded-xl group bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-900/20"
                >
                  <div className="flex items-center mb-3 text-blue-400 transition-colors group-hover:text-blue-300">
                    {IconMap[service.iconKey]}
                    <h4 className="ml-3 text-lg font-medium text-slate-100">{service.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
            
          </div>
        </div>

        {/* BOTTOM: Contact Details Footer */}
        <div className="w-full p-6 mt-auto border-t bg-slate-950/50 border-white/5 lg:px-16 lg:py-8">
          <div className="flex flex-col max-w-2xl gap-4 mx-auto sm:flex-row sm:justify-between">
            
            <a href={`tel:${contact.phone}`} className="flex items-center gap-3 text-sm transition-colors text-slate-300 hover:text-white">
              <div className="p-2 rounded-lg bg-slate-800 text-blue-400">{IconMap.phone}</div>
              {contact.phone}
            </a>

            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm transition-colors text-slate-300 hover:text-white">
              <div className="p-2 rounded-lg bg-slate-800 text-blue-400">{IconMap.mail}</div>
              {contact.email}
            </a>

            <div className="flex items-center gap-3 text-sm text-slate-300">
              <div className="p-2 rounded-lg bg-slate-800 text-blue-400">{IconMap.location}</div>
              {contact.address}
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

export default App;