'use client';

import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaVuejs, FaDocker, FaGitAlt, FaBootstrap } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiNuxtdotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql, SiJest, SiGraphql, SiJavascript, SiChakraui, SiFigma, SiHeroku, SiGooglecloud, SiCypress, SiWebpack, SiVite } from 'react-icons/si';
import { Skill } from '@/types';

type SkillCategory = {
  title: string;
  skills: Skill[];
  icon: string;
};

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "⚡",
    skills: [
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Node.js', icon: 'nodejs' },
    ]
  },
  {
    title: "Frontend Frameworks",
    icon: "🎨",
    skills: [
      { name: 'React.js', icon: 'react' },
      { name: 'Vue.js', icon: 'vue' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Nuxt.js', icon: 'nuxtjs' },
    ]
  },
  {
    title: "Backend Technologies",
    icon: "⚙️",
    skills: [
      { name: 'Express.js', icon: 'express' },
      { name: 'RESTful APIs', icon: 'api' },
      { name: 'GraphQL', icon: 'graphql' },
    ]
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ]
  },
  {
    title: "UI/UX Design",
    icon: "🎯",
    skills: [
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Chakra UI', icon: 'chakra' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Figma', icon: 'figma' },
    ]
  },
  {
    title: "DevOps & Cloud",
    icon: "☁️",
    skills: [
      { name: 'Git/GitHub', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Heroku', icon: 'heroku' },
      { name: 'Google Cloud', icon: 'gcp' },
    ]
  },
  {
    title: "Testing & Tools",
    icon: "🔧",
    skills: [
      { name: 'Jest', icon: 'jest' },
      { name: 'Cypress', icon: 'cypress' },
      { name: 'Webpack', icon: 'webpack' },
      { name: 'Vite', icon: 'vite' },
    ]
  }
];

const iconMap = {
  javascript: <SiJavascript size={48} className="text-primary" />,
  typescript: <SiTypescript size={48} className="text-primary" />,
  nodejs: <FaNodeJs size={48} className="text-primary" />,
  react: <FaReact size={48} className="text-primary" />,
  vue: <FaVuejs size={48} className="text-primary" />,
  nextjs: <SiNextdotjs size={48} className="text-primary" />,
  nuxtjs: <SiNuxtdotjs size={48} className="text-primary" />,
  express: <SiExpress size={48} className="text-primary" />,
  api: <SiGraphql size={48} className="text-primary" />,
  graphql: <SiGraphql size={48} className="text-primary" />,
  mysql: <SiMysql size={48} className="text-primary" />,
  postgresql: <SiPostgresql size={48} className="text-primary" />,
  mongodb: <SiMongodb size={48} className="text-primary" />,
  tailwind: <SiTailwindcss size={48} className="text-primary" />,
  chakra: <SiChakraui size={48} className="text-primary" />,
  bootstrap: <FaBootstrap size={48} className="text-primary" />,
  figma: <SiFigma size={48} className="text-primary" />,
  git: <FaGitAlt size={48} className="text-primary" />,
  docker: <FaDocker size={48} className="text-primary" />,
  heroku: <SiHeroku size={48} className="text-primary" />,
  gcp: <SiGooglecloud size={48} className="text-primary" />,
  jest: <SiJest size={48} className="text-primary" />,
  cypress: <SiCypress size={48} className="text-primary" />,
  webpack: <SiWebpack size={48} className="text-primary" />,
  vite: <SiVite size={48} className="text-primary" />,
};

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-tr from-cyan-500/5 to-primary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-primary via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </motion.h2>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full mb-8"
          />
          
          <motion.p
            className="text-xl text-text/70 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Expertise in modern web technologies with 5+ years of hands-on experience building scalable applications.
          </motion.p>
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-16"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className="relative"
            >
              {/* Category Header */}
              <motion.div
                className="flex items-center justify-center mb-12"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="flex items-center gap-4 bg-card-bg/80 backdrop-blur-sm px-6 py-3 rounded-full border border-primary/20 shadow-lg"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <motion.span
                    className="text-3xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: categoryIndex * 0.5 }}
                  >
                    {category.icon}
                  </motion.span>
                  <h3 className="text-2xl font-bold text-text">{category.title}</h3>
                </motion.div>
              </motion.div>

              {/* Skills Grid */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1,
                      delayChildren: categoryIndex * 0.2,
                    },
                  },
                }}
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    variants={skillVariants}
                    className="group relative bg-card-bg/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-primary/20 hover:border-primary/40 transition-all duration-500"
                    whileHover={{ 
                      scale: 1.05, 
                      y: -10,
                      rotateY: 5,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Floating Particles */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-opacity duration-500" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-500/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500" />
                    
                    {/* Skill Icon */}
                    <motion.div
                      className="flex justify-center mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <motion.div
                        className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        {iconMap[skill.icon as keyof typeof iconMap] || (
                          <img src={skill.icon} alt={skill.name} className="w-12 h-12" />
                        )}
                      </motion.div>
                    </motion.div>

                    {/* Skill Name */}
                    <motion.div
                      className="text-center"
                      whileHover={{ y: -2 }}
                    >
                      <h4 className="text-lg font-semibold text-text group-hover:text-primary transition-colors duration-300">
                        {skill.name}
                      </h4>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "30px" }}
                        transition={{ delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5, duration: 0.6 }}
                        className="h-0.5 bg-gradient-to-r from-primary to-purple-500 mx-auto mt-2 rounded-full"
                      />
                    </motion.div>

                    {/* Hover Effect Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <motion.div
            className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-cyan-500/5 rounded-3xl p-8 border border-primary/20"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="text-4xl font-bold text-primary mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  5+
                </motion.div>
                <p className="text-text/70">Years Experience</p>
              </motion.div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="text-4xl font-bold text-primary mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  15+
                </motion.div>
                <p className="text-text/70">Technologies Mastered</p>
              </motion.div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="text-4xl font-bold text-primary mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  50+
                </motion.div>
                <p className="text-text/70">Projects Completed</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}