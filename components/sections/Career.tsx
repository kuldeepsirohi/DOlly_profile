import React from 'react';
import SectionTitle from '../SectionTitle';
import { EXPERIENCES } from '../../constants';

const Career: React.FC = () => {
  return (
    <section id="career" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Professional Timeline" subtitle="A decade of leadership in international education." />
        
        <div className="mt-12 border-t border-primary-200">
            {EXPERIENCES.map((exp, index) => (
                <div key={exp.id} className="group py-12 border-b border-primary-200 flex flex-col md:flex-row gap-8 md:gap-20 hover:bg-primary-50 transition-colors px-4 md:px-0">
                    <div className="md:w-1/4">
                        <p className="font-serif text-xl text-primary-900">{exp.period}</p>
                        <p className="text-sm text-secondary-600 mt-1 uppercase tracking-wider">{exp.location}</p>
                    </div>
                    <div className="md:w-3/4">
                        <h3 className="text-2xl font-serif text-primary-800 mb-2 group-hover:text-primary-600 transition-colors">{exp.role}</h3>
                        <p className="text-neutral-500 font-medium mb-6">{exp.institution}</p>
                        <ul className="space-y-3">
                            {exp.description.map((desc, i) => (
                                <li key={i} className="text-neutral-600 font-light leading-relaxed text-lg border-l-2 border-transparent group-hover:border-secondary-400 pl-4 transition-all">
                                    {desc}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Career;