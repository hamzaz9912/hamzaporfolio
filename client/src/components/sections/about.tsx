import { Award, Code2, Zap, Heart } from "lucide-react";

export default function About() {
  const achievements = [
    { icon: Code2, title: "3+ Years", description: "Experience", color: "text-blue-500" },
    { icon: Award, title: "50+", description: "Projects Completed", color: "text-green-500" },
    { icon: Zap, title: "15+", description: "Technologies Mastered", color: "text-yellow-500" },
    { icon: Heart, title: "100%", description: "Client Satisfaction", color: "text-red-500" },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full animate-float-slow"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-accent rounded-full animate-float"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary rounded-lg rotate-45 animate-spin-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="scroll-animate">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-foreground animate-slideUp">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full animate-scaleIn"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-slideInLeft">
              {/* Enhanced profile image */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
                  alt="Professional headshot of Muhammad Hamza"
                  className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-500 border-4 border-white dark:border-gray-800"
                  data-testid="img-profile"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Floating tech icons */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center animate-bounce">
                  <Code2 className="w-6 h-6" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center animate-pulse">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="animate-slideInRight">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Passionate Full-Stack Developer
                </h3>
                
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-lg animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    With over 3 years of experience in MERN stack development, I specialize in creating 
                    robust, scalable web applications. My journey began after completing my Bachelor's degree 
                    in December 2021, starting as a React Native intern at Kodex Tech.
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-lg animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                    From React Native development at Kodex Tech to MERN stack expertise at Bravin Tech, 
                    PSEB bootcamp training, and now as a Software Engineer at Built in Logix, I've 
                    consistently grown through each role, turning complex problems into elegant solutions.
                  </p>
                </div>

                {/* Enhanced achievement cards */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {achievements.map((achievement, index) => {
                    const IconComponent = achievement.icon;
                    return (
                      <div
                        key={achievement.title}
                        className="group p-6 bg-secondary dark:bg-gray-800 rounded-xl hover:bg-gradient-to-br hover:from-primary/10 hover:to-accent/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden"
                        style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                        data-testid={`stat-${achievement.description.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-500"></div>
                        
                        <div className="relative z-10 text-center">
                          <div className="inline-flex items-center justify-center w-12 h-12 bg-white dark:bg-gray-700 rounded-full mb-3 group-hover:animate-spin-slow">
                            <IconComponent className={`w-6 h-6 ${achievement.color}`} />
                          </div>
                          <div className="text-2xl font-bold text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                            {achievement.title}
                          </div>
                          <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                            {achievement.description}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
