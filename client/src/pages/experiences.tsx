import { useState } from "react";
import { MapPin, Calendar, ExternalLink, Users, Award, TrendingUp } from "lucide-react";
import { SiLinkedin, SiGithub, SiWhatsapp } from "react-icons/si";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";

interface Experience {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  companySize: string;
  industry: string;
  logo?: string;
  website?: string;
}

export default function Experiences() {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null);

  const experiences: Experience[] = [
    {
      id: 1,
      company: "TechCorp Solutions",
      position: "Senior MERN Stack Developer",
      duration: "Jan 2023 - Present",
      location: "Karachi, Pakistan",
      type: "Full-time",
      description: "Leading full-stack development projects using modern MERN stack technologies, mentoring junior developers, and architecting scalable web applications for enterprise clients.",
      responsibilities: [
        "Developed and maintained 15+ enterprise-level web applications",
        "Led a team of 5 developers in agile development processes",
        "Implemented CI/CD pipelines reducing deployment time by 60%",
        "Collaborated with product managers and designers to deliver user-centric solutions",
        "Conducted code reviews and mentored junior developers"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "TypeScript", "AWS", "Docker", "Redis"],
      achievements: [
        "Increased application performance by 40% through optimization",
        "Successfully delivered 8 projects ahead of schedule",
        "Reduced bug reports by 50% through improved testing practices",
        "Implemented microservices architecture for better scalability"
      ],
      companySize: "500-1000 employees",
      industry: "Software Development",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      website: "https://techcorp-solutions.com"
    },
    {
      id: 2,
      company: "Digital Innovation Hub",
      position: "Full Stack Developer",
      duration: "Mar 2022 - Dec 2022",
      location: "Lahore, Pakistan",
      type: "Full-time",
      description: "Specialized in developing innovative web solutions for startups and SMEs, focusing on rapid prototyping and MVP development using MERN stack technologies.",
      responsibilities: [
        "Built 12+ MVP applications for startup clients",
        "Integrated third-party APIs and payment gateways",
        "Optimized database queries and application performance",
        "Collaborated with UI/UX designers for pixel-perfect implementations",
        "Provided technical consultation to clients"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe API", "Socket.io", "Firebase"],
      achievements: [
        "Delivered 95% of projects within budget and timeline",
        "Increased client satisfaction scores to 4.8/5",
        "Reduced development time by 30% using reusable components",
        "Successfully launched 8 startup products"
      ],
      companySize: "50-200 employees",
      industry: "Digital Agency",
      logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=center",
      website: "https://digital-innovation-hub.com"
    },
    {
      id: 3,
      company: "StartupLab Pakistan",
      position: "Junior MERN Developer",
      duration: "Jun 2021 - Feb 2022",
      location: "Islamabad, Pakistan",
      type: "Full-time",
      description: "Started my professional journey as a junior developer, working on various client projects and learning industry best practices while contributing to innovative web solutions.",
      responsibilities: [
        "Developed responsive web applications using React.js",
        "Created RESTful APIs using Node.js and Express.js",
        "Implemented user authentication and authorization systems",
        "Wrote unit tests and participated in code reviews",
        "Collaborated in agile development environment"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
      achievements: [
        "Completed 20+ feature implementations successfully",
        "Received 'Rising Star' award in first 6 months",
        "Contributed to 5 successful product launches",
        "Achieved 98% code review approval rate"
      ],
      companySize: "10-50 employees",
      industry: "Startup Incubator",
      logo: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=100&h=100&fit=crop&crop=center",
      website: "https://startuplab-pakistan.com"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        {/* Background Animations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-blue-500 rounded-full animate-blob"></div>
          <div className="absolute top-40 right-40 w-32 h-32 bg-purple-500 rounded-full animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-24 h-24 bg-pink-500 rounded-full animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slideDown">
              Professional 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-shimmer-text"> Experience</span>
            </h1>
            <div className="w-40 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full animate-expand mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fadeInUp">
              Journey through my professional career as a MERN Stack Developer, showcasing growth, achievements, and contributions across different organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className={`relative bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-slideInFromSide`}
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  animationDirection: index % 2 === 0 ? 'normal' : 'reverse'
                }}
              >
                {/* Company Header */}
                <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl animate-pulse-soft">
                        {experience.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-blue-600 transition-colors">
                          {experience.company}
                        </h3>
                        <p className="text-lg text-blue-600 font-semibold">{experience.position}</p>
                        <div className="flex items-center space-x-4 mt-2 text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{experience.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{experience.location}</span>
                          </div>
                          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm">
                            {experience.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setSelectedExperience(selectedExperience === experience.id ? null : experience.id)}
                      className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-bounce-soft"
                      data-testid={`button-expand-${experience.id}`}
                    >
                      {selectedExperience === experience.id ? 'Collapse' : 'View Details'}
                    </button>
                  </div>
                  
                  <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                    {experience.description}
                  </p>
                </div>

                {/* Expanded Details */}
                {selectedExperience === experience.id && (
                  <div className="p-8 animate-slideDown">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Left Column */}
                      <div className="space-y-6">
                        <div className="animate-slideInLeft">
                          <h4 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                            <Users className="w-5 h-5 mr-2 text-blue-500" />
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {experience.responsibilities.map((responsibility, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-muted-foreground">
                                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 animate-ping-slow"></span>
                                <span>{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="animate-slideInLeft animation-delay-200">
                          <h4 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                            <Award className="w-5 h-5 mr-2 text-purple-500" />
                            Key Achievements
                          </h4>
                          <ul className="space-y-2">
                            {experience.achievements.map((achievement, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-muted-foreground">
                                <TrendingUp className="w-4 h-4 text-green-500 mt-1 animate-bounce-soft" />
                                <span>{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-6">
                        <div className="animate-slideInRight">
                          <h4 className="text-xl font-semibold text-foreground mb-4">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {experience.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-3 py-1 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium hover:scale-110 transform transition-transform duration-300 animate-fadeInUp"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="animate-slideInRight animation-delay-200">
                          <h4 className="text-xl font-semibold text-foreground mb-4">Company Information</h4>
                          <div className="space-y-3 text-muted-foreground">
                            <div className="flex items-center justify-between">
                              <span>Industry:</span>
                              <span className="font-semibold">{experience.industry}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>Company Size:</span>
                              <span className="font-semibold">{experience.companySize}</span>
                            </div>
                            {experience.website && (
                              <a
                                href={experience.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
                              >
                                <ExternalLink className="w-4 h-4" />
                                <span>Visit Company Website</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-8 animate-slideUp">
            Let's Connect & Collaborate
          </h2>
          <p className="text-xl text-white/90 mb-12 animate-fadeInUp">
            Ready to discuss your next project or explore opportunities? Reach out through any of these platforms!
          </p>
          
          <div className="flex justify-center space-x-8">
            <a
              href="https://linkedin.com/in/muhammad-hamza"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              data-testid="link-linkedin-experience"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float-up group-hover:shadow-2xl">
                <SiLinkedin className="text-3xl text-white group-hover:animate-pulse" />
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                LinkedIn
              </span>
            </a>
            
            <a
              href="https://github.com/muhammad-hamza"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              data-testid="link-github-experience"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float-up animation-delay-200 group-hover:shadow-2xl">
                <SiGithub className="text-3xl text-white group-hover:animate-spin-slow" />
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                GitHub
              </span>
            </a>
            
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              data-testid="link-whatsapp-experience"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float-up animation-delay-400 group-hover:shadow-2xl">
                <SiWhatsapp className="text-3xl text-white group-hover:animate-bounce" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                WhatsApp
              </span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}