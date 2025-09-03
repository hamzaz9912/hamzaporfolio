import { Github, ExternalLink } from "lucide-react";
import ProjectSlider from "@/components/ui/project-slider";

export default function Projects() {
  const mernProjects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack MERN application with user authentication, payment integration, and admin dashboard. Features include product catalog, shopping cart, order management, and real-time inventory tracking.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT"],
      category: "MERN Stack",
      featured: true,
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/ecommerce-platform",
      demoUrl: "https://ecommerce-demo.vercel.app"
    },
    {
      id: 2,
      title: "Real-time Chat Application",
      description: "Modern chat application with real-time messaging, file sharing, group chats, user presence indicators, and message encryption for secure communication.",
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "Socket.io", "Node.js", "MongoDB", "Express", "WebRTC"],
      category: "MERN Stack",
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/chat-app",
      demoUrl: "https://chat-app-demo.vercel.app"
    },
    {
      id: 3,
      title: "Project Management Dashboard",
      description: "Collaborative project management tool with kanban boards, team collaboration, task assignment, real-time updates, and comprehensive analytics for project tracking.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "Express", "MongoDB", "Node.js", "Socket.io", "Chart.js"],
      category: "MERN Stack",
      rating: 4,
      githubUrl: "https://github.com/muhammad-hamza/project-management",
      demoUrl: "https://project-management-demo.vercel.app"
    }
  ];

  const aiProjects = [
    {
      id: 4,
      title: "Pakistan Stock Exchange Predictor",
      description: "Advanced AI-powered stock market prediction platform for Pakistan Stock Exchange (PSX) with 87% prediction accuracy. Features real-time data analysis, technical indicators, sentiment analysis, and portfolio optimization using machine learning algorithms including LSTM, Random Forest, and ensemble methods.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["Python", "TensorFlow", "Scikit-learn", "React", "Node.js", "MongoDB", "LSTM", "Random Forest"],
      category: "AI Integration",
      featured: true,
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/psx-predictor",
      demoUrl: "https://psxlive.streamlit.app/"
    },
    {
      id: 5,
      title: "AI-Powered Content Generator",
      description: "Intelligent content generation platform using OpenAI GPT models for creating blog posts, social media content, and marketing copy with custom templates and AI optimization.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "OpenAI API", "Node.js", "MongoDB", "NLP", "Machine Learning"],
      category: "AI Integration",
      featured: true,
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/ai-content-generator",
      demoUrl: "https://ai-content-gen.vercel.app"
    },
    {
      id: 6,
      title: "Smart Image Analysis Platform",
      description: "AI-driven image analysis tool with object detection, facial recognition, and automated tagging. Features real-time processing and detailed analytics dashboard.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "TensorFlow.js", "Computer Vision", "Node.js", "Python", "AWS"],
      category: "AI Integration",
      rating: 4,
      githubUrl: "https://github.com/muhammad-hamza/image-analysis-ai",
      demoUrl: "https://image-analysis-demo.vercel.app"
    }
  ];

  const web3Projects = [
    {
      id: 6,
      title: "DeFi Staking Platform",
      description: "Decentralized finance platform for cryptocurrency staking with smart contracts, yield farming, and liquidity pool management. Built on Ethereum blockchain with secure wallet integration.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "Solidity", "Web3.js", "Ethereum", "MetaMask", "Hardhat"],
      category: "Web3",
      featured: true,
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/defi-staking",
      demoUrl: "https://defi-staking-demo.vercel.app"
    },
    {
      id: 7,
      title: "NFT Marketplace",
      description: "Complete NFT marketplace with minting, buying, selling, and auction features. Supports multiple blockchain networks with integrated wallet connections and royalty management.",
      image: "https://images.unsplash.com/photo-1640826843638-29c667c47977?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React", "Solidity", "IPFS", "Ethereum", "OpenSea API", "Web3.js"],
      category: "Web3",
      rating: 4,
      githubUrl: "https://github.com/muhammad-hamza/nft-marketplace",
      demoUrl: "https://nft-marketplace-demo.vercel.app"
    }
  ];

  const mobileProjects = [
    {
      id: 8,
      title: "BusCount - Transportation App",
      description: "Comprehensive React Native mobile application for bus transportation management. Features real-time GPS tracking, route optimization, passenger counting, driver management, and admin analytics dashboard.",
      image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      technologies: ["React Native", "Firebase", "Google Maps API", "Redux", "Push Notifications", "GPS"],
      category: "Mobile Development",
      featured: true,
      rating: 5,
      githubUrl: "https://github.com/muhammad-hamza/buscount-app",
      demoUrl: "https://www.buswhere.com/"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary rounded-full animate-float-slow"></div>
        <div className="absolute bottom-40 left-10 w-32 h-32 bg-accent rounded-full animate-float"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-primary rounded-lg rotate-45 animate-spin-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="scroll-animate">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 text-foreground animate-slideUp">
              Featured Projects
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-primary via-accent to-primary mx-auto rounded-full animate-scaleIn mb-6"></div>
            <p className="text-muted-foreground max-w-3xl mx-auto text-xl animate-fadeIn leading-relaxed">
              Explore my diverse portfolio spanning MERN stack development, AI integration, Web3 technologies, and mobile applications
            </p>
          </div>

          {/* MERN Stack Projects */}
          <ProjectSlider
            title="MERN Stack Applications"
            projects={mernProjects}
            category="Full-Stack Web Development"
            gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
          />

          {/* AI Integration Projects */}
          <ProjectSlider
            title="AI-Powered Solutions"
            projects={aiProjects}
            category="Artificial Intelligence & Machine Learning"
            gradient="bg-gradient-to-r from-purple-500 to-pink-500"
          />

          {/* Web3 Projects */}
          <ProjectSlider
            title="Web3 & Blockchain"
            projects={web3Projects}
            category="Decentralized Applications"
            gradient="bg-gradient-to-r from-green-500 to-emerald-500"
          />

          {/* Mobile Projects */}
          <ProjectSlider
            title="Mobile Applications"
            projects={mobileProjects}
            category="React Native Development"
            gradient="bg-gradient-to-r from-orange-500 to-red-500"
          />

          {/* Call to Action */}
          <div className="text-center mt-20">
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-12 backdrop-blur-sm border border-primary/20">
              <h3 className="text-3xl font-bold text-foreground mb-6">Ready to Start Your Project?</h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Let's collaborate to bring your ideas to life with cutting-edge technology and modern development practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="https://github.com/muhammad-hamza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold hover:shadow-2xl transition-all duration-500 transform hover:scale-110 group relative overflow-hidden"
                  data-testid="link-github-all"
                >
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <Github className="w-6 h-6 mr-3 relative z-10 group-hover:animate-spin-slow" />
                  <span className="relative z-10">View All Projects</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-500 transform hover:scale-110 hover:shadow-2xl"
                  data-testid="link-contact-projects"
                >
                  <span>Let's Discuss Your Project</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
