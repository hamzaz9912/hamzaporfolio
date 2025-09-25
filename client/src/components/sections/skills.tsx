import { SiReact, SiJavascript, SiHtml5, SiCss3, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, SiAmazon, SiDocker } from "react-icons/si";
import { Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Skills() {
  const { t } = useTranslation();
  const skills = [
    { icon: SiReact, name: "React.js", color: "text-blue-500", level: 95 },
    { icon: SiJavascript, name: "JavaScript", color: "text-yellow-500", level: 90 },
    { icon: SiHtml5, name: "HTML5", color: "text-orange-500", level: 95 },
    { icon: SiCss3, name: "CSS3", color: "text-blue-600", level: 85 },
    { icon: SiNodedotjs, name: "Node.js", color: "text-green-500", level: 90 },
    { icon: SiExpress, name: "Express.js", color: "text-gray-600", level: 85 },
    { icon: SiMongodb, name: "MongoDB", color: "text-green-600", level: 80 },
    { icon: SiMysql, name: "MySQL", color: "text-blue-700", level: 75 },
    { icon: SiGit, name: "Git", color: "text-red-500", level: 85 },
    { icon: SiAmazon, name: "AWS", color: "text-orange-400", level: 70 },
    { icon: SiDocker, name: "Docker", color: "text-blue-500", level: 65 },
    { icon: Smartphone, name: "React Native", color: "text-purple-500", level: 80 },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-foreground animate-slideUp">
              {t('skills.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full animate-scaleIn"></div>
          </div>
          
          {/* MERN Stack Highlight */}
          <div className="text-center mb-12 animate-fadeIn">
            <div className="inline-block bg-gradient-to-r from-primary to-accent p-6 rounded-2xl mb-6">
              <h3 className="text-2xl font-semibold text-white">{t('skills.mernTitle')}</h3>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              {t('skills.mernDescription')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skill-card bg-white dark:bg-gray-700 p-6 rounded-xl text-center shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-2 group relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  data-testid={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Skill level indicator */}
                  <div className="absolute top-2 right-2 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {skill.level}%
                  </div>
                  
                  <div className="relative z-10">
                    <div className="mb-4 transform group-hover:scale-110 transition-transform duration-500">
                      <IconComponent className={`text-4xl ${skill.color} mx-auto animate-float-slow group-hover:animate-spin-slow`} />
                    </div>
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {skill.name}
                    </h4>
                    
                    {/* Skill progress bar */}
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating particles */}
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
                </div>
              );
            })}
          </div>

          {/* Additional animated elements */}
          <div className="flex justify-center mt-16 space-x-8">
            <div className="text-center animate-slideInLeft">
              <div className="text-3xl font-bold text-primary mb-2">12+</div>
              <div className="text-muted-foreground">{t('skills.stats.technologies')}</div>
            </div>
            <div className="text-center animate-scaleIn">
              <div className="text-3xl font-bold text-accent mb-2">3+</div>
              <div className="text-muted-foreground">{t('skills.stats.experience')}</div>
            </div>
            <div className="text-center animate-slideInRight">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">{t('skills.stats.projects')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
