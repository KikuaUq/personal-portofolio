import { motion } from 'framer-motion';

const Experience = () => {
  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const codingJourney = [
    {
      title: 'Full Stack Developer',
      company: 'Personal Projects',
      period: '2021 - Present',
      description: 'Building full-stack applications using the MERN stack, including a camping website with user authentication, booking system, and real-time updates.',
      technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    },
    {
      title: 'AI & Machine Learning Developer',
      company: 'Self-Taught',
      period: '2022 - Present',
      description: 'Developing AI projects including object recognition using TensorFlow in Google Colab and stock prediction models using Python.',
      technologies: ['Python', 'TensorFlow', 'Machine Learning', 'Google Colab'],
    },
    {
      title: 'Game Developer',
      company: 'Unity Projects',
      period: '2023 - Present',
      description: 'Creating 3D games using Unity and C#, focusing on game mechanics, physics, and interactive gameplay elements.',
      technologies: ['Unity', 'C#', 'Game Development', '3D Graphics'],
    },
  ];

  const education = [
    {
      degree: 'High School Student',
      institution: 'High School in Malang',
      period: '2018 - Present',
      description: 'Currently pursuing high school education while maintaining 7 years of coding experience and building various projects.',
    },
  ];

  const achievements = [
    '7+ Years of Self-Taught Coding Experience',
    'Multiple Full-Stack Web Applications',
    'AI/ML Projects with TensorFlow',
    'Game Development with Unity',
    'Proficient in 5+ Programming Languages',
  ];

  return (
    <section id="experience" className="min-h-screen py-20 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">My Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Coding Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">Coding Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent" />

              {codingJourney.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative pl-8 pb-8 last:pb-0"
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.1 }}
                    className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-primary to-accent rounded-full -translate-x-1/2"
                  />

                  {/* Experience card */}
                  <div className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h4 className="text-xl font-bold">{exp.title}</h4>
                      <span className="text-primary">•</span>
                      <span className="text-gray-400">{exp.company}</span>
                    </div>
                    <div className="text-sm text-accent mb-3">{exp.period}</div>
                    <p className="text-gray-300 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs bg-primary/20 text-primary rounded-full border border-primary/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gradient">Education</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary to-accent" />

              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="relative pl-8 pb-8 last:pb-0"
                >
                  {/* Timeline dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.4 }}
                    className="absolute left-0 top-0 w-4 h-4 bg-gradient-to-r from-secondary to-accent rounded-full -translate-x-1/2"
                  />

                  {/* Education card */}
                  <div className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                    <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                    <div className="text-sm text-secondary mb-2">{edu.institution}</div>
                    <div className="text-sm text-accent mb-3">{edu.period}</div>
                    <p className="text-gray-300">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Achievements */}
            <div className="glass rounded-xl p-6 mt-8">
              <h4 className="text-lg font-bold mb-4 text-gradient">Achievements</h4>
              <ul className="space-y-2">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={achievement}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <span className="text-accent">✓</span>
                    {achievement}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;