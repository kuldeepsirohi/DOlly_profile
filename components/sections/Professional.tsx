import React, { useState } from 'react';
import { CERTIFICATIONS, PUBLICATIONS, FEEDBACK, EDUCATION } from '../../constants';
import { FeedbackItem } from '../../types';
import { Send } from 'lucide-react';

const Professional: React.FC = () => {
  const [testimonials, setTestimonials] = useState<FeedbackItem[]>(FEEDBACK);
  const [formData, setFormData] = useState({
    author: '',
    role: '',
    text: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.author || !formData.text) return;

    const newTestimonial: FeedbackItem = {
      id: `temp-${Date.now()}`,
      author: formData.author,
      role: formData.role,
      text: formData.text,
      isAward: false
    };

    setTestimonials(prev => [...prev, newTestimonial]);
    setFormData({ author: '', role: '', text: '' });
  };

  return (
    <section id="development" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-20">
            {/* Column 1: Education & Certs */}
            <div>
                <h3 className="font-serif text-3xl mb-8 pb-4 border-b border-primary-200 text-primary-900">Education</h3>
                 <div className="space-y-8">
                    {EDUCATION.map((edu) => (
                        <div key={edu.id}>
                            <h4 className="text-lg font-medium text-primary-800">{edu.degree}</h4>
                            <p className="text-neutral-500 font-light">{edu.institution}</p>
                            {edu.year && <p className="text-xs text-secondary-500 mt-1 font-mono">{edu.year}</p>}
                        </div>
                    ))}
                 </div>

                 <h3 className="font-serif text-3xl mt-16 mb-8 pb-4 border-b border-primary-200 text-primary-900">Certifications</h3>
                 <ul className="space-y-4">
                    {CERTIFICATIONS.map((cert) => (
                        <li key={cert.id} className="flex justify-between items-start group hover:bg-white p-2 -mx-2 rounded transition-colors">
                            <span className="text-neutral-700 group-hover:text-primary-700">{cert.title}</span>
                            <span className="text-xs text-neutral-400 uppercase tracking-wider text-right ml-4 group-hover:text-secondary-500">{cert.issuer}</span>
                        </li>
                    ))}
                 </ul>
            </div>

            {/* Column 2: Publications & Awards */}
            <div>
                <h3 className="font-serif text-3xl mb-8 pb-4 border-b border-primary-200 text-primary-900">Publications</h3>
                <div className="space-y-8">
                    {PUBLICATIONS.map((pub) => (
                        <div key={pub.id} className="group">
                            <h4 className="text-lg font-medium text-neutral-900 group-hover:text-primary-600 transition-colors">
                                {pub.link ? <a href={pub.link} target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-4 decoration-secondary-300 hover:decoration-secondary-500">{pub.title}</a> : pub.title}
                            </h4>
                            <p className="text-neutral-500 font-light mt-1">{pub.venue}, {pub.date}</p>
                            <p className="text-xs font-bold uppercase tracking-wider text-secondary-400 mt-2">{pub.type}</p>
                        </div>
                    ))}
                </div>

                <h3 className="font-serif text-3xl mt-16 mb-8 pb-4 border-b border-primary-200 text-primary-900">Recognition</h3>
                
                {/* Testimonials List */}
                <div className="bg-white p-8 border border-primary-100 mb-8 shadow-sm">
                    {testimonials.map((item) => (
                        <div key={item.id} className="mb-8 last:mb-0 animate-fade-in">
                            <p className="font-serif text-xl italic text-neutral-600 mb-4">"{item.text}"</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-primary-900">
                                — {item.author}
                                {item.role && <span className="text-secondary-500 font-normal ml-1">| {item.role}</span>}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Add Testimonial Form */}
                <div className="bg-primary-50 p-8 border border-primary-100 rounded-lg">
                    <h4 className="font-serif text-xl mb-6 text-primary-900">Add a Testimonial</h4>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="text" className="sr-only">Message</label>
                            <textarea
                                id="text"
                                name="text"
                                value={formData.text}
                                onChange={handleInputChange}
                                rows={3}
                                placeholder="Share your feedback..."
                                className="w-full bg-transparent border-b border-primary-200 py-2 placeholder-primary-300 focus:border-secondary-500 focus:outline-none transition-colors resize-none text-primary-900"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="author" className="sr-only">Name</label>
                                <input
                                    type="text"
                                    id="author"
                                    name="author"
                                    value={formData.author}
                                    onChange={handleInputChange}
                                    placeholder="Your Name"
                                    className="w-full bg-transparent border-b border-primary-200 py-2 placeholder-primary-300 focus:border-secondary-500 focus:outline-none transition-colors text-primary-900"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="role" className="sr-only">Role</label>
                                <input
                                    type="text"
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                    placeholder="Role (Optional)"
                                    className="w-full bg-transparent border-b border-primary-200 py-2 placeholder-primary-300 focus:border-secondary-500 focus:outline-none transition-colors text-primary-900"
                                />
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-700 hover:text-secondary-600 transition-colors mt-2 group"
                        >
                            Submit Feedback 
                            <Send size={14} className="group-hover:translate-x-1 transition-transform text-secondary-500"/>
                        </button>
                    </form>
                </div>

            </div>
        </div>

      </div>
    </section>
  );
};

export default Professional;