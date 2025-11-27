import React from 'react';
import { Mail, Linkedin, Phone, Globe, Award, BookOpen, Users, Leaf } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-white overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-secondary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Column: Identity */}
            <div className="lg:col-span-5">
                <div className="sticky top-28">
                    <div className="mb-10 relative max-w-sm mx-auto lg:mx-0">
                        <div className="absolute inset-0 bg-secondary-200 rounded-2xl transform rotate-3 translate-x-3 translate-y-3"></div>
                        <img 
                            src="https://drive.google.com/file/d/1i8JvTLwJuxHSbfw1phnmjNHKm7h1n8lL/view?usp=sharing" 
                            alt="Dolly Sirohi" 
                            className="relative rounded-2xl w-full shadow-xl object-cover aspect-[4/5] border-4 border-white"
                        />
                    </div>

                    <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest text-secondary-600 uppercase bg-secondary-50 rounded-full border border-secondary-100">
                        About Me
                    </div>
                    <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary-900 leading-[1.1] mb-6">
                        Dolly <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-500 to-accent-dark">Sirohi</span>
                    </h2>
                    <p className="text-xl text-primary-700 font-medium mb-8">
                        Inspiring & Enthusiastic Educationist based in Munich.
                    </p>
                    
                    <div className="flex flex-col gap-4 text-neutral-600 mb-10">
                         <div className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                                <Globe size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase text-neutral-400 font-bold tracking-wider">Location</p>
                                <p className="font-medium text-primary-900">Munich, Germany</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center text-accent-dark group-hover:bg-accent-DEFAULT group-hover:text-white transition-colors">
                                <Award size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase text-neutral-400 font-bold tracking-wider">Experience</p>
                                <p className="font-medium text-primary-900">19+ Years in IB Education</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-full bg-secondary-50 flex items-center justify-center text-secondary-600 group-hover:bg-secondary-500 group-hover:text-white transition-colors">
                                <Phone size={18} />
                            </div>
                            <div>
                                <p className="text-xs uppercase text-neutral-400 font-bold tracking-wider">Contact</p>
                                <p className="font-medium text-primary-900">+230 5489 2333</p>
                            </div>
                         </div>
                    </div>

                    <div className="flex gap-3">
                        <a href="mailto:sirohidolly@gmail.com" className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-bold uppercase tracking-wider hover:bg-primary-700 transition-all shadow-lg shadow-primary-200 hover:-translate-y-1">
                            <Mail size={18} /> Email
                        </a>
                        <a href="https://www.linkedin.com/in/dolly-sirohi-83b50597/" target="_blank" rel="noreferrer" className="px-4 py-3 bg-white border border-neutral-200 text-primary-700 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-all shadow-sm hover:shadow-md">
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Right Column: Content Cards */}
            <div className="lg:col-span-7 space-y-6">
                
                <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm">
                    <p className="text-lg text-neutral-600 leading-relaxed">
                        Dedicated to fostering academic excellence through <strong>strategic leadership</strong> and <strong>innovative teaching</strong>. With extensive experience in IB MYP, IBDP, and TOK facilitation, I create sustainable, stimulating learning spaces that encourage critical thinking and global awareness.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <div className="bg-primary-50 p-6 rounded-2xl hover:bg-primary-100 transition-colors duration-300">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary-600 mb-4 shadow-sm">
                            <BookOpen size={24} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-primary-900 mb-2">Curriculum Expert</h3>
                        <p className="text-sm text-primary-800/70 leading-relaxed">
                            Specializing in Geography curriculum development, IB framework implementation, and faculty training.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-secondary-50 p-6 rounded-2xl hover:bg-secondary-100 transition-colors duration-300">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-secondary-500 mb-4 shadow-sm">
                            <Users size={24} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-primary-900 mb-2">Global Leadership</h3>
                        <p className="text-sm text-primary-800/70 leading-relaxed">
                            Leading diverse departments and fostering professional learning communities across India, Mauritius, and Germany.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-accent-light/30 p-6 rounded-2xl hover:bg-accent-light/50 transition-colors duration-300">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-accent-dark mb-4 shadow-sm">
                            <Leaf size={24} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-primary-900 mb-2">Sustainable Learning</h3>
                        <p className="text-sm text-primary-800/70 leading-relaxed">
                            Creating environment-friendly learning spaces and promoting sustainability as a lived value.
                        </p>
                    </div>

                     {/* Card 4 */}
                    <div className="bg-white border border-neutral-100 p-6 rounded-2xl hover:shadow-md transition-all duration-300">
                        <div className="w-12 h-12 bg-neutral-50 rounded-xl flex items-center justify-center text-neutral-600 mb-4 shadow-sm">
                            <Award size={24} />
                            
                        </div>
                        <h3 className="font-serif text-xl font-bold text-primary-900 mb-2">Student Agency</h3>
                        <p className="text-sm text-neutral-500 leading-relaxed">
                            Award-winning mentorship focusing on student agency, inquiry-based learning, and Olympiad success.
                        </p>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </section>
  );
};

export default About;