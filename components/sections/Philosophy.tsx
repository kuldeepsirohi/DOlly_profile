import React from 'react';
import SectionTitle from '../SectionTitle';

const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-white border-t border-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
                <SectionTitle title="Teaching Philosophy" subtitle="Guided by inquiry, grounded in sustainability." />
            </div>
            
            <div className="md:w-2/3 grid gap-12">
                {/* Item 1 */}
                <div className="flex gap-6 group">
                    <span className="font-serif text-4xl text-secondary-300 group-hover:text-secondary-500 transition-colors font-bold">01</span>
                    <div>
                        <h3 className="text-xl font-medium uppercase tracking-widest mb-4 text-primary-900">Inquiry & Innovation</h3>
                        <p className="text-neutral-600 leading-relaxed font-light text-lg">
                            I advocate for a dynamic classroom where technology and experiential learning intersect. By encouraging critical thinking, I guide students to question, analyze, and develop deep understanding of the IB curriculum.
                        </p>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-6 group">
                    <span className="font-serif text-4xl text-secondary-300 group-hover:text-secondary-500 transition-colors font-bold">02</span>
                    <div>
                        <h3 className="text-xl font-medium uppercase tracking-widest mb-4 text-primary-900">Global Citizenship</h3>
                        <p className="text-neutral-600 leading-relaxed font-light text-lg">
                             My goal is to cultivate culturally aware citizens. Through exploring diverse ethnic and educational backgrounds, students learn to respect differences and take responsibility for their actions in a connected world.
                        </p>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-6 group">
                    <span className="font-serif text-4xl text-secondary-300 group-hover:text-secondary-500 transition-colors font-bold">03</span>
                    <div>
                        <h3 className="text-xl font-medium uppercase tracking-widest mb-4 text-primary-900">Sustainable Learning</h3>
                        <p className="text-neutral-600 leading-relaxed font-light text-lg">
                            Creating an environment-friendly and stimulating learning space is central to my practice. I promote sustainability not just as a topic, but as a lived value within the Geography department.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;