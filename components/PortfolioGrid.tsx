import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { GRID_ITEMS } from '../constants';

interface PortfolioGridProps {
    onNavigate: (id: string) => void;
}

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ onNavigate }) => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {GRID_ITEMS.map((item, index) => (
                <div 
                    key={item.id} 
                    onClick={() => onNavigate(item.id)}
                    className={`group cursor-pointer relative overflow-hidden bg-white ${item.colSpan} shadow-lg hover:shadow-2xl transition-shadow duration-500`}
                >
                    <div className="aspect-[16/9] relative overflow-hidden">
                        <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-primary-900/0 transition-colors z-10"></div>
                        <img 
                            src={item.image} 
                            alt={item.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                    </div>
                    
                    <div className="p-8 flex justify-between items-end border-b border-x border-primary-100 bg-white relative z-20">
                        <div>
                            <p className="text-xs font-bold tracking-widest text-secondary-400 uppercase mb-2">
                                0{index + 1} / Project
                            </p>
                            <h3 className="font-serif text-2xl md:text-3xl text-primary-900 group-hover:text-primary-600 group-hover:translate-x-2 transition-all duration-300">
                                {item.title}
                            </h3>
                            <p className="text-neutral-500 mt-1 text-sm group-hover:translate-x-2 transition-transform duration-300 delay-75">
                                {item.subtitle}
                            </p>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-primary-100 flex items-center justify-center text-primary-400 group-hover:bg-secondary-500 group-hover:text-white group-hover:border-secondary-500 transition-all">
                            <ArrowDownRight size={18} />
                        </div>
                    </div>
                </div>
            ))}

        </div>
      </div>
    </section>
  );
};

export default PortfolioGrid;