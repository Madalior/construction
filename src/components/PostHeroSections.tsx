import React, { useEffect, useRef } from 'react';
import { PenTool, HardHat, Building2, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const PostHeroSections: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const statsCtx = gsap.context(() => {
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, statsRef);

    return () => statsCtx.revert();
  }, []);

  return (
    <div className="relative z-10 bg-[#0a0a0a] w-full">
      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-gladolia tracking-wide mb-4">Our Expertise</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Design & Engineering",
              icon: <PenTool size={32} className="text-amber-500" />,
              desc: "World-class architectural planning and structural engineering to turn concepts into buildable realities."
            },
            {
              title: "Project Management",
              icon: <HardHat size={32} className="text-amber-500" />,
              desc: "End-to-end oversight ensuring every milestone is met on time, on budget, and beyond expectations."
            },
            {
              title: "Commercial Build",
              icon: <Building2 size={32} className="text-amber-500" />,
              desc: "Specialized construction of high-rise, mixed-use, and luxury commercial real estate."
            }
          ].map((service, idx) => (
            <div 
              key={idx}
              className="bg-[#1a1a1a] p-6 sm:p-8 rounded-sm border-t-4 border-amber-500 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="mb-4 md:mb-6 bg-[#0a0a0a] inline-block p-4 rounded-full">{service.icon}</div>
              <h3 className="text-xl sm:text-2xl font-gladolia tracking-wide mb-4">{service.title}</h3>
              <p className="text-gray-400 font-mileast leading-relaxed text-sm sm:text-base">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section ref={statsRef} className="w-full bg-[#1a1a1a] border-y border-white/10 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
          {[
            { number: "320+", label: "Projects Delivered" },
            { number: "18", label: "Years of Excellence" },
            { number: "$4.2B", label: "In Completed Works" }
          ].map((stat, idx) => (
            <div key={idx} className="stat-item">
              <div className="text-5xl md:text-7xl font-victory text-amber-500 mb-2">{stat.number}</div>
              <div className="text-base md:text-lg font-mileast italic tracking-wide text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-heading mb-6 leading-tight">Ready to Build Something Great?</h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 md:mb-10 max-w-2xl mx-auto font-mileast italic">
          Partner with us to create structures that define skylines and stand the test of time. Let's discuss your next landmark.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
          <button className="w-full sm:w-auto bg-amber-500 text-[#0a0a0a] font-victory text-xs uppercase tracking-widest px-6 py-4 md:px-8 md:py-5 flex items-center justify-center gap-2 hover:bg-white hover:text-[#0a0a0a] transition-colors group">
            Start a Project
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto border-2 border-white text-white font-victory text-xs uppercase tracking-widest px-6 py-4 md:px-8 md:py-5 hover:bg-white hover:text-[#0a0a0a] transition-colors">
            View Our Work
          </button>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-black py-8 border-t border-white/10 text-center text-gray-500 font-body text-sm">
        <p>© {new Date().getFullYear()} Ironveil Construction. All rights reserved.</p>
      </footer>
    </div>
  );
};
