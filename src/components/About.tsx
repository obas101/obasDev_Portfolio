'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
};

export default function About() {
  return (
    <section id="about" className="relative py-20 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl"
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
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-pink-500/10 to-primary/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
              About Me
            </span>
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto rounded-full"
          />
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Profile Picture Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative group">
              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full opacity-20 blur-lg group-hover:opacity-30 transition-opacity duration-500"
              />
              
              {/* Profile image container */}
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full"></div>
                <div className="relative w-full h-full bg-card-bg rounded-full p-2 shadow-2xl">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <Image
                      src="/profile_picture.jpeg"
                      alt="Yunusa Onivehu Obadoba"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 -right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
              >
                5+ Years
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-12 -left-6 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
              >
                Team Lead
              </motion.div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="space-y-4"
            >
              <h3 className="text-3xl font-bold text-text mb-4">
                Hello! I&apos;m <span className="text-primary">Yunusa</span>
              </h3>
              
              <p className="text-lg text-text/80 leading-relaxed">
                A passionate <strong className="text-primary">Senior React Developer and Team Lead</strong> with over 5 years of experience in designing, developing, and maintaining web applications, specializing in React.js ecosystems. Expert in building scalable platforms, integrating AI features, and leading high-performance teams.
              </p>

              <p className="text-lg text-text/80 leading-relaxed">
                Proficient in <strong className="text-purple-500">JavaScript (ES6+), TypeScript, React.js, Next.js, Vue.js</strong>, and full-stack technologies including <strong className="text-pink-500">Node.js, Express.js, GraphQL</strong>. Experienced in single-handedly developing complex applications like digital lending platforms and data-driven healthcare solutions.
              </p>

              <p className="text-lg text-text/80 leading-relaxed">
                Strong communicator with a passion for <strong className="text-cyan-500">innovation, problem-solving</strong>, and delivering high-performance solutions. Experienced in leading teams, building scalable platforms, and integrating <strong className="text-primary">AI features</strong> into modern web applications.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Skills grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="group bg-card-bg/50 backdrop-blur-sm border border-primary/10 hover:border-primary/30 rounded-xl p-6 transition-all duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-500 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                F
              </div>
              <h3 className="text-xl font-semibold text-text ml-4">Frontend Mastery</h3>
            </div>
            <ul className="text-text/80 space-y-2">
              <li className="flex items-center"><span className="text-primary mr-2">▸</span> React.js, Vue.js, Next.js, Nuxt.js</li>
              <li className="flex items-center"><span className="text-primary mr-2">▸</span> TypeScript, JavaScript (ES6+)</li>
              <li className="flex items-center"><span className="text-primary mr-2">▸</span> Tailwind CSS, Chakra UI, Bootstrap</li>
              <li className="flex items-center"><span className="text-primary mr-2">▸</span> State Management (Redux, Vuex)</li>
            </ul>
          </motion.div>
          
          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="group bg-card-bg/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 rounded-xl p-6 transition-all duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                B
              </div>
              <h3 className="text-xl font-semibold text-text ml-4">Backend & Database</h3>
            </div>
            <ul className="text-text/80 space-y-2">
              <li className="flex items-center"><span className="text-purple-500 mr-2">▸</span> Node.js, Express.js, RESTful APIs</li>
              <li className="flex items-center"><span className="text-purple-500 mr-2">▸</span> MySQL, PostgreSQL, MongoDB</li>
              <li className="flex items-center"><span className="text-purple-500 mr-2">▸</span> GraphQL, WebSocket, JWT</li>
              <li className="flex items-center"><span className="text-purple-500 mr-2">▸</span> API Design & Integration</li>
            </ul>
          </motion.div>

          <motion.div
            variants={cardVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="group bg-card-bg/50 backdrop-blur-sm border border-pink-500/10 hover:border-pink-500/30 rounded-xl p-6 transition-all duration-300 md:col-span-2 lg:col-span-1"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-primary rounded-lg flex items-center justify-center text-white text-xl font-bold">
                T
              </div>
              <h3 className="text-xl font-semibold text-text ml-4">Tools & DevOps</h3>
            </div>
            <ul className="text-text/80 space-y-2">
              <li className="flex items-center"><span className="text-pink-500 mr-2">▸</span> Git, Docker, CI/CD Pipelines</li>
              <li className="flex items-center"><span className="text-pink-500 mr-2">▸</span> Jest, Cypress, Testing Libraries</li>
              <li className="flex items-center"><span className="text-pink-500 mr-2">▸</span> AWS, Heroku, Google Cloud</li>
              <li className="flex items-center"><span className="text-pink-500 mr-2">▸</span> Agile, Scrum, Team Leadership</li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Experience timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-3xl font-bold text-text mb-8">My Journey</h3>
          <div className="flex flex-wrap justify-center items-center gap-4 text-text/70">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-primary/10 px-4 py-2 rounded-full border border-primary/20"
            >
              Chisquares (2023-Present)
            </motion.div>
            <div className="text-primary">→</div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20"
            >
              Sterling Bank (2022-2023)
            </motion.div>
            <div className="text-purple-500">→</div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="bg-pink-500/10 px-4 py-2 rounded-full border border-pink-500/20"
            >
              Freelance (2022-Present)
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}