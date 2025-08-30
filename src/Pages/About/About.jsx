import React, { useState, useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const skills = {
    frontend: [
      { name: 'React', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'HTML/CSS', level: 95 },
      { name: 'Vue.js', level: 80 },
      { name: 'Angular', level: 75 },
      { name: 'TypeScript', level: 85 },
      { name: 'Redux', level: 85 },
      { name: 'SASS/SCSS', level: 90 }
    ],
    backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'Django', level: 75 },
      { name: 'PHP', level: 70 },
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 75 }
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 70 },
      { name: 'Webpack', level: 80 },
      { name: 'Figma', level: 85 },
      { name: 'Jest', level: 80 },
      { name: 'Firebase', level: 75 }
    ]
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates',
      technologies: ['Vue.js', 'Firebase', 'Vuex', 'SCSS'],
      link: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Real-time weather application with interactive maps and forecasts',
      technologies: ['React', 'OpenWeather API', 'Chart.js', 'Leaflet'],
      link: '#'
    },
    {
      title: 'Social Media Analytics',
      description: 'Dashboard for tracking and analyzing social media performance',
      technologies: ['Angular', 'Python', 'Django', 'D3.js'],
      link: '#'
    }
  ];

  const experiences = [
    {
      role: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      period: '2021 - Present',
      description: 'Led development of multiple web applications, implemented CI/CD pipelines, and mentored junior developers.'
    },
    {
      role: 'Frontend Developer',
      company: 'Digital Solutions LLC',
      period: '2019 - 2021',
      description: 'Developed responsive web applications using React and Vue.js, collaborated with UX designers.'
    },
    {
      role: 'Web Developer',
      company: 'Creative Web Agency',
      period: '2017 - 2019',
      description: 'Built client websites using HTML, CSS, JavaScript and various CMS platforms.'
    }
  ];

  const certifications = [
    { name: 'AWS Certified Developer', issuer: 'Amazon Web Services', year: 2022 },
    { name: 'React Developer Certification', issuer: 'Meta', year: 2021 },
    { name: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', year: 2020 },
    { name: 'Full Stack Web Development', issuer: 'The Odin Project', year: 2019 }
  ];

  return (
    <div className="about-container" ref={sectionRef}>
      <div className={`about-hero ${isVisible ? 'fade-in' : ''}`}>
        <div className="hero-content">
          <div className="profile-image-container">
            <div className="profile-image">
              <div className="image-placeholder">
                <span>KP</span>
              </div>
              <div className="image-overlay"></div>
            </div>
            <div className="decoration-circle circle-1"></div>
            <div className="decoration-circle circle-2"></div>
            <div className="decoration-circle circle-3"></div>
          </div>
          <div className="hero-text">
            <h1>Krishna Patil Rajput</h1>
            <h2>Full Stack Developer</h2>
            <p>Creating beautiful, functional, and responsive web applications with modern technologies</p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Hire Me</a>
              <a href="https://www.linkedin.com/posts/krishna-patil-rajput-b66b03340_hi-linkedin-im-krishna-patil-rajput-a-activity-7354165496759435267-BV-V?utm_source=share&utm_medium=member_android&rcm=ACoAAFWX3r4BoZNXBTYw6j3bpV0Im06Tru2b56A" 
                 className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Hello! I'm Krishna Patil Rajput, a passionate full-stack developer with over 5 years of experience 
                building web applications. I specialize in JavaScript technologies across the whole stack 
                (React.js, Node.js, Express.js, MongoDB).
              </p>
              <p>
                I enjoy creating solutions that are not only visually appealing but also highly functional 
                and user-friendly. My approach combines technical expertise with an eye for design to deliver 
                exceptional digital experiences.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open source projects, learning new technologies, 
                or sharing knowledge through technical blogs and tutorials.
              </p>
            </div>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Name:</span>
                <span className="detail-value">Krishna Patil Rajput</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">Krishnaajaysing.patil@matoshri.edu.in</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">+91 none</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Maharashtra, India</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Availability:</span>
                <span className="detail-value">Open for opportunities</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section">
          <h2 className="section-title">My Skills</h2>
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              Technical Skills
            </button>
            <button 
              className={`tab ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              Projects
            </button>
            <button 
              className={`tab ${activeTab === 'experience' ? 'active' : ''}`}
              onClick={() => setActiveTab('experience')}
            >
              Experience
            </button>
            <button 
              className={`tab ${activeTab === 'certifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('certifications')}
            >
              Certifications
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'skills' && (
              <div className="skills-content">
                <div className="skill-category">
                  <h3>Frontend Development</h3>
                  <div className="skills-grid">
                    {skills.frontend.map((skill, index) => (
                      <div key={index} className="skill-item">
                        <div className="skill-header">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress" 
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h3>Backend Development</h3>
                  <div className="skills-grid">
                    {skills.backend.map((skill, index) => (
                      <div key={index} className="skill-item">
                        <div className="skill-header">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress" 
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="skill-category">
                  <h3>Tools & Technologies</h3>
                  <div className="skills-grid">
                    {skills.tools.map((skill, index) => (
                      <div key={index} className="skill-item">
                        <div className="skill-header">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div 
                            className="skill-progress" 
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="projects-content">
                <div className="projects-grid">
                  {projects.map((project, index) => (
                    <div key={index} className="project-card">
                      <div className="project-image">
                        <div className="project-overlay">
                          <a href={project.link} className="project-link">View Project</a>
                        </div>
                      </div>
                      <div className="project-info">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <div className="project-technologies">
                          {project.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="tech-tag">{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="experience-content">
                <div className="timeline">
                  {experiences.map((exp, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h3>{exp.role}</h3>
                        <h4>{exp.company} • {exp.period}</h4>
                        <p>{exp.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="certifications-content">
                <div className="certifications-grid">
                  {certifications.map((cert, index) => (
                    <div key={index} className="certification-card">
                      <div className="certification-icon">
                        <i className="fas fa-certificate"></i>
                      </div>
                      <div className="certification-info">
                        <h3>{cert.name}</h3>
                        <p>{cert.issuer} • {cert.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>Krishnaajaysing.patil@matoshri.edu.in</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="contact-details">
                  <h3>Phone</h3>
                  <p>+91 none</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="contact-details">
                  <h3>Location</h3>
                  <p>Maharashtra, India</p>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;