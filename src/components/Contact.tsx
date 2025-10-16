'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 0.8, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-cyan-500/10 to-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-bl from-purple-500/5 to-pink-500/5 rounded-full blur-2xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-primary via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Let&apos;s Connect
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
            Ready to bring your ideas to life? I&apos;m excited to connect with you and discuss how we can create something amazing together.
          </motion.p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Get In Touch Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02, 
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className="group relative bg-card-bg/80 backdrop-blur-sm p-8 rounded-3xl border border-primary/20 hover:border-primary/40 shadow-xl transition-all duration-500"
            >
              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-opacity duration-500" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-purple-500/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500" />
              
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-gradient-to-r from-primary to-purple-500 rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-3xl"
                >
                  💬
                </motion.div>
              </motion.div>
              
              <motion.h3 
                className="text-2xl font-bold text-text mb-6 text-center lg:text-left"
                variants={itemVariants}
              >
                Get In Touch
              </motion.h3>
              
              <motion.div className="space-y-4" variants={itemVariants}>
                <motion.div 
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors duration-300 group/item"
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="text-2xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    📧
                  </motion.div>
                  <div>
                    <p className="text-text/60 text-sm">Email</p>
                    <a 
                      href="mailto:obadobay@gmail.com"
                      className="text-text font-medium group-hover/item:text-primary transition-colors"
                    >
                      obadobay@gmail.com
                    </a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors duration-300 group/item"
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="text-2xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    📱
                  </motion.div>
                  <div>
                    <p className="text-text/60 text-sm">Phone</p>
                    <a 
                      href="tel:+2348062522014"
                      className="text-text font-medium group-hover/item:text-primary transition-colors"
                    >
                      +234 806 252 2014
                    </a>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors duration-300 group/item"
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="text-2xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    📍
                  </motion.div>
                  <div>
                    <p className="text-text/60 text-sm">Location</p>
                    <p className="text-text font-medium">Abuja, Nigeria</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Connect Online Card */}
            <motion.div
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02, 
                y: -10,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
              }}
              className="group relative bg-card-bg/80 backdrop-blur-sm p-8 rounded-3xl border border-primary/20 hover:border-primary/40 shadow-xl transition-all duration-500"
            >
              {/* Floating Elements */}
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-500/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-opacity duration-500" />
              <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-primary/30 rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500" />
              
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-primary rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0"
              >
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="text-3xl"
                >
                  🌐
                </motion.div>
              </motion.div>
              
              <motion.h3 
                className="text-2xl font-bold text-text mb-6 text-center lg:text-left"
                variants={itemVariants}
              >
                Connect Online
              </motion.h3>
              
              <motion.div className="space-y-4" variants={itemVariants}>
                <motion.a
                  href="https://github.com/obas101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors duration-300 group/link"
                  whileHover={{ x: 5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className="text-2xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    🐙
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-text/60 text-sm">GitHub</p>
                    <p className="text-text font-medium group-hover/link:text-primary transition-colors">
                      github.com/obas101
                    </p>
                  </div>
                  <motion.svg
                    className="w-5 h-5 text-text/40 group-hover/link:text-primary transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </motion.svg>
                </motion.a>
                
                <motion.a
                  href="https://linkedin.com/in/obas101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5 hover:bg-primary/10 transition-colors duration-300 group/link"
                  whileHover={{ x: 5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className="text-2xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    💼
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-text/60 text-sm">LinkedIn</p>
                    <p className="text-text font-medium group-hover/link:text-primary transition-colors">
                      linkedin.com/in/obas101
                    </p>
                  </div>
                  <motion.svg
                    className="w-5 h-5 text-text/40 group-hover/link:text-primary transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </motion.svg>
                </motion.a>
                
                <motion.div 
                  className="flex items-center gap-4 p-3 rounded-xl bg-primary/5"
                  whileHover={{ x: 5 }}
                >
                  <motion.div 
                    className="text-2xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    🌍
                  </motion.div>
                  <div>
                    <p className="text-text/60 text-sm">Available for</p>
                    <p className="text-text font-medium">Remote & On-site Projects</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
          
          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-cyan-500/5 rounded-3xl p-8 mb-8 border border-primary/20"
            >
              <motion.h3
                className="text-2xl font-bold text-text mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                Ready to start your project?
              </motion.h3>
              <motion.p
                className="text-text/70 mb-6 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                Whether you need a complete web application, performance optimization, or technical leadership, I&apos;m here to help bring your vision to reality.
              </motion.p>
            </motion.div>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="mailto:obadobay@gmail.com"
                className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-purple-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Button background animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span 
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 2 }}
                >
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ✉️
                  </motion.span>
                  Email Me
                </motion.span>
              </motion.a>
              
              <motion.a
                href="tel:+2348062522014"
                className="group relative inline-flex items-center justify-center gap-3 border-2 border-primary text-primary hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 overflow-hidden"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Button background animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary to-purple-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span 
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 2 }}
                >
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    📞
                  </motion.span>
                  Call Me
                </motion.span>
              </motion.a>
            </motion.div>
            
            {/* Additional Info */}
            <motion.div
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-center p-4"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="text-3xl mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⚡
                </motion.div>
                <h4 className="text-lg font-semibold text-text mb-1">Quick Response</h4>
                <p className="text-text/60 text-sm">Usually respond within 2-4 hours</p>
              </motion.div>
              
              <motion.div
                className="text-center p-4"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="text-3xl mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  🎯
                </motion.div>
                <h4 className="text-lg font-semibold text-text mb-1">Free Consultation</h4>
                <p className="text-text/60 text-sm">30-minute project discussion</p>
              </motion.div>
              
              <motion.div
                className="text-center p-4"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="text-3xl mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  🚀
                </motion.div>
                <h4 className="text-lg font-semibold text-text mb-1">Fast Delivery</h4>
                <p className="text-text/60 text-sm">Agile development approach</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}