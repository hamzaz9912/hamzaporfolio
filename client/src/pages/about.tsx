import { motion } from "framer-motion";
import { useEffect } from "react";
import { Code, Heart, Coffee, Target, Award, Users } from "lucide-react";
import Navbar from "../components/navigation/navbar";
import Footer from "../components/sections/footer";
import FloatingButtons from "../components/ui/floating-buttons";
import BackToTop from "../components/ui/back-to-top";
import Chatbot from "../components/ui/chatbot";

export default function About() {
  useEffect(() => {
    // Ensure page scrolls to top when component mounts
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  const achievements = [
    { icon: Code, title: "50+ Projects Completed", desc: "Full-stack applications across various domains" },
    { icon: Users, title: "Happy Clients", desc: "Satisfied customers worldwide" },
    { icon: Award, title: "3+ Years Experience", desc: "Professional development expertise" },
    { icon: Target, title: "100% Success Rate", desc: "Projects delivered on time" }
  ];

  const journey = [
    {
      year: "2021",
      title: "Started Journey",
      desc: "Began learning web development with HTML, CSS, and JavaScript"
    },
    {
      year: "2022", 
      title: "MERN Stack Mastery",
      desc: "Specialized in MongoDB, Express.js, React.js, and Node.js"
    },
    {
      year: "2023",
      title: "Full-Stack Expert",
      desc: "Built complex applications with AI integration and mobile development"
    },
    {
      year: "2024",
      title: "Innovation Focus",
      desc: "Exploring Web3, AI/ML, and cutting-edge technologies"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Muhammad Hamza</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Passionate full-stack developer crafting digital experiences that make a difference
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">My Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  🚀 Hi! I'm Muhammad Hamza, a passionate full-stack developer with over 3 years of experience 
                  building innovative web applications. My journey began with curiosity about how websites work, 
                  and it has evolved into a deep love for creating digital solutions that solve real-world problems.
                </p>
                <p>
                  💡 I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js) and have expanded 
                  my expertise to include mobile development with React Native, AI integration, and Web3 technologies. 
                  I believe in writing clean, maintainable code and creating user experiences that delight.
                </p>
                <p>
                  🎯 When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                  projects, or sharing knowledge with the developer community. I'm always excited to take on 
                  new challenges and collaborate on innovative projects.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center"
                    >
                      <achievement.icon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <h3 className="font-semibold text-sm">{achievement.title}</h3>
                      <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">My Journey</h2>
            <p className="text-muted-foreground">The path that led me to where I am today</p>
          </motion.div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 dark:bg-blue-800"></div>
            
            {journey.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <div className="text-blue-600 font-bold text-lg mb-2">{item.year}</div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">What Drives Me</h2>
            <p className="text-muted-foreground">The values and principles that guide my work</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center p-6"
            >
              <Code className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-semibold mb-4">Clean Code</h3>
              <p className="text-muted-foreground">
                I believe in writing code that's not just functional, but readable, maintainable, 
                and elegant. Every line should serve a purpose.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center p-6"
            >
              <Heart className="w-12 h-12 mx-auto mb-4 text-red-600" />
              <h3 className="text-xl font-semibold mb-4">User-Centric</h3>
              <p className="text-muted-foreground">
                Every decision is made with the end user in mind. Creating experiences that are 
                intuitive, accessible, and delightful.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center p-6"
            >
              <Coffee className="w-12 h-12 mx-auto mb-4 text-amber-600" />
              <h3 className="text-xl font-semibold mb-4">Continuous Learning</h3>
              <p className="text-muted-foreground">
                Technology evolves rapidly, and so do I. Always learning, experimenting, and 
                pushing the boundaries of what's possible.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
      <BackToTop />
      <Chatbot />
    </div>
  );
}