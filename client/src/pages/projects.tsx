import { motion } from "framer-motion";
import { ExternalLink, Github, Smartphone, Globe, Database, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";
import FloatingButtons from "@/components/ui/floating-buttons";
import BackToTop from "@/components/ui/back-to-top";
import Chatbot from "@/components/ui/chatbot";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard",
      image: "/api/placeholder/400/300",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      category: "Full Stack",
      icon: Globe,
      features: [
        "User authentication & authorization",
        "Shopping cart & checkout system", 
        "Payment processing with Stripe",
        "Admin dashboard for inventory",
        "Real-time order tracking",
        "Responsive design"
      ],
      github: "https://github.com/muhammad-hamza/ecommerce-platform",
      live: "https://ecommerce-demo.netlify.app",
      status: "Completed"
    },
    {
      id: 2,
      title: "BusCount Mobile App",
      description: "React Native mobile application for bus transportation management with real-time GPS tracking",
      image: "/api/placeholder/400/300",
      technologies: ["React Native", "Expo", "Firebase", "Google Maps API", "TypeScript"],
      category: "Mobile",
      icon: Smartphone,
      features: [
        "Real-time GPS tracking",
        "Route optimization algorithms",
        "Push notifications",
        "Offline support",
        "Multi-language support",
        "Analytics dashboard"
      ],
      github: "https://github.com/muhammad-hamza/buscount-app",
      live: "https://play.google.com/store/apps/buscount",
      status: "Live on App Store"
    },
    {
      id: 3,
      title: "AI-Powered Chat Application",
      description: "Real-time chat application with AI assistant integration and smart message suggestions",
      image: "/api/placeholder/400/300", 
      technologies: ["React", "Socket.io", "OpenAI API", "Express.js", "PostgreSQL"],
      category: "AI Integration",
      icon: Brain,
      features: [
        "Real-time messaging",
        "AI-powered responses",
        "Smart message suggestions",
        "File sharing capabilities",
        "Voice messages",
        "End-to-end encryption"
      ],
      github: "https://github.com/muhammad-hamza/ai-chat-app",
      live: "https://ai-chat-demo.vercel.app",
      status: "Beta Testing"
    },
    {
      id: 4,
      title: "Task Management System",
      description: "Collaborative project management tool with team collaboration features and progress tracking",
      image: "/api/placeholder/400/300",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "NextAuth.js", "Tailwind CSS"],
      category: "Productivity",
      icon: Database,
      features: [
        "Team collaboration tools",
        "Task assignment & tracking",
        "Progress visualization",
        "Time tracking",
        "File attachments",
        "Email notifications"
      ],
      github: "https://github.com/muhammad-hamza/task-manager",
      live: "https://taskflow-pro.vercel.app",
      status: "In Development"
    },
    {
      id: 5,
      title: "Cryptocurrency Dashboard",
      description: "Web3 dashboard for tracking cryptocurrency portfolios with real-time market data",
      image: "/api/placeholder/400/300",
      technologies: ["React", "Web3.js", "Solidity", "MetaMask", "Chart.js"],
      category: "Web3",
      icon: Globe,
      features: [
        "Portfolio tracking",
        "Real-time market data",
        "Wallet integration",
        "Price alerts",
        "Trading history",
        "DeFi protocol integration"
      ],
      github: "https://github.com/muhammad-hamza/crypto-dashboard",
      live: "https://crypto-tracker-pro.netlify.app",
      status: "Completed"
    },
    {
      id: 6,
      title: "Social Media Analytics",
      description: "Analytics platform for social media performance tracking with AI-powered insights",
      image: "/api/placeholder/400/300",
      technologies: ["React", "Python", "FastAPI", "TensorFlow", "Chart.js"],
      category: "Analytics",
      icon: Brain,
      features: [
        "Multi-platform analytics",
        "AI-powered insights",
        "Automated reporting",
        "Competitor analysis",
        "Growth predictions",
        "Custom dashboards"
      ],
      github: "https://github.com/muhammad-hamza/social-analytics",
      live: "https://social-insights-pro.vercel.app",
      status: "MVP Ready"
    }
  ];

  const categories = ["All", "Full Stack", "Mobile", "AI Integration", "Web3", "Productivity", "Analytics"];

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
              My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A showcase of innovative applications and solutions I've built using cutting-edge technologies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="px-6 py-2 rounded-full border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white transition-colors duration-300"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                  <project.icon className="w-16 h-16 text-blue-600 dark:text-blue-400" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      project.status === 'Live on App Store' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                      project.status === 'Beta Testing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Project Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>

                  {/* Project Description */}
                  <p className="text-muted-foreground mb-4">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {project.features.slice(0, 4).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          {feature}
                        </div>
                      ))}
                    </div>
                    {project.features.length > 4 && (
                      <p className="text-xs text-muted-foreground">
                        +{project.features.length - 4} more features
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's collaborate and bring your ideas to life with modern technologies and best practices
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="/contact">Get In Touch</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" asChild>
                <a href="https://github.com/muhammad-hamza" target="_blank">View GitHub</a>
              </Button>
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