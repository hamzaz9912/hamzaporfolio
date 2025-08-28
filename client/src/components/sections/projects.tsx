import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack MERN application with user authentication, payment integration, and admin dashboard. Features include product catalog, shopping cart, and order management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      techColors: "bg-primary/10 text-primary",
    },
    {
      id: 2,
      title: "Project Management Tool",
      description: "Collaborative project management application with real-time updates, kanban boards, team chat, and analytics dashboard.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Express", "Socket.io", "MongoDB"],
      techColors: "bg-accent/10 text-accent",
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with data visualization, post scheduling, and performance tracking across multiple platforms.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "Chart.js", "APIs"],
      techColors: "bg-green-100 text-green-700",
    },
    {
      id: 4,
      title: "Real-time Chat App",
      description: "Modern chat application with real-time messaging, file sharing, group chats, and user presence indicators.",
      image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
      techColors: "bg-purple-100 text-purple-700",
    },
    {
      id: 5,
      title: "Restaurant Ordering System",
      description: "Online food ordering platform with menu management, order tracking, payment processing, and delivery integration.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Express", "MongoDB", "PayPal"],
      techColors: "bg-orange-100 text-orange-700",
    },
    {
      id: 6,
      title: "Personal Finance Tracker",
      description: "Mobile application for expense tracking, budget planning, and financial goals with detailed analytics and reports.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React Native", "Node.js", "MongoDB", "Charts"],
      techColors: "bg-blue-100 text-blue-700",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-foreground animate-slideUp">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full animate-scaleIn"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg animate-fadeIn">
              Here are some of my recent projects that showcase my expertise in MERN stack development
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="bg-card dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 relative"
                style={{ animationDelay: `${index * 0.2}s` }}
                data-testid={`project-card-${project.id}`}
              >
                {/* Animated border */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-0.5">
                  <div className="bg-card dark:bg-gray-800 rounded-xl h-full w-full"></div>
                </div>
                
                <div className="relative z-10">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} interface`}
                      className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Floating project number */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm animate-pulse-slow">
                      {project.id}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 ${project.techColors} rounded-full text-sm transform hover:scale-110 transition-transform duration-300 cursor-default`}
                          style={{ animationDelay: `${techIndex * 0.1}s` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <a
                        href="#"
                        className={`flex items-center px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                          project.techColors.includes('primary') ? 'bg-primary/10 text-primary hover:bg-primary hover:text-white' : 
                          project.techColors.includes('accent') ? 'bg-accent/10 text-accent hover:bg-accent hover:text-white' :
                          project.techColors.includes('green') ? 'bg-green-100 text-green-700 hover:bg-green-600 hover:text-white' :
                          project.techColors.includes('purple') ? 'bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white' :
                          project.techColors.includes('orange') ? 'bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white' :
                          'bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white'
                        }`}
                        data-testid={`link-code-${project.id}`}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                      <a
                        href="#"
                        className={`flex items-center px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                          project.techColors.includes('primary') ? 'bg-primary/10 text-primary hover:bg-primary hover:text-white' : 
                          project.techColors.includes('accent') ? 'bg-accent/10 text-accent hover:bg-accent hover:text-white' :
                          project.techColors.includes('green') ? 'bg-green-100 text-green-700 hover:bg-green-600 hover:text-white' :
                          project.techColors.includes('purple') ? 'bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white' :
                          project.techColors.includes('orange') ? 'bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white' :
                          'bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white'
                        }`}
                        data-testid={`link-demo-${project.id}`}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <a
              href="https://github.com/muhammad-hamza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-500 transform hover:scale-110 hover:shadow-2xl group relative overflow-hidden"
              data-testid="link-github-all"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <Github className="w-5 h-5 mr-2 relative z-10 group-hover:animate-spin-slow" />
              <span className="relative z-10">View All Projects on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
