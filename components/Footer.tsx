import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          
          <div>
            <span className="font-serif text-3xl font-bold tracking-tight text-white">Dolly Sirohi</span>
            <p className="text-primary-200 mt-4 max-w-xs font-light">
                Head of Geography & IB Educator.<br/>
                Based in Munich, Germany.
            </p>
          </div>

          <div className="flex flex-col gap-4">
             <a href="mailto:sirohidolly@gmail.com" className="text-primary-200 hover:text-white transition-colors text-lg">sirohidolly@gmail.com</a>
             <div className="flex gap-6">
                <a href="#" className="text-primary-300 hover:text-secondary-400 transition-colors uppercase text-sm tracking-wider">LinkedIn</a>
                <a href="#" className="text-primary-300 hover:text-secondary-400 transition-colors uppercase text-sm tracking-wider">Resume</a>
             </div>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 text-primary-300 hover:text-white transition-colors"
          >
            <span className="uppercase text-sm tracking-widest">Back to Top</span>
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform text-secondary-400"/>
          </button>

        </div>
        
        <div className="mt-16 pt-8 border-t border-primary-900 text-primary-400 text-xs uppercase tracking-widest flex justify-between">
            <p>© {new Date().getFullYear()} Dolly Sirohi.</p>
            <p>IB Educator Portfolio.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;