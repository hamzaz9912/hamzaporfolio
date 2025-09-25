import { useState, useEffect } from "react";
import { Menu, X, Languages, Sparkles, Code2, Zap, Star } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: t('nav.home'), icon: "🏠" },
    { href: "/about", label: t('nav.about'), icon: "👨‍💻" },
    { href: "/skills", label: t('nav.skills'), icon: "⚡" },
    { href: "/projects", label: t('nav.projects'), icon: "🚀" },
    { href: "/contact", label: t('nav.contact'), icon: "📞" },
    { href: "/tech-news", label: t('nav.techNews'), icon: "📰" },
    { href: "/experiences", label: t('nav.experiences'), icon: "💼" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${
        scrolled 
          ? 'bg-white/10 dark:bg-black/10 backdrop-blur-2xl shadow-2xl border-b border-white/20 dark:border-white/10' 
          : 'bg-transparent'
      }`}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${20 + i * 20}%`,
              top: '50%',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Enhanced Logo */}
          <motion.div 
            className="flex items-center space-x-4 cursor-pointer group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="logo"
          >
            <div className="relative">
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl relative overflow-hidden"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <div className="relative z-10 bg-white/20 rounded-xl p-2">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
                
                {/* Floating particles around logo */}
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    rotate: [0, 180, 360],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Star className="w-3 h-3 text-yellow-300" />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-1 -left-1 w-2 h-2"
                  animate={{ 
                    y: [0, -8, 0],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                >
                  <Zap className="w-2 h-2 text-orange-300" />
                </motion.div>
              </motion.div>
            </div>
            
            {/* Enhanced Name Display */}
            <div className="hidden sm:flex flex-col">
              <motion.div className="flex items-center space-x-2">
                <motion.span 
                  className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ["0%", "100%", "0%"]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  style={{ backgroundSize: "200%" }}
                >
                  Muhammad Hamza
                </motion.span>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-4 h-4 text-purple-500" />
                </motion.div>
              </motion.div>
              <motion.div 
                className="flex items-center space-x-2"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                  Full Stack Developer
                </span>
                <motion.div 
                  className="w-2 h-2 bg-green-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                  Available
                </span>
              </motion.div>
            </div>
            
            {/* Mobile Logo */}
            <div className="flex sm:hidden flex-col">
              <motion.span 
                className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundSize: "200%" }}
              >
                MH
              </motion.span>
            </div>
          </motion.div>
          
          {/* Enhanced Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center space-x-2 bg-white/10 dark:bg-black/10 backdrop-blur-xl rounded-2xl p-2 border border-white/20 dark:border-white/10">
              {navItems.map((item, index) => {
                const isActive = location === item.href;
                return (
                  <motion.div
                    key={item.href}
                    className="relative"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 group ${
                        isActive 
                          ? "text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg" 
                          : "text-gray-700 dark:text-gray-300 hover:text-white hover:bg-white/20 dark:hover:bg-white/10"
                      }`}
                      data-testid={`nav-${item.label.toLowerCase()}`}
                    >
                      {/* Animated background for active item */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          layoutId="activeNavItem"
                        />
                      )}
                      
                      {/* Hover effect for non-active items */}
                      {!isActive && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      )}
                      
                      <span className="relative z-10 text-sm">{item.icon}</span>
                      <span className="relative z-10 text-sm">{item.label}</span>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Language Switcher */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="ml-4"
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center transition-all duration-300 hover:shadow-xl border border-white/20"
                  >
                    <Languages className="h-5 w-5 text-white" />
                    <span className="sr-only">Change language</span>
                  </motion.button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl"
                >
                  <DropdownMenuItem onClick={() => i18n.changeLanguage('en')} className="cursor-pointer rounded-xl">
                    <span className="mr-2">🇺🇸</span>
                    <span>{t('language.english')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => i18n.changeLanguage('de')} className="cursor-pointer rounded-xl">
                    <span className="mr-2">🇩🇪</span>
                    <span>{t('language.german')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => i18n.changeLanguage('zh')} className="cursor-pointer rounded-xl">
                    <span className="mr-2">🇨🇳</span>
                    <span>{t('language.chinese')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => i18n.changeLanguage('ar')} className="cursor-pointer rounded-xl">
                    <span className="mr-2">🇸🇦</span>
                    <span>{t('language.arabic')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => i18n.changeLanguage('es')} className="cursor-pointer rounded-xl">
                    <span className="mr-2">🇪🇸</span>
                    <span>{t('language.spanish')}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          </div>
          
          {/* Mobile Language Switcher */}
          <div className="lg:hidden flex items-center space-x-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center border border-white/20"
                >
                  <Languages className="h-4 w-4 text-white" />
                  <span className="sr-only">Change language</span>
                </motion.button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl">
                <DropdownMenuItem onClick={() => i18n.changeLanguage('en')} className="rounded-xl">
                  <span className="mr-2">🇺🇸</span>
                  <span>{t('language.english')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => i18n.changeLanguage('de')} className="rounded-xl">
                  <span className="mr-2">🇩🇪</span>
                  <span>{t('language.german')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => i18n.changeLanguage('zh')} className="rounded-xl">
                  <span className="mr-2">🇨🇳</span>
                  <span>{t('language.chinese')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => i18n.changeLanguage('ar')} className="rounded-xl">
                  <span className="mr-2">🇸🇦</span>
                  <span>{t('language.arabic')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => i18n.changeLanguage('es')} className="rounded-xl">
                  <span className="mr-2">🇪🇸</span>
                  <span>{t('language.spanish')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            {/* Enhanced Mobile Menu Button */}
            <motion.button
              className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center border border-white/20"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isMobileMenuOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-5 w-5 text-white" />
                  ) : (
                    <Menu className="h-5 w-5 text-white" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="lg:hidden overflow-hidden"
            >
              <motion.div className="py-6 px-4 bg-white/10 dark:bg-black/10 backdrop-blur-2xl rounded-3xl mt-4 border border-white/20 dark:border-white/10 space-y-3">
                {navItems.map((item, index) => {
                  const isActive = location === item.href;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-2xl font-medium transition-all duration-300 group ${
                          isActive 
                            ? "text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg" 
                            : "text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-white/10"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        data-testid={`mobile-nav-${item.label.toLowerCase()}`}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="flex-1">{item.label}</span>
                        {isActive && (
                          <motion.div
                            className="w-2 h-2 bg-yellow-400 rounded-full"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}