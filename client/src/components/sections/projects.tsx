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
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-xl shadow-lg overflow-hidden card-hover"
                data-testid={`project-card-${project.id}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} interface`}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 ${project.techColors} rounded-full text-sm`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className={`${project.techColors.includes('primary') ? 'text-primary hover:text-primary/80' : 
                                 project.techColors.includes('accent') ? 'text-accent hover:text-accent/80' :
                                 project.techColors.includes('green') ? 'text-green-700 hover:text-green-600' :
                                 project.techColors.includes('purple') ? 'text-purple-700 hover:text-purple-600' :
                                 project.techColors.includes('orange') ? 'text-orange-700 hover:text-orange-600' :
                                 'text-blue-700 hover:text-blue-600'} font-semibold`}
                      data-testid={`link-code-${project.id}`}
                    >
                      <Github className="w-4 h-4 inline mr-2" />
                      Code
                    </a>
                    <a
                      href="#"
                      className={`${project.techColors.includes('primary') ? 'text-primary hover:text-primary/80' : 
                                 project.techColors.includes('accent') ? 'text-accent hover:text-accent/80' :
                                 project.techColors.includes('green') ? 'text-green-700 hover:text-green-600' :
                                 project.techColors.includes('purple') ? 'text-purple-700 hover:text-purple-600' :
                                 project.techColors.includes('orange') ? 'text-orange-700 hover:text-orange-600' :
                                 'text-blue-700 hover:text-blue-600'} font-semibold`}
                      data-testid={`link-demo-${project.id}`}
                    >
                      <ExternalLink className="w-4 h-4 inline mr-2" />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://github.com/muhammad-hamza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              data-testid="link-github-all"
            >
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
