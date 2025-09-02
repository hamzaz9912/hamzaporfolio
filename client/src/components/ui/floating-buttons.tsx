import { SiWhatsapp, SiLinkedin, SiGithub } from "react-icons/si";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = [
    {
      name: "WhatsApp",
      url: "https://wa.me/923001234567",
      icon: SiWhatsapp,
      color: "from-green-500 to-green-600",
      hoverColor: "hover:shadow-green-500/25"
    },
    {
      name: "LinkedIn", 
      url: "https://linkedin.com/in/muhammad-hamza",
      icon: SiLinkedin,
      color: "from-blue-600 to-blue-700", 
      hoverColor: "hover:shadow-blue-500/25"
    },
    {
      name: "GitHub",
      url: "https://github.com/muhammad-hamza",
      icon: SiGithub,
      color: "from-gray-700 to-gray-800 dark:from-gray-600 dark:to-gray-700",
      hoverColor: "hover:shadow-gray-500/25"
    }
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {/* Main Toggle Button */}
          <motion.button
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mb-3 relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-testid="social-drawer-toggle"
          >
            <motion.div
              animate={{ rotate: isDrawerOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isDrawerOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
            </motion.div>
            {!isDrawerOpen && (
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            )}
          </motion.button>

          {/* Social Media Drawer */}
          <AnimatePresence>
            {isDrawerOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                className="flex flex-col space-y-2"
              >
                {socialLinks.map((link, index) => {
                  const IconComponent = link.icon;
                  return (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`bg-gradient-to-r ${link.color} text-white p-2.5 rounded-full shadow-lg ${link.hoverColor} hover:shadow-xl transform hover:scale-105 transition-all duration-200 group relative overflow-hidden`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      data-testid={`link-${link.name.toLowerCase()}`}
                    >
                      <IconComponent className="text-lg relative z-10" />
                      
                      {/* Tooltip */}
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap pointer-events-none"
                      >
                        {link.name}
                        <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
                      </motion.div>

                      {/* Ripple effect */}
                      <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                    </motion.a>
                  );
                })}

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gray-900/90 dark:bg-gray-800/90 text-white px-4 py-3 rounded-xl text-sm backdrop-blur-sm border border-gray-700"
                >
                  <p className="font-semibold text-cyan-400 mb-1">Let's Connect!</p>
                  <p className="text-gray-300">Available for projects & collaborations</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
