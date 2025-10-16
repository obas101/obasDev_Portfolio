'use client';

import { motion, Variants } from 'framer-motion';

const text = "Yunusa Onivehu Obadoba";
const textVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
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
      type: "spring",
      stiffness: 100
    }
  },
};

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-card-bg">
      {/* Enhanced animated background gradient */}
      <motion.div 
        animate={{
          background: [
            "linear-gradient(135deg, var(--primary)/10, transparent, var(--primary)/5)",
            "linear-gradient(225deg, transparent, var(--primary)/15, transparent)",
            "linear-gradient(135deg, var(--primary)/10, transparent, var(--primary)/5)"
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0"
      />
      
      {/* Multiple floating orbs with complex animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Primary orb */}
        <motion.div
          animate={{
            x: [0, 120, -30, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.3, 0.8, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-40 h-40 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full blur-2xl"
        />
        
        {/* Secondary orb */}
        <motion.div
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 80, -20, 0],
            scale: [1, 0.7, 1.4, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-3/4 right-1/3 w-56 h-56 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-full blur-3xl"
        />
        
        {/* Tertiary orb */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -100, 60, 0],
            scale: [1, 1.2, 0.9, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6,
          }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-r from-pink-500/10 to-primary/15 rounded-full blur-2xl"
        />
        
        {/* Additional small orbs */}
        <motion.div
          animate={{
            x: [0, -60, 30, 0],
            y: [0, 40, -80, 0],
            opacity: [0.3, 0.8, 0.2, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 8,
          }}
          className="absolute top-1/2 left-1/6 w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-xl"
        />
        
        <motion.div
          animate={{
            x: [0, 40, -70, 0],
            y: [0, -30, 90, 0],
            opacity: [0.2, 0.6, 0.1, 0.2],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 12,
          }}
          className="absolute bottom-1/3 left-2/3 w-32 h-32 bg-gradient-to-r from-yellow-500/15 to-orange-500/15 rounded-full blur-xl"
        />
      </div>

      {/* Sparkle particles for magical effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Larger glowing particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`glow-${i}`}
            className="absolute w-2 h-2 bg-primary/60 rounded-full blur-sm"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
            }}
            animate={{
              scale: [0.5, 1.5, 0.5],
              opacity: [0.3, 0.8, 0.3],
              x: [0, (Math.random() - 0.5) * 50, 0],
              y: [0, (Math.random() - 0.5) * 50, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Enhanced Main heading with 3D effect */}
        <motion.div className="mb-12 relative">
          {/* Glowing background text effect */}
          <motion.h1
            className="absolute inset-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-primary/20 blur-sm leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 2 }}
          >
            {text}
          </motion.h1>
          
          {/* Main text with letter animation */}
          <motion.h1
            className="relative text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 text-text leading-tight"
            variants={textVariants}
            initial="hidden"
            animate="visible"
          >
            {text.split(' ').map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-3 md:mr-4 lg:mr-6 whitespace-nowrap">
                {word.split('').map((char, charIndex) => (
                  <motion.span
                    key={`${wordIndex}-${charIndex}`}
                    variants={letterVariants}
                    className="inline-block hover:text-primary transition-colors duration-300 cursor-default"
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: [0, -5, 5, 0],
                      textShadow: "0px 0px 8px rgba(120, 119, 198, 0.8)"
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>
          
          {/* Enhanced animated underline with particles */}
          <div className="relative flex justify-center">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
              className="h-1 bg-gradient-to-r from-primary via-purple-500 to-cyan-500 rounded-full max-w-md relative"
            >
              {/* Animated particles on the line */}
              <motion.div
                animate={{ x: [-20, 320, -20] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-1 w-3 h-3 bg-primary rounded-full blur-sm"
              />
              <motion.div
                animate={{ x: [320, -20, 320] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-1 w-2 h-2 bg-purple-500 rounded-full blur-sm"
              />
            </motion.div>
          </div>
          
          {/* Enhanced floating sparkles around the name */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full ${
                i % 3 === 0 
                  ? 'w-2 h-2 bg-primary shadow-lg shadow-primary/50' 
                  : i % 3 === 1 
                  ? 'w-1.5 h-1.5 bg-purple-400 shadow-md shadow-purple-400/50' 
                  : 'w-1 h-1 bg-cyan-400 shadow-sm shadow-cyan-400/50'
              }`}
              style={{
                top: `${15 + Math.random() * 70}%`,
                left: `${5 + Math.random() * 90}%`,
              }}
              animate={{
                scale: [0, 1.2, 0],
                opacity: [0, 0.9, 0],
                rotate: [0, 360],
                x: [0, (Math.random() - 0.5) * 30, 0],
                y: [0, (Math.random() - 0.5) * 30, 0],
              }}
              transition={{
                duration: 2.5 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            />
          ))}
          
          {/* Shooting stars effect */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute w-0.5 h-8 bg-gradient-to-b from-primary to-transparent"
              style={{
                top: `${Math.random() * 50}%`,
                left: `${Math.random() * 100}%`,
                rotate: `${Math.random() * 360}deg`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: Math.random() * 8 + 2,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>

        {/* Enhanced Subtitle with animated badges */}
        <motion.div
          variants={itemVariants}
          className="mb-12 space-y-6"
        >
          {/* Main role with animated gradient */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
          >
            <motion.p
              className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4"
              initial={{ backgroundPosition: "0% 50%" }}
              animate={{ backgroundPosition: "100% 50%" }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
              style={{
                background: "linear-gradient(90deg, var(--color-primary), #8b5cf6, #06b6d4, var(--color-primary))",
                backgroundSize: "200% 200%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Senior React Developer & Team Lead
            </motion.p>
          </motion.div>
          
          {/* Location and experience badges */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 text-lg md:text-xl lg:text-2xl text-text/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <motion.div
              className="flex items-center gap-2 bg-card-bg/50 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20"
              whileHover={{ scale: 1.05, borderColor: "var(--color-primary)" }}
            >
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="text-2xl"
              >
                🌍
              </motion.span>
              <span>Abuja, Nigeria</span>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2 bg-card-bg/50 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20"
              whileHover={{ scale: 1.05, borderColor: "var(--color-primary)" }}
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-2xl"
              >
                ⚡
              </motion.span>
              <span>5+ Years Experience</span>
            </motion.div>
            
            <motion.div
              className="flex items-center gap-2 bg-card-bg/50 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20"
              whileHover={{ scale: 1.05, borderColor: "var(--color-primary)" }}
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-2xl"
              >
                🚀
              </motion.span>
              <span>Performance Expert</span>
            </motion.div>
          </motion.div>
          
          {/* Specialization tags */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            {['React.js', 'Vue.js', 'Next.js', 'TypeScript', 'Team Leadership'].map((skill, index) => (
              <motion.span
                key={skill}
                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20 hover:border-primary/40 transition-colors duration-300"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.2 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced CTA Buttons with advanced effects */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.a
            href="#contact"
            className="group relative px-8 py-4 bg-gradient-to-r from-primary to-purple-500 text-white rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden min-w-[200px] text-center"
            whileHover={{ 
              scale: 1.05,
              y: -2,
              boxShadow: [
                "0 20px 40px rgba(120, 119, 198, 0.4)",
                "0 25px 50px rgba(120, 119, 198, 0.6)",
                "0 20px 40px rgba(120, 119, 198, 0.4)"
              ]
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.5 }}
            />
            
            {/* Rotating border effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent, rgba(255,255,255,0.3), transparent)"
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />
            
            {/* Button content */}
            <motion.span 
              className="relative z-10 flex items-center justify-center gap-2"
              whileHover={{ x: 2 }}
            >
              <motion.span
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💬
              </motion.span>
              Get in Touch
            </motion.span>
            
            {/* Multiple ripple effects */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border-2 border-white/30"
                initial={{ scale: 1, opacity: 0 }}
                whileHover={{
                  scale: [1, 1.2, 1.4],
                  opacity: [0, 0.6, 0],
                }}
                transition={{ 
                  duration: 0.8,
                  delay: i * 0.1,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              />
            ))}
          </motion.a>
          
          <motion.a
            href="#projects"
            className="group relative px-8 py-4 border-2 border-primary text-primary rounded-full text-lg font-semibold hover:text-white transition-all duration-500 overflow-hidden min-w-[200px] text-center backdrop-blur-sm bg-card-bg/30"
            whileHover={{ 
              scale: 1.05,
              y: -2,
              borderColor: "var(--color-primary)",
              boxShadow: [
                "0 10px 20px rgba(120, 119, 198, 0.2)",
                "0 15px 30px rgba(120, 119, 198, 0.4)",
                "0 10px 20px rgba(120, 119, 198, 0.2)"
              ]
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated background fill */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-cyan-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.5 }}
            />
            
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 180deg, transparent, rgba(120, 119, 198, 0.4), transparent)"
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />
            
            {/* Button content */}
            <motion.span 
              className="relative z-10 flex items-center justify-center gap-2"
              whileHover={{ x: 2 }}
            >
              <motion.span
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🚀
              </motion.span>
              View My Work
            </motion.span>
            
            {/* Pulsing border effect */}
            <motion.div
              className="absolute inset-0 rounded-full border border-primary/50"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.a>
        </motion.div>
        
        {/* Achievement indicators
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-24"
        >
          <motion.div
            className="text-center"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="text-3xl font-bold text-primary mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              50+
            </motion.div>
            <p className="text-text/60 text-sm">Projects Delivered</p>
          </motion.div>
          
          <motion.div
            className="text-center"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="text-3xl font-bold text-primary mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              30%
            </motion.div>
            <p className="text-text/60 text-sm">Performance Boost</p>
          </motion.div>
          
          <motion.div
            className="text-center"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              className="text-3xl font-bold text-primary mb-1"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              5+
            </motion.div>
            <p className="text-text/60 text-sm">Years Leading Teams</p>
          </motion.div>
        </motion.div> */}

        {/* Enhanced scroll indicator with effects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="fixed bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer group z-30"
          onClick={() => {
            const aboutSection = document.getElementById('about') || document.querySelector('[id*="about"]');
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
            }
          }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          {/* Glowing ring effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20 blur-lg"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-7 h-12 border-2 border-text/60 group-hover:border-primary rounded-full flex justify-center items-start pt-2 transition-colors duration-300 bg-card-bg/30 backdrop-blur-sm"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2
              }}
              className="w-1.5 h-4 bg-text/70 group-hover:bg-primary rounded-full transition-colors duration-300 shadow-sm shadow-primary/50"
            />
            
            {/* Animated particles around scroll indicator */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary/60 rounded-full"
                style={{
                  top: `${20 + i * 15}%`,
                  left: i % 2 === 0 ? '-10px' : 'calc(100% + 6px)',
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5],
                  y: [0, 10, 20],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
            className="text-xs text-text/50 group-hover:text-text/70 mt-3 text-center font-light transition-colors duration-300"
          >
            Scroll to explore
          </motion.p>
        </motion.div>
        
        {/* Floating quick navigation dots */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20 space-y-4 hidden lg:block"
        >
          {['Hero', 'About', 'Skills', 'Projects', 'Contact'].map((section, index) => (
            <motion.button
              key={section}
              className="group relative w-3 h-3 rounded-full bg-text/30 hover:bg-primary transition-colors duration-300"
              whileHover={{ scale: 1.5 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => {
                const element = document.getElementById(section.toLowerCase());
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <motion.div
                className="absolute right-6 top-1/2 transform -translate-y-1/2 px-2 py-1 bg-card-bg/90 backdrop-blur-sm text-text text-xs rounded border border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                initial={{ x: 10 }}
                whileHover={{ x: 0 }}
              >
                {section}
              </motion.div>
              
              {/* Active indicator */}
              {index === 0 && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-primary"
                  layoutId="activeSection"
                />
              )}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}