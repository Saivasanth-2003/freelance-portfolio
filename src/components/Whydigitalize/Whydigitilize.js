
import React from 'react';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiClock, FiUserX, FiTrendingUp, FiZap, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import CountingNumber from './CountingNumber';
import './Transformation.scss';

const problems = [
  {
    icon: <FiAlertTriangle />,
    title: 'Losing Customers Daily',
    image: '/assets/images/problem-losing-customers.png',
    description:
      "Your outdated website drives customers away. 73% of users leave sites that don't load quickly or look professional.",
    stats: [
      { value: 40, suffix: '%', label: 'Conversion Rate', color: '#dc2626' },
      { value: 60, suffix: '%', label: 'Customer Trust', color: '#dc2626' },
    ],
  },
  {
    icon: <FiClock />,
    title: 'Wasting Time & Money',
    image: '/assets/images/problem-time-money.png',
    description:
      'Manual processes consume 15+ hours weekly. Paper-based systems slow down growth and increase errors.',
    stats: [
      { value: 15, suffix: 'hrs', label: 'Wasted Weekly', color: '#dc2626' },
      { value: 2500, prefix: '$', label: 'Monthly Loss', color: '#dc2626' },
    ],
  },
  {
    icon: <FiUserX />,
    title: 'Competition Winning',
    image: '/assets/images/problem-competition.png',
    description:
      'Tech-savvy competitors are stealing your customers with better online experiences and automation.',
    stats: [
      { value: 30, suffix: '%', label: 'Market Share', color: '#dc2626' },
      { value: 50, suffix: '%', label: 'Competitor Growth', color: '#dc2626' },
    ],
  },
];

const solutions = [
  {
    icon: <FiTrendingUp />,
    title: 'High-Converting Website',
    image: '/assets/images/solution-conversion.png',
    description:
      'Modern, fast-loading website that converts visitors into customers with AI-powered optimization.',
    stats: [
      { value: 300, suffix: '%', label: 'Conversion Rate', color: '#059669' },
      { value: 85, suffix: '%', label: 'Customer Trust', color: '#059669' },
    ],
  },
  {
    icon: <FiZap />,
    title: 'AI-Powered Automation',
    image: '/assets/images/solution-automation.png',
    description:
      'Intelligent automation that handles repetitive tasks, saving time and reducing human error.',
    stats: [
      { value: 15, suffix: 'hrs', label: 'Time Saved Weekly', color: '#059669' },
      { value: 5000, prefix: '$', label: 'Monthly Savings', color: '#059669' },
    ],
  },
  {
    icon: <FiCheckCircle />,
    title: 'Competitive Advantage',
    image: '/assets/images/solution-advantage.png',
    description:
      'Stay ahead of competition with cutting-edge technology and superior customer experience.',
    stats: [
      { value: 40, suffix: '%', label: 'Market Share', color: '#059669' },
      { value: 200, suffix: '%', label: 'Revenue Growth', color: '#059669' },
    ],
  },
];

export default function TransformationJourney({ inView }) {
  return (
    <section className="transformation-path transformation-green">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>The Digital Transformation Journey</h2>
          <p>From struggling business to digital powerhouse - your story begins here</p>
        </motion.div>

        <motion.h3
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          The Reality: What's Holding You Back
        </motion.h3>

        <div className="problems-grid">
          {problems.map((item, idx) => (
            <motion.div
              className="problem-card glass"
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={item.image} alt={item.title} className="card-illustration" />
              <div className="problem-header">
                <div className="problem-icon">{item.icon}</div>
                <h4>{item.title}</h4>
              </div>
              <div className="problem-content">
                <p className="problem-description">{item.description}</p>
                <div className="problem-stats">
                  {item.stats.map((stat, i) => (
                    <div className="stat" key={i}>
                      <span className="stat-number">
                        <CountingNumber
                          target={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          color={stat.color}
                        />
                      </span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Midway Transformation Indicator */}
        <motion.div
          className="transformation-arrow"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="arrow-icon">
            <FiArrowRight />
          </div>
          <p>Digital Transformation</p>
        </motion.div>

        <motion.h3
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          The Solution: Your Digital Future
        </motion.h3>

        <div className="solutions-grid">
          {solutions.map((item, idx) => (
            <motion.div
              className="solution-card glass"
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <img src={item.image} alt={item.title} className="card-illustration" />
              <div className="solution-header">
                <div className="solution-icon">{item.icon}</div>
                <h4>{item.title}</h4>
              </div>
              <div className="solution-content">
                <p className="solution-description">{item.description}</p>
                <div className="solution-stats">
                  {item.stats.map((stat, i) => (
                    <div className="stat" key={i}>
                      <span className="stat-number">
                        <CountingNumber
                          target={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          color={stat.color}
                        />
                      </span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
