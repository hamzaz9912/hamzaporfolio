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
      company: "Built in Logix",
      position: "Software Engineer",
      duration: "2023 - Present",
      location: "Lahore, Pakistan",
      type: "Full-time",
      description: "Currently working as a Software Engineer, leading full-stack development projects and mentoring junior developers. Progressed from Junior Developer to Associate Developer and now Software Engineer.",
      responsibilities: [
        "Developed and maintained 20+ enterprise-level web applications",
        "Led a team of developers in agile development processes",
        "Implemented CI/CD pipelines and DevOps practices",
        "Collaborated with product managers and designers to deliver user-centric solutions",
        "Conducted code reviews and mentored junior developers"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "TypeScript", "Next.js", "PostgreSQL", "AWS"],
      achievements: [
        "Promoted from Junior to Associate to Software Engineer",
        "Successfully delivered 15+ projects ahead of schedule",
        "Reduced bug reports by 45% through improved testing practices",
        "Implemented scalable architecture for high-traffic applications"
      ],
      companySize: "50-200 employees",
      industry: "Software Development",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center",
      website: "https://builtinlogix.com"
    },
    {
      id: 2,
      company: "PSEB Bootcamp",
      position: "Full Stack Development Trainee",
      duration: "2022 - 2023",
      location: "Lahore, Pakistan",
      type: "Bootcamp",
      description: "Intensive full-stack development bootcamp focusing on modern web technologies and industry best practices. Gained comprehensive knowledge in MERN stack development.",
      responsibilities: [
        "Completed intensive training in MERN stack technologies",
        "Built multiple full-stack applications as capstone projects",
        "Participated in group coding challenges and hackathons",
        "Learned industry best practices and coding standards",
        "Collaborated on team projects using Agile methodologies"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript", "HTML5", "CSS3", "Git"],
      achievements: [
        "Graduated as top performer in the bootcamp",
        "Built 5+ full-stack applications from scratch",
        "Won first place in final project presentation",
        "Mentored fellow bootcamp participants"
      ],
      companySize: "Educational Program",
      industry: "Education/Training",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop&crop=center",
      website: "https://pseb.punjab.gov.pk"
    },
    {
      id: 3,
      company: "Bravin Tech",
      position: "MERN Stack Intern",
      duration: "2022",
      location: "Lahore, Pakistan",
      type: "Internship",
      description: "Internship focused on MERN stack development, working on real client projects and learning modern web development practices under senior developer guidance.",
      responsibilities: [
        "Developed web applications using MERN stack technologies",
        "Assisted in building RESTful APIs and database design",
        "Implemented responsive user interfaces with React.js",
        "Participated in code reviews and team meetings",
        "Collaborated on client projects under supervision"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript", "Bootstrap", "Material-UI"],
      achievements: [
        "Successfully completed all assigned projects",
        "Received excellent feedback from supervisors",
        "Contributed to 3 live client applications",
        "Extended internship due to outstanding performance"
      ],
      companySize: "10-50 employees",
      industry: "Software Development",
      logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop&crop=center",
      website: "https://bravintech.com"
    },
    {
      id: 4,
      company: "Kodex Tech",
      position: "React Native Intern",
      duration: "2021 - 2022",
      location: "Lahore, Pakistan",
      type: "Internship",
      description: "First professional experience as a React Native intern, focusing on mobile app development and learning the fundamentals of mobile application architecture.",
      responsibilities: [
        "Developed mobile applications using React Native",
        "Implemented UI components and navigation systems",
        "Integrated APIs and third-party libraries",
        "Participated in app testing and debugging",
        "Learned mobile development best practices"
      ],
      technologies: ["React Native", "JavaScript", "Redux", "Firebase", "REST APIs", "Android Studio", "Xcode"],
      achievements: [
        "Successfully delivered first mobile application",
        "Gained foundation in mobile development",
        "Completed internship with commendation",
        "Transitioned knowledge to web development"
      ],
      companySize: "10-50 employees",
      industry: "Mobile App Development",
      logo: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=100&h=100&fit=crop&crop=center",
      website: "https://kodextech.com"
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
              href="https://linkedin.com/in/hamza-zafar"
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
              href="https://github.com/hamza-zafar"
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
              href="https://wa.me/923150604307"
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