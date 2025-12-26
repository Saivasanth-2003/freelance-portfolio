import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub, FiX, FiMail, FiPhone, FiMessageCircle } from 'react-icons/fi';
import './Portfolio.scss';

const Portfolio = () => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [showModal, setShowModal] = useState(false);

  const projects = [
    {
      title: "SmartMart – General Store E-commerce Platform",
      category: "E-commerce & Business",
      description: "A fully responsive e-commerce website developed for a general store, featuring digital product listings, PWA support for mobile users, and real-time inventory and order management.",
      image: "https://cmsmart.net/images/community/8382/banner.jpg",
      technologies: ["React.js", "Node.js", "MongoDB", "PWA", "SCSS"],
      results: "Enabled product digitization and increased business revenue by 30% compared to previous offline sales.",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "2048 Clone - Flutter Puzzle Game",
      category: "Games & Automation",
      description: "A sleek and responsive 2048 puzzle game built using Flutter with cloud-based score tracking and automated leaderboard sync via AWS.",
      image: "https://images.crazygames.com/games/2048/cover_1x1-1707828857318.png?auto=format,compress&q=75&cs=strip",
      technologies: ["Flutter", "AWS", "Automation"],
      results: "Cloud-integrated gameplay with real-time score sync",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "TechFlow Portfolio Hub",
      category: "Creative & Portfolio",
      description: "A sleek and modern portfolio website tailored for tech professionals and freelancers, featuring responsive design, project showcases, and contact integrations.",
      image: "https://mir-s3-cdn-cf.behance.net/projects/404/1a19e1184177031.Y3JvcCw0NjAyLDM2MDAsMTAyLDA.jpg",
      technologies: ["React", "Firebase", "Tailwind CSS", "SCSS"],
      results: "Structured the developer's personal brand, showcased skills effectively, and strengthened confidence in frontend development.",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "StartupSphere – Company Profile & Services Website",
      category: "Business & Services",
      description: "A clean and professional website built for a small startup to showcase its services, vision, and team. The site features responsive design, animated service sections, and a dynamic structure managed via Redux.",
      image: "https://mikekhorev.com/wp-content/uploads/2021/09/consultio-business-wordpress-theme-768x576-1.jpg",
      technologies: ["React.js", "Redux", "SCSS"],
      results: "Established a professional digital identity, centralized service information, and improved engagement through a modern online presence.",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "WorkForcePro – Enterprise Employee Management system",
      category: "HR & Enterprise Solutions",
      description: "A scalable employee management system built using React for enterprise-level companies managing 10,000+ employees. Features include role-based dashboards, real-time attendance tracking, leave management, performance monitoring, and secure data operations.",
      image: "https://www.chronicle-online.co.uk/wp-content/uploads/2023/07/e5a2ec_4b8a9c4c347349cbae799fbde8d6ab6bmv2.png",
      technologies: ["React.js", "Redux", "Node.js", "MongoDB", "SCSS"],
      results: "Streamlined employee operations, reduced manual HR workload, and supported secure management of over 10,000 employee records in real-time.",
      liveUrl: "#",
      githubUrl: "#"
    }
    
  ];

  const developmentProcess = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "Understanding your requirements, goals, and target audience. Creating detailed project specifications and timelines.",
      icon: "📋"
    },
    {
      step: "02", 
      title: "Design & Prototyping",
      description: "Creating wireframes, mockups, and interactive prototypes. Ensuring user experience and visual design align with your brand.",
      icon: "🎨"
    },
    {
      step: "03",
      title: "Development & Coding",
      description: "Building your project using modern technologies and best practices. Regular updates and transparent communication throughout.",
      icon: "💻"
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      description: "Rigorous testing across devices and browsers. Performance optimization and bug fixes to ensure flawless functionality.",
      icon: "🔍"
    },
    {
      step: "05",
      title: "Deployment & Launch",
      description: "Smooth deployment to production servers. Post-launch support and maintenance to keep your project running perfectly.",
      icon: "🚀"
    }
  ];

  return (
    <div className="portfolio-page">
      {/* Contact Modal */}
      {showModal && (
        <div className="contact-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              <FiX />
            </button>
            <h2>Request Access</h2>
            <p>Please contact us to get access to this project. Fill out the form below:</p>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="What project are you interested in?" required></textarea>
              <button type="submit">Send Request</button>
            </form>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Our Portfolio</h1>
            <p>
              Real projects that transformed businesses and delivered measurable results. 
              Each project showcases our expertise in digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      

      {/* Projects */}
      <section className="portfolio-grid" ref={ref}>
        <div className="container">
          <div className="projects-list">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <div className="project-links">
                      {project.liveUrl !== "#" && project.liveUrl !== "Available on request" ? (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <FiExternalLink />
                        </a>
                      ) : (
                        <span
                          className="disabled-link"
                          title="Click to request access"
                          onClick={() => setShowModal(true)}
                        >
                          <FiExternalLink />
                        </span>
                      )}

                      {project.githubUrl !== "#" ? (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <FiGithub />
                        </a>
                      ) : (
                        <span
                          className="disabled-link"
                          title="Click to request GitHub access"
                          onClick={() => setShowModal(true)}
                        >
                          <FiGithub />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-results">
                    <strong>Results:</strong> {project.results}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Development Process Section */}
      <section className="development-process">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Our Development Process</h2>
            <p>A systematic approach to delivering exceptional digital solutions</p>
          </motion.div>
          
          <div className="process-timeline">
            {developmentProcess.map((process, index) => (
              <motion.div
                key={index}
                className="process-step"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="step-number">{process.step}</div>
                <div className="step-content">
                  <div className="step-icon">{process.icon}</div>
                  <h3>{process.title}</h3>
                  <p>{process.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Start Your Project?</h2>
            <p>Let's transform your ideas into reality. Get in touch and let's discuss how we can help you achieve your digital goals.</p>
            
            <div className="cta-buttons">
              <motion.button
                className="cta-btn primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
              >
                <FiMail />
                Start a Project
              </motion.button>
              
              <motion.button
                className="cta-btn secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
              >
                <FiMessageCircle />
                Let's Discuss
              </motion.button>
            </div>
            
            <div className="cta-info">
              <div className="info-item">
                <FiPhone />
                <span>Quick Response</span>
              </div>
              <div className="info-item">
                <FiMail />
                <span>Free Consultation</span>
              </div>
              <div className="info-item">
                <FiMessageCircle />
                <span>24/7 Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;

