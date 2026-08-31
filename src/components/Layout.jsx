import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Phone, Linkedin, Github, FileText, ExternalLink } from 'lucide-react';

const Navbar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showResumes, setShowResumes] = useState(false);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' }
  ];

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px' }}>
        <a href="#" className="brand" style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '18px' }}>
          Arul <span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Sneha</span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', gap: '26px', fontSize: '14px', alignItems: 'center' }} className="nav-desktop">
          {links.map((link) => (
            <a key={link.label} href={link.href} style={{ color: 'var(--text-dim)', transition: 'color 0.2s' }} 
               onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text)'} 
               onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}>
              {link.label}
            </a>
          ))}
          
          <div style={{ position: 'relative' }} onMouseLeave={() => setShowResumes(false)}>
            <button 
              className="btn btn-ghost" 
              style={{ padding: '8px 16px', fontSize: '13px' }}
              onMouseEnter={() => setShowResumes(true)}
              onClick={() => setShowResumes(!showResumes)}
            >
              <FileText size={16} /> Resumes
            </button>
            
            <AnimatePresence>
              {showResumes && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: 10 }}
                  style={{ position: 'absolute', right: 0, top: '100%', marginTop: '8px', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '8px', padding: '8px', minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '4px' }}
                >
                  {data.personal.resumes.map((resume, idx) => (
                    <a key={idx} href={resume.path} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', fontSize: '13px', color: 'var(--text-dim)', borderRadius: '6px', transition: 'background 0.2s' }}
                       onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text)'; }}
                       onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-dim)'; }}>
                      <FileText size={14} /> {resume.name}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button className="nav-mobile-btn" style={{ display: 'block', background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', borderTop: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', padding: '16px 24px', gap: '16px' }}>
              {links.map((link) => (
                <a key={link.label} href={link.href} style={{ color: 'var(--text)', fontSize: '15px' }} onClick={() => setIsOpen(false)}>{link.label}</a>
              ))}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-faint)' }}>Download Resumes</span>
                {data.personal.resumes.map((resume, idx) => (
                  <a key={idx} href={resume.path} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <FileText size={16} /> {resume.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        @media (min-width: 768px) {
          .nav-desktop { display: flex !important; }
          .nav-mobile-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
};

const Footer = ({ data }) => {
  return (
    <footer id="contact" style={{ padding: '80px 0 40px', borderTop: '1px solid var(--line)', textAlign: 'center' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--magenta)', textTransform: 'uppercase', marginBottom: '18px' }}>Contact</div>
          <h2>Let's Build Something</h2>
          <p style={{ color: 'var(--text-dim)', maxWidth: '500px', margin: '0 auto 36px', fontSize: '1.05rem' }}>
            Open to entry-level roles spanning Full Stack Java Development, AWS Cloud Infrastructure, and IT Service Desk/Operations. Let's talk about how I can contribute to your team.
          </p>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '50px' }}>
            <a className="btn btn-primary" href={`mailto:${data.personal.email}`}>
              <Mail size={18} /> Email Me
            </a>
            <a className="btn btn-ghost" href={`tel:${data.personal.phone.replace(/\\s/g, '')}`}>
              <Phone size={18} /> {data.personal.phone}
            </a>
            <a className="btn btn-ghost" href={data.personal.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a className="btn btn-ghost" href={data.personal.github} target="_blank" rel="noopener noreferrer">
              <Github size={18} /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
      
      <div style={{ fontSize: '13px', color: 'var(--text-faint)', paddingTop: '24px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', maxWidth: '960px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
        <span>© {new Date().getFullYear()} {data.personal.name}</span>
        <span>{data.personal.location}</span>
      </div>
    </footer>
  );
};

const Hero = ({ data }) => {
  return (
    <section className="hero" style={{ padding: '100px 0 80px', textAlign: 'center', borderTop: 'none' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--magenta)', textTransform: 'uppercase', marginBottom: '24px' }}>
            {data.personal.role}
          </div>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.15, marginBottom: '24px', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
            Building <span style={{ background: 'var(--grad)', WebkitBackgroundClip: 'text', color: 'transparent' }}>robust systems</span> from development to deployment.
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.7 }}>
            Bridging the gap between software development and IT operations with hands-on experience in Java, React, AWS, DevOps automation, and Service Desk incident management.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="#contact">Get in Touch</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default function Layout({ data, children }) {
  return (
    <>
      <Navbar data={data} />
      <Hero data={data} />
      <main>{children}</main>
      <Footer data={data} />
    </>
  );
}
