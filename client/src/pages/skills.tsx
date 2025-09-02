import { motion } from "framer-motion";
import { Code, Database, Smartphone, Cloud, Brain, Shield } from "lucide-react";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";
import FloatingButtons from "@/components/ui/floating-buttons";
import BackToTop from "@/components/ui/back-to-top";
import Chatbot from "@/components/ui/chatbot";

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "React.js", level: 95, icon: "⚛️" },
        { name: "Next.js", level: 90, icon: "🔄" },
        { name: "TypeScript", level: 85, icon: "📘" },
        { name: "Tailwind CSS", level: 95, icon: "🎨" },
        { name: "HTML5/CSS3", level: 98, icon: "🌐" },
        { name: "JavaScript", level: 95, icon: "💛" }
      ]
    },
    {
      icon: Database,
      title: "Backend Development", 
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Node.js", level: 92, icon: "💚" },
        { name: "Express.js", level: 90, icon: "🚀" },
        { name: "MongoDB", level: 88, icon: "🍃" },
        { name: "PostgreSQL", level: 85, icon: "🐘" },
        { name: "REST APIs", level: 95, icon: "🔌" },
        { name: "GraphQL", level: 75, icon: "📊" }
      ]
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      color: "from-purple-500 to-pink-500", 
      skills: [
        { name: "React Native", level: 88, icon: "📱" },
        { name: "Expo", level: 85, icon: "🔧" },
        { name: "iOS Development", level: 70, icon: "🍎" },
        { name: "Android Development", level: 75, icon: "🤖" },
        { name: "Firebase", level: 80, icon: "🔥" },
        { name: "Push Notifications", level: 85, icon: "🔔" }
      ]
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "AWS", level: 80, icon: "☁️" },
        { name: "Docker", level: 85, icon: "🐳" },
        { name: "Git/GitHub", level: 95, icon: "🔀" },
        { name: "Vercel", level: 90, icon: "▲" },
        { name: "Netlify", level: 88, icon: "🌍" },
        { name: "CI/CD", level: 75, icon: "⚙️" }
      ]
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      color: "from-indigo-500 to-purple-500",
      skills: [
        { name: "OpenAI Integration", level: 85, icon: "🤖" },
        { name: "Natural Language Processing", level: 75, icon: "🗣️" },
        { name: "TensorFlow", level: 70, icon: "🧠" },
        { name: "Python", level: 80, icon: "🐍" },
        { name: "Data Analysis", level: 75, icon: "📈" },
        { name: "ChatGPT APIs", level: 90, icon: "💬" }
      ]
    },
    {
      icon: Shield,
      title: "Web3 & Blockchain",
      color: "from-yellow-500 to-orange-500",
      skills: [
        { name: "Solidity", level: 75, icon: "⛓️" },
        { name: "Smart Contracts", level: 80, icon: "📜" },
        { name: "Web3.js", level: 78, icon: "🌐" },
        { name: "MetaMask Integration", level: 85, icon: "🦊" },
        { name: "DApps", level: 80, icon: "🏗️" },
        { name: "NFT Development", level: 75, icon: "🎨" }
      ]
    }
  ];

  const tools = [
    { name: "VS Code", icon: "💻", category: "Editor" },
    { name: "Figma", icon: "🎨", category: "Design" },
    { name: "Postman", icon: "📮", category: "API Testing" },
    { name: "MongoDB Compass", icon: "🧭", category: "Database" },
    { name: "Chrome DevTools", icon: "🔍", category: "Debugging" },
    { name: "Slack", icon: "💬", category: "Communication" }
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
              My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and the tools I use to build amazing applications
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} text-white mr-4`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <span className="text-lg mr-3">{skill.icon}</span>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full mr-3">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.3, duration: 1 }}
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                          />
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Tools & Technologies</h2>
            <p className="text-muted-foreground">Essential tools that power my development workflow</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-3xl mb-2">{tool.icon}</div>
                <h4 className="font-semibold text-sm mb-1">{tool.name}</h4>
                <p className="text-xs text-muted-foreground">{tool.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Continuous Learning</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Technology evolves rapidly, and so do I. I'm constantly learning new technologies, 
              experimenting with cutting-edge tools, and staying updated with industry trends to 
              deliver the best solutions for my clients.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["🚀 Currently Learning", "📚 Always Exploring", "💡 Innovation Focused", "🌱 Growth Mindset"].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-medium"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
      <BackToTop />
      <Chatbot />
    </div>
  );
}