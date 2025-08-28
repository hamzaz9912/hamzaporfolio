import { useState } from "react";
import { ChevronLeft, ChevronRight, Github, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  featured?: boolean;
  demoUrl?: string;
  githubUrl?: string;
  rating: number;
}

interface ProjectSliderProps {
  title: string;
  projects: Project[];
  category: string;
  gradient: string;
}

export default function ProjectSlider({ title, projects, category, gradient }: ProjectSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative mb-12">
      {/* Category Header */}
      <div className="text-center mb-8">
        <div className={`inline-block ${gradient} p-6 rounded-2xl mb-4 transform hover:scale-105 transition-transform duration-300`}>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-muted-foreground">Showcasing expertise in {category} development</p>
      </div>

      {/* Slider Container */}
      <div className="relative overflow-hidden rounded-2xl shadow-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div key={project.id} className="w-full flex-shrink-0 relative">
              <div className="relative h-96 md:h-[500px] group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    
                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center">
                        <Star className="w-4 h-4 mr-1" />
                        Featured
                      </div>
                    )}

                    {/* Rating Stars */}
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < project.rating ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} 
                        />
                      ))}
                      <span className="ml-2 text-sm">({project.rating}/5)</span>
                    </div>

                    <h3 className="text-3xl font-bold mb-3 animate-slideInLeft">{project.title}</h3>
                    <p className="text-lg mb-4 leading-relaxed animate-slideInRight">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6 animate-fadeIn">
                      {project.technologies.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-4 animate-slideUp">
                      <a
                        href={project.githubUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/30"
                        data-testid={`link-github-${project.id}`}
                      >
                        <Github className="w-5 h-5 mr-2" />
                        Code
                      </a>
                      <a
                        href={project.demoUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center px-6 py-3 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                        data-testid={`link-demo-${project.id}`}
                      >
                        <ExternalLink className="w-5 h-5 mr-2" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <Button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm border border-white/30 transition-all duration-300"
          data-testid="button-prev-slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        
        <Button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm border border-white/30 transition-all duration-300"
          data-testid="button-next-slide"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-6 space-x-2">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-primary scale-125' 
                : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary/50'
            }`}
            data-testid={`dot-${index}`}
          />
        ))}
      </div>

      {/* Project Counter */}
      <div className="text-center mt-4 text-muted-foreground">
        <span className="text-lg font-semibold text-primary">{currentIndex + 1}</span>
        <span className="mx-2">of</span>
        <span className="text-lg font-semibold text-primary">{projects.length}</span>
        <span className="ml-2">projects</span>
      </div>
    </div>
  );
}