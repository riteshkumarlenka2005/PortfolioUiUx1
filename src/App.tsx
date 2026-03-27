/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { 
  ArrowRight, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Menu, 
  X, 
  Code, 
  Palette, 
  Zap, 
  Globe,
  Quote
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Experience {
  id: number;
  year: string;
  role: string;
  company: string;
  description: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Ethereal Flow",
    category: "Web Design",
    image: "https://picsum.photos/seed/ethereal/800/1000",
    description: "A digital experience for a luxury fragrance brand."
  },
  {
    id: 2,
    title: "Kinetic Soul",
    category: "Animation",
    image: "https://picsum.photos/seed/kinetic/800/1000",
    description: "Experimental motion design exploring human movement."
  },
  {
    id: 3,
    title: "Onyx Studio",
    category: "Branding",
    image: "https://picsum.photos/seed/onyx/800/1000",
    description: "Visual identity for a modern architecture firm."
  },
  {
    id: 4,
    title: "Vivid Dreams",
    category: "Creative Tech",
    image: "https://picsum.photos/seed/vivid/800/1000",
    description: "Interactive installation using generative AI."
  },
  {
    id: 5,
    title: "Silent Echo",
    category: "UI/UX",
    image: "https://picsum.photos/seed/silent/800/1000",
    description: "Minimalist productivity app for deep work."
  }
];

const SERVICES: Service[] = [
  {
    id: 1,
    title: "Creative Development",
    description: "Building immersive digital experiences using React, GSAP, and Three.js.",
    icon: <Code className="text-white/40" size={32} />
  },
  {
    id: 2,
    title: "UI/UX Design",
    description: "Crafting intuitive interfaces that prioritize user experience and brand identity.",
    icon: <Palette className="text-white/40" size={32} />
  },
  {
    id: 3,
    title: "Motion Design",
    description: "Adding life to digital products through purposeful and fluid animations.",
    icon: <Zap className="text-white/40" size={32} />
  },
  {
    id: 4,
    title: "Digital Strategy",
    description: "Helping brands navigate the digital landscape with data-driven insights.",
    icon: <Globe className="text-white/40" size={32} />
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    year: "2023 - Present",
    role: "Senior Creative Developer",
    company: "Lumina Digital",
    description: "Leading the development of high-end interactive websites for global clients."
  },
  {
    id: 2,
    year: "2021 - 2023",
    role: "Interactive Designer",
    company: "Flux Agency",
    description: "Focused on bridging the gap between design and front-end implementation."
  },
  {
    id: 3,
    year: "2019 - 2021",
    role: "Junior Web Developer",
    company: "Pixel Perfect",
    description: "Started my journey building responsive websites and learning motion design."
  }
];

