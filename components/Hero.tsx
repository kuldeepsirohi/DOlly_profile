import React from 'react';
import { Mail, Linkedin, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[80vh] flex items-center pt-20 pb-12 bg-gradient-to-br from-primary-100 via-white to-secondary-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row gap-16 items-start lg:items-center">
          
          <div className="flex-1">
            <p className="text-sm font-bold tracking-[0.2em] text-secondary-600 uppercase mb-6">
              Portfolio 2025
            </p>
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-medium text-primary-900 leading-[0.9] mb-8">
              Dolly<br />Sirohi
            </h1>
            <p className="text-xl md:text-2xl text-neutral-600 font-light leading-relaxed max-w-2xl mb-10 border-l-4 border-secondary-500 pl-6">
              IB Educator. <br/>
              <span className="text-base md:text-lg text-primary-600 mt-2 block">
                Crafting sustainable, inquiry-based learning environments in Asia, Africa and Europe.
              </span>
            </p>

            <div className="flex flex-wrap gap-6">
              <a 
                href="mailto:sirohidolly@gmail.com" 
                className="group flex items-center gap-3 text-neutral-900 hover:text-primary-700 transition-colors"
              >
                <div className="w-10 h-10 border border-neutral-300 rounded-full flex items-center justify-center group-hover:border-primary-600 group-hover:text-primary-600 transition-colors bg-white">
                    <Mail size={16} />
                </div>
                <span className="text-sm font-medium uppercase tracking-wider">Contact</span>
              </a>
              
              <a 
                href="https://www.linkedin.com/in/dolly-sirohi-83b50597/" 
                target="_blank" 
                rel="noreferrer" 
                className="group flex items-center gap-3 text-neutral-900 hover:text-primary-700 transition-colors"
              >
                <div className="w-10 h-10 border border-neutral-300 rounded-full flex items-center justify-center group-hover:border-primary-600 group-hover:text-primary-600 transition-colors bg-white">
                    <Linkedin size={16} />
                </div>
                <span className="text-sm font-medium uppercase tracking-wider">LinkedIn</span>
              </a>

              <a 
                href="#" 
                className="group flex items-center gap-3 text-neutral-900 hover:text-primary-700 transition-colors"
              >
                 <div className="w-10 h-10 border border-neutral-300 rounded-full flex items-center justify-center group-hover:border-primary-600 group-hover:text-primary-600 transition-colors bg-white">
                    <Download size={16} />
                </div>
                <span className="text-sm font-medium uppercase tracking-wider">Resume</span>
              </a>
            </div>
          </div>



        </div>
      </div>
    </section>
  );
};

export default Hero;