'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useState, useEffect } from 'react';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

const navItems = [
  { name: 'Home', href: '#hero', icon: '🏠' },
  { name: 'About', href: '#about', icon: '👨‍💻' },
  { name: 'Projects', href: '#projects', icon: '🚀' },
  { name: 'Skills', href: '#skills', icon: '⚡' },
  { name: 'Contact', href: '#contact', icon: '📬' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
};

const logoVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
};

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    setMounted(true);
    
    // Handle scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Handle active section detection
    const handleSectionDetection = () => {
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleSectionDetection);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleSectionDetection);
    };
  }, []);

  return (
    <>
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-card-bg/95 backdrop-blur-xl shadow-2xl border-b border-primary/10' 
            : 'bg-transparent'
        }`}
      >
        {/* Animated gradient border */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + Math.random() * 40}%`,
              }}
              animate={{
                y: [0, -10, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Enhanced Logo */}
            <motion.div
              variants={logoVariants}
              className="relative group"
            >
              <motion.div
                className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                YO
              </motion.div>
              
              {/* Glowing effect on hover */}
              <motion.div
                className="absolute inset-0 text-2xl lg:text-3xl font-bold text-primary/20 blur-sm"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                Yunusa Obadoba
              </motion.div>
              
              {/* Animated underline */}
              <motion.div
                className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-cyan-400 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  variants={itemVariants}
                  custom={index}
                >
                  <Link
                    href={item.href}
                    className={`relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 group ${
                      activeSection === item.href.substring(1)
                        ? 'text-primary bg-primary/10 shadow-lg shadow-primary/20'
                        : 'text-text hover:text-primary hover:bg-primary/5'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <motion.span
                      className="flex items-center gap-2"
                      whileHover={{ x: 2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.span
                        animate={{ 
                          rotate: activeSection === item.href.substring(1) ? [0, 10, -10, 0] : 0,
                          scale: activeSection === item.href.substring(1) ? [1, 1.1, 1] : 1
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {item.icon}
                      </motion.span>
                      {item.name}
                    </motion.span>
                    
                    {/* Active indicator */}
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-primary/30"
                        layoutId="activeNavItem"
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
                    )}
                    
                    {/* Hover effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </Link>
                </motion.div>
              ))}
              
              {/* Download CV Button */}
              <motion.a
                variants={itemVariants}
                href="/Yunusa-Obadoba-CV-2025.pdf"
                download="Yunusa-Obadoba-CV-2025.pdf"
                className="relative px-4 py-2 ml-4 rounded-full bg-gradient-to-r from-primary to-purple-500 text-white text-sm font-medium transition-all duration-300 group overflow-hidden hover:shadow-lg hover:shadow-primary/25"
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: "0 10px 25px rgba(120, 119, 198, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.4 }}
                />
                
                <motion.span 
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 1 }}
                  
                >
                  <motion.span
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    📄
                  </motion.span>
                  Download CV
                </motion.span>
                
                {/* Subtle ripple effect */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-white/20"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.a>

              {/* Enhanced Theme Toggle */}
              {mounted && (
                <motion.button
                  variants={itemVariants}
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="relative p-3 ml-4 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 group overflow-hidden"
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Toggle theme"
                >
                  {/* Rotating background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  />
                  
                  <motion.div
                    className="relative z-10"
                    animate={{ 
                      rotate: theme === 'dark' ? 0 : 180,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 0.5 },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                  >
                    {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
                  </motion.div>
                  
                  {/* Ripple effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary/30"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              variants={itemVariants}
              className="md:hidden p-2 rounded-lg text-text hover:text-primary hover:bg-primary/10 transition-colors duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden"
          >
            <motion.div 
              className="bg-card-bg/95 backdrop-blur-xl border-b border-primary/10 shadow-2xl"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Mobile menu gradient border */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              
              <div className="px-4 py-6 space-y-6">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        activeSection === item.href.substring(1)
                          ? 'text-primary bg-primary/10 shadow-lg shadow-primary/20'
                          : 'text-text hover:text-primary hover:bg-primary/5'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <motion.span
                        animate={{ 
                          rotate: activeSection === item.href.substring(1) ? [0, 10, -10, 0] : 0,
                          scale: activeSection === item.href.substring(1) ? [1, 1.1, 1] : 1
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-xl"
                      >
                        {item.icon}
                      </motion.span>
                      <span className="font-medium">{item.name}</span>
                      
                      {activeSection === item.href.substring(1) && (
                        <motion.div
                          className="ml-auto w-2 h-2 bg-primary rounded-full"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.7, 1, 0.7],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
                
                {/* Mobile Download CV Button */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                  className="pt-2"
                >
                  <motion.a
                    href="/resume.pdf"
                    download="Yunusa_Obadoba_CV.pdf"
                    className="flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-purple-500 text-white font-medium transition-all duration-300 group overflow-hidden"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    <motion.span
                      className="relative z-10 text-xl"
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      📄
                    </motion.span>
                    <span className="relative z-10">Download CV</span>
                  </motion.a>
                </motion.div>
                
                {/* Mobile Theme Toggle */}
                {mounted && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                    className="pt-4 border-t border-primary/10"
                  >
                    <button
                      onClick={() => {
                        setTheme(theme === 'dark' ? 'light' : 'dark');
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-text hover:text-primary hover:bg-primary/5 transition-all duration-300 w-full"
                    >
                      <motion.div
                        animate={{ 
                          rotate: theme === 'dark' ? 0 : 180,
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          rotate: { duration: 0.5 },
                          scale: { duration: 2, repeat: Infinity }
                        }}
                        className="text-xl"
                      >
                        {theme === 'dark' ? '☀️' : '🌙'}
                      </motion.div>
                      <span className="font-medium">
                        Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
                      </span>
                    </button>
                  </motion.div>
                )}
              </div>
              
              {/* Mobile menu particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-primary/30 rounded-full"
                    style={{
                      left: `${20 + i * 20}%`,
                      top: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                      y: [0, -8, 0],
                      opacity: [0.3, 0.6, 0.3],
                      scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2 + Math.random(),
                      repeat: Infinity,
                      delay: Math.random(),
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}