// --- Magnetic Button Component ---
const MagneticButton = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const buttonRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    gsap.to(buttonRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <div 
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`magnetic-wrap ${className}`}
    >
      {children}
    </div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const galleryInnerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Initialize Smooth Scrolling (Lenis)
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useGSAP(() => {
    // --- Page Load Transition ---
    const loadTl = gsap.timeline();
    loadTl.to(".loader-bar", {
      width: "100%",
      duration: 1.5,
      ease: "power4.inOut"
    });
    loadTl.to(".loader-overlay", {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut"
    });

    // --- Hero Split Animation ---
    // We create two layers of the same text, one for top and one for bottom
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1,
      }
    });

    tl.to(".hero-top", {
      yPercent: -100,
      ease: "power2.inOut"
    }, 0);

    tl.to(".hero-bottom", {
      yPercent: 100,
      ease: "power2.inOut"
    }, 0);

    tl.from(".hero-reveal-content", {
      scale: 0.8,
      opacity: 0,
      y: 100,
      ease: "power2.out"
    }, 0.2);

    // --- Navbar Shrink ---
    ScrollTrigger.create({
      start: "top -50",
      onUpdate: (self) => {
        if (self.direction === 1) {
          gsap.to(".navbar", { height: 70, backgroundColor: "rgba(10, 10, 10, 0.9)", backdropFilter: "blur(10px)", duration: 0.3 });
        } else {
          gsap.to(".navbar", { height: 100, backgroundColor: "transparent", backdropFilter: "blur(0px)", duration: 0.3 });
        }
      }
    });

    // --- Text Reveal Animations ---
    gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((text) => {
      gsap.from(text.querySelectorAll('span'), {
        scrollTrigger: {
          trigger: text,
          start: "top 90%",
        },
        y: "100%",
        duration: 1,
        stagger: 0.1,
        ease: "power4.out"
      });
    });

    // --- Image Parallax ---
    gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img) => {
      gsap.to(img, {
        scrollTrigger: {
          trigger: img,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        },
        y: -100,
        ease: "none"
      });
    });

    // --- Experience Timeline Line ---
    gsap.from(".timeline-line", {
      scrollTrigger: {
        trigger: ".experience-section",
        start: "top 50%",
        end: "bottom 50%",
        scrub: true
      },
      scaleY: 0,
      transformOrigin: "top center",
      ease: "none"
    });

  }, { scope: containerRef });

    // --- Mouse Controlled Gallery Logic ---
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const [isHoveringGallery, setIsHoveringGallery] = useState(false);

    useEffect(() => {
      const gallery = galleryRef.current;
      const inner = galleryInnerRef.current;
      if (!gallery || !inner) return;

      let targetX = 0;
      let currentX = 0;

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth } = window;
        
        setCursorPos({ x: clientX, y: clientY });

        // Calculate percentage of mouse position (0 to 1)
        const mouseXRatio = clientX / innerWidth;
        
        // Calculate the maximum scrollable distance
        const maxScroll = inner.offsetWidth - innerWidth;
        
        // Target X is the inverse of mouse position ratio
        targetX = -mouseXRatio * maxScroll;
      };

      const updateGallery = () => {
        // Smooth interpolation (lerp)
        currentX += (targetX - currentX) * 0.05;
        inner.style.transform = `translateX(${currentX}px)`;
        requestAnimationFrame(updateGallery);
      };

      window.addEventListener('mousemove', handleMouseMove);
      const animationId = requestAnimationFrame(updateGallery);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationId);
      };
    }, []);

  return (
    <div ref={containerRef} className="font-sans selection:bg-white selection:text-black bg-black text-white">
      {/* Loader Overlay */}
      <div className="loader-overlay fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center">
        <div className="text-black font-display font-black text-4xl mb-4">AURA.</div>
        <div className="w-64 h-1 bg-black/10 rounded-full overflow-hidden">
          <div className="loader-bar h-full bg-black w-0"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="navbar fixed top-0 left-0 w-full h-[100px] flex items-center justify-between px-8 md:px-16 z-50 transition-all duration-300">
        <div className="text-2xl font-display font-black tracking-tighter">AURA.</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-sm font-semibold uppercase tracking-widest">
          <a href="#home" className="hover:opacity-50 transition-opacity">Home</a>
          <a href="#about" className="hover:opacity-50 transition-opacity">About</a>
          <a href="#services" className="hover:opacity-50 transition-opacity">Services</a>
          <a href="#work" className="hover:opacity-50 transition-opacity">Work</a>
          <a href="#contact" className="hover:opacity-50 transition-opacity">Contact</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-black flex flex-col items-center justify-center gap-8 text-4xl font-display font-bold transition-transform duration-500 ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#work" onClick={() => setIsMenuOpen(false)}>Work</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      </nav>

      {/* Hero Section with Split Reveal */}
      <section id="home" ref={heroRef} className="relative h-screen w-full overflow-hidden bg-black">
        {/* The Split Layers */}
        <div className="hero-top absolute inset-0 flex items-center justify-center z-20 bg-black hero-split-top pointer-events-none">
          <h1 className="text-[12vw] md:text-[15vw] font-display font-black leading-[0.8] text-center uppercase">
            WEB DESIGN<br />ANIMATION<br />SKILLS
          </h1>
        </div>
        <div className="hero-bottom absolute inset-0 flex items-center justify-center z-20 bg-black hero-split-bottom pointer-events-none">
          <h1 className="text-[12vw] md:text-[15vw] font-display font-black leading-[0.8] text-center uppercase">
            WEB DESIGN<br />ANIMATION<br />SKILLS
          </h1>
        </div>

        {/* The Revealed Content */}
        <div className="hero-reveal-content absolute inset-0 flex flex-col items-center justify-center z-10 px-8 text-center">
          <p className="text-lg md:text-xl font-medium text-white/60 mb-6 uppercase tracking-[0.3em]">Based in Tokyo & London</p>
          <h2 className="text-4xl md:text-7xl font-display font-bold max-w-4xl leading-tight">
            Crafting digital experiences that <span className="italic text-white/40">resonate</span> and <span className="underline decoration-1 underline-offset-8">inspire</span>.
          </h2>
          <div className="mt-12 flex gap-6">
            <MagneticButton>
              <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
                View Work <ArrowRight size={20} />
              </button>
            </MagneticButton>
            <MagneticButton>
              <button className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
                Contact Me
              </button>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-8 md:px-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 block">01 / Who I Am</span>
          <div className="reveal-text">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-none">
              <span>Creative</span> <span>Developer</span><br /><span>&</span> <span>Designer.</span>
            </h2>
          </div>
          <p className="text-xl text-white/70 leading-relaxed mb-8">
            I specialize in building high-performance websites with a focus on motion and interaction. My goal is to bridge the gap between design and technology, creating seamless digital journeys.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold mb-4 text-white/40 uppercase tracking-tighter">Design</h4>
              <ul className="space-y-2 text-lg">
                <li>Art Direction</li>
                <li>UI/UX Design</li>
                <li>Motion Graphics</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white/40 uppercase tracking-tighter">Tech</h4>
              <ul className="space-y-2 text-lg">
                <li>React / Next.js</li>
                <li>GSAP / Three.js</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="relative aspect-square bg-white/5 rounded-2xl overflow-hidden group">
          <img 
            src="https://picsum.photos/seed/profile/1000/1000" 
            alt="Profile" 
            className="parallax-img w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-125"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-8 md:px-16 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <span className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 block">02 / What I Do</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold">Services.</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-8 border border-white/10 rounded-2xl hover:bg-white hover:text-black transition-all duration-500 group">
                <div className="mb-8 group-hover:text-black transition-colors">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/40 group-hover:text-black/60 transition-colors leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section py-32 px-8 md:px-16 max-w-7xl mx-auto relative">
        <div className="mb-24">
          <span className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 block">03 / Journey</span>
          <h2 className="text-5xl md:text-7xl font-display font-bold">Experience.</h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block">
            <div className="timeline-line w-full h-full bg-white origin-top"></div>
          </div>

          <div className="space-y-24">
            {EXPERIENCES.map((exp, i) => (
              <div key={exp.id} className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="flex-1 md:text-right w-full">
                  <div className={`${i % 2 === 0 ? 'md:pr-16' : 'md:pl-16 md:text-left'}`}>
                    <span className="text-3xl font-display font-black text-white/20">{exp.year}</span>
                    <h3 className="text-3xl font-bold mt-2">{exp.role}</h3>
                    <p className="text-xl text-white/60">{exp.company}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 rounded-full bg-white relative z-10 -translate-x-1/2 left-1/2 mt-10"></div>
                <div className="flex-1 w-full">
                  <div className={`${i % 2 === 0 ? 'md:pl-16' : 'md:pr-16 md:text-right'}`}>
                    <p className="text-lg text-white/40 leading-relaxed max-w-md">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mouse Controlled Gallery Section */}
      <section id="work" className="py-32 bg-white/5">
        <div className="px-8 md:px-16 mb-16 flex justify-between items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 block">04 / Selected Work</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold">Featured Projects.</h2>
          </div>
          <p className="hidden md:block text-white/40 max-w-xs text-right italic">
            Move your mouse horizontally to explore the gallery.
          </p>
        </div>

        <div 
          ref={galleryRef} 
          className="w-full overflow-hidden cursor-none relative"
          onMouseEnter={() => setIsHoveringGallery(true)}
          onMouseLeave={() => setIsHoveringGallery(false)}
        >
          {/* Custom Gallery Cursor */}
          <div 
            className={`fixed w-24 h-24 bg-white text-black rounded-full flex items-center justify-center text-xs font-bold uppercase tracking-widest pointer-events-none z-50 transition-transform duration-300 ${isHoveringGallery ? 'scale-100' : 'scale-0'}`}
            style={{ 
              left: cursorPos.x, 
              top: cursorPos.y, 
              transform: `translate(-50%, -50%) ${isHoveringGallery ? 'scale(1)' : 'scale(0)'}` 
            }}
          >
            Drag
          </div>

          <div ref={galleryInnerRef} className="flex gap-8 px-8 md:px-16 w-max py-10">
            {PROJECTS.map((project) => (
              <div key={project.id} className="w-[300px] md:w-[450px] group">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black">
                      <ExternalLink size={24} />
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-white/60">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="reveal-section py-32 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <h2 className="text-5xl md:text-7xl font-display font-bold">More Creations.</h2>
          <button className="group flex items-center gap-4 text-xl font-bold">
            View Archive <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all"><ArrowRight size={20} /></div>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-video bg-white/5 rounded-xl mb-6 overflow-hidden">
                <img 
                  src={`https://picsum.photos/seed/grid-${i}/800/450`} 
                  alt="Project" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-xl font-bold mb-1">Project Delta {i}</h4>
              <p className="text-white/40 text-sm">Interactive Design / 2024</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto text-center">
        <Quote className="mx-auto mb-12 text-white/20" size={64} />
        <div className="reveal-text">
          <h2 className="text-3xl md:text-5xl font-display font-medium leading-tight max-w-4xl mx-auto italic">
            <span>"Aura</span> <span>transformed</span> <span>our</span> <span>vision</span> <span>into</span> <span>a</span> <span>digital</span> <span>masterpiece.</span> <span>Their</span> <span>attention</span> <span>to</span> <span>detail</span> <span>and</span> <span>motion</span> <span>is</span> <span>unparalleled."</span>
          </h2>
        </div>
        <div className="mt-12">
          <p className="text-xl font-bold">Sarah Jenkins</p>
          <p className="text-white/40 uppercase tracking-widest text-sm mt-2">CEO, Ethereal Fragrances</p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="bg-white text-black rounded-[2rem] p-12 md:p-24 flex flex-col md:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-5xl md:text-8xl font-display font-black leading-none mb-8">Let's build something <span className="italic">extraordinary</span> together.</h2>
            <div className="flex gap-6">
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-all"><Twitter size={20} /></a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-all"><Linkedin size={20} /></a>
              </MagneticButton>
              <MagneticButton>
                <a href="#" className="w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-all"><Github size={20} /></a>
              </MagneticButton>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <form className="space-y-8">
              <div className="border-b border-black/10 pb-4">
                <label className="text-xs font-bold uppercase tracking-widest block mb-2">Your Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-transparent outline-none text-2xl font-medium" />
              </div>
              <div className="border-b border-black/10 pb-4">
                <label className="text-xs font-bold uppercase tracking-widest block mb-2">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full bg-transparent outline-none text-2xl font-medium" />
              </div>
              <div className="border-b border-black/10 pb-4">
                <label className="text-xs font-bold uppercase tracking-widest block mb-2">Message</label>
                <textarea placeholder="Tell me about your project" rows={3} className="w-full bg-transparent outline-none text-2xl font-medium resize-none" />
              </div>
              <MagneticButton className="w-full">
                <button className="w-full py-6 bg-black text-white rounded-full font-bold text-xl hover:scale-[1.02] transition-transform">
                  Send Message
                </button>
              </MagneticButton>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-white/40 text-sm">
        <div className="font-display font-black text-white text-xl">AURA.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
        <div>© 2026 Aura Creative Studio. All rights reserved.</div>
      </footer>
    </div>
  );
}
