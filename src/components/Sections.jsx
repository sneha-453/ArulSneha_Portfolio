import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

const About = ({ data }) => (
  <section id="about">
    <div className="wrap">
      <FadeIn>
        <h2>About Me</h2>
        <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', color: 'var(--text-dim)', fontSize: '1.05rem', lineHeight: 1.8 }}>
          {data.personal.about.map((paragraph, idx) => (
            <p key={idx} style={{ marginBottom: idx !== data.personal.about.length - 1 ? '16px' : 0 }}>
              {paragraph}
            </p>
          ))}
        </div>
      </FadeIn>
    </div>
  </section>
);

const Skills = ({ data }) => {
  const categories = [
    { title: 'Development & Languages', items: data.skills.development },
    { title: 'Cloud & Infrastructure', items: data.skills.infrastructure },
    { title: 'IT Operations & Support', items: data.skills.operations },
    { title: 'Tools & Concepts', items: data.skills.tools }
  ];

  return (
    <section id="skills">
      <div className="wrap">
        <FadeIn><h2>Technical Skills</h2></FadeIn>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {categories.map((cat, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '24px', height: '100%' }}>
                <h3 style={{ fontSize: '15px', color: 'var(--text)', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--line)' }}>
                  {cat.title}
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {cat.items.map((subcat, subIdx) => (
                    <div key={subIdx}>
                      <div style={{ fontSize: '12.5px', color: 'var(--magenta)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '8px' }}>
                        {subcat.category}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {subcat.items.map((item, i) => (
                          <span key={i} style={{ fontSize: '13px', padding: '5px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--line)', color: 'var(--text-dim)' }}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = ({ data }) => (
  <section id="experience">
    <div className="wrap">
      <FadeIn><h2>Professional & IT Operations Experience</h2></FadeIn>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {data.experience.map((exp, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '28px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--grad)' }}></div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text)' }}>
                    {exp.role}
                  </h3>
                  <div style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '4px' }}>
                    <span style={{ color: 'var(--violet)', fontWeight: 500 }}>{exp.company}</span> • {exp.location}
                  </div>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-faint)', background: 'rgba(255,255,255,0.03)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--line)' }}>
                  {exp.period}
                </div>
              </div>
              
              <ul style={{ marginLeft: '18px', color: 'var(--text-dim)', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} style={{ lineHeight: 1.6 }}>{resp}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

const Projects = ({ data }) => (
  <section id="projects">
    <div className="wrap">
      <FadeIn><h2>Featured Projects</h2></FadeIn>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {data.projects.map((project, idx) => (
          <FadeIn key={idx} delay={idx * 0.1}>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default' }}
                 onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--text-faint)'; }}
                 onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--line)'; }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--magenta)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 }}>
                  {project.category}
                </span>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-faint)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-faint)'}>
                    <Github size={18} />
                  </a>
                )}
              </div>
              
              <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '12px', lineHeight: 1.3 }}>
                {project.title}
              </h3>
              
              <p style={{ color: 'var(--text-dim)', fontSize: '13.5px', marginBottom: '20px', lineHeight: 1.6 }}>
                {project.description}
              </p>
              
              <ul style={{ marginLeft: '16px', color: 'var(--text-dim)', fontSize: '13px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--line)' }}>
                {project.stack.map((tech, i) => (
                  <span key={i} style={{ fontSize: '11.5px', color: 'var(--text)', background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '12px' }}>
                    {tech}
                  </span>
                ))}
              </div>
              
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

const EducationAndInternships = ({ data }) => (
  <section id="education">
    <div className="wrap">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        
        {/* Education & Certs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <FadeIn>
            <h2>Education</h2>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '24px' }}>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.1rem', marginBottom: '4px' }}>{data.education.degree}</h3>
              <div style={{ color: 'var(--violet)', fontSize: '14px', marginBottom: '12px' }}>{data.education.institution}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-faint)', fontSize: '13px' }}>
                <span>{data.education.period}</span>
                <span>{data.education.percentage}</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 style={{ marginTop: '16px' }}>Certifications</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.certifications.map((cert, idx) => (
                <div key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '20px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>{cert.name}</h3>
                  <div style={{ color: 'var(--text-dim)', fontSize: '13px', marginBottom: '8px' }}>{cert.issuer}</div>
                  <div style={{ color: 'var(--text-faint)', fontSize: '12.5px' }}>{cert.period}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Internships */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <FadeIn>
            <h2>Internships</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.internships.map((intern, idx) => (
                <div key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '12px', padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontFamily: 'var(--display)', fontSize: '1.1rem', marginBottom: '4px' }}>{intern.role}</h3>
                      <div style={{ color: 'var(--violet)', fontSize: '14px' }}>{intern.company}</div>
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--text-faint)' }}>{intern.period}</div>
                  </div>
                  <ul style={{ marginLeft: '16px', color: 'var(--text-dim)', fontSize: '13.5px', lineHeight: 1.6 }}>
                    {intern.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

      </div>
    </div>
  </section>
);

export default function Sections({ data }) {
  return (
    <>
      <About data={data} />
      <Skills data={data} />
      <Projects data={data} />
      <Experience data={data} />
      <EducationAndInternships data={data} />
    </>
  );
}
