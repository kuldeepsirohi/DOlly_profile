import React from 'react';
import SectionTitle from '../SectionTitle';
import { ArrowRight } from 'lucide-react';

const Curriculum: React.FC = () => {
  const samples = [
    {
      id: 'dp-geo',
      title: 'DP Geography',
      subtitle: 'Population Dynamics',
      desc: 'Comprehensive unit exploring global population trends, migration, and demographic dividends. Aligned with IB PSP 2020 standards.',
    },
    {
      id: 'myp-base',
      title: 'MYP Strategy',
      subtitle: 'Basecamp Implementation',
      desc: 'Spearheaded the 2022 implementation of MYP Basecamp. Established a collaborative digital environment to facilitate inquiry-based learning.',
    },
    {
      id: 'tok-knowledge',
      title: 'TOK Sequence',
      subtitle: 'Indigenous Knowledge',
      desc: 'Designed lessons fostering critical thinking about how indigenous knowledge systems interact with modern geographical understanding.',
    },
  ];

  return (
    <section id="curriculum" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Curriculum & Pedagogy" subtitle="Designing rigorous, engaging, and standard-aligned learning experiences." />
        
        <div className="grid md:grid-cols-3 gap-px bg-primary-100 border border-primary-100">
          {samples.map((item) => (
            <div key={item.id} className="bg-white p-12 hover:bg-primary-50 transition-colors group flex flex-col justify-between min-h-[300px]">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-secondary-500 mb-4">{item.subtitle}</p>
                <h3 className="font-serif text-3xl text-primary-900 mb-6">{item.title}</h3>
                <p className="text-neutral-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-primary-50 flex justify-between items-center">
                 <span className="text-sm font-medium text-primary-600">View Resource</span>
                 <ArrowRight size={16} className="text-secondary-500 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-primary-900 text-white rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="flex flex-col md:flex-row gap-12 relative z-10">
                <div className="md:w-1/3">
                    <h3 className="font-serif text-3xl mb-2 text-white">Assessment<br/>Strategy</h3>
                    <div className="w-12 h-1 bg-secondary-500 mt-4"></div>
                </div>
                <div className="md:w-2/3 grid gap-8 md:grid-cols-2">
                    <div>
                        <h4 className="text-lg font-medium mb-2 text-secondary-200">Data-Informed</h4>
                        <p className="text-primary-100 font-light leading-relaxed">
                             Utilizing assessment data to lead curriculum review and refine teaching practices for MYP and DP Geography.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-medium mb-2 text-secondary-200">Feedback Loop</h4>
                        <p className="text-primary-100 font-light leading-relaxed">
                            Providing timely, constructive feedback to guide student reflection and address underachievement promptly.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;