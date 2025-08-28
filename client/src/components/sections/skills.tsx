import { SiReact, SiJavascript, SiHtml5, SiCss3, SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, SiAmazon, SiDocker } from "react-icons/si";
import { Smartphone } from "lucide-react";

export default function Skills() {
  const skills = [
    { icon: SiReact, name: "React.js", color: "text-blue-500" },
    { icon: SiJavascript, name: "JavaScript", color: "text-yellow-500" },
    { icon: SiHtml5, name: "HTML5", color: "text-orange-500" },
    { icon: SiCss3, name: "CSS3", color: "text-blue-600" },
    { icon: SiNodedotjs, name: "Node.js", color: "text-green-500" },
    { icon: SiExpress, name: "Express.js", color: "text-gray-600" },
    { icon: SiMongodb, name: "MongoDB", color: "text-green-600" },
    { icon: SiMysql, name: "MySQL", color: "text-blue-700" },
    { icon: SiGit, name: "Git", color: "text-red-500" },
    { icon: SiAmazon, name: "AWS", color: "text-orange-400" },
    { icon: SiDocker, name: "Docker", color: "text-blue-500" },
    { icon: Smartphone, name: "React Native", color: "text-purple-500" },
  ];

  return (
    <section id="skills" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate">
          <h2 className="text-4xl font-bold text-center mb-16 text-foreground">Technical Skills</h2>
          
          {/* MERN Stack Highlight */}
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold mb-4 text-primary">MERN Stack Specialist</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert in MongoDB, Express.js, React.js, and Node.js with hands-on experience 
              building full-stack applications from concept to deployment.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skill-card bg-white p-6 rounded-xl text-center shadow-lg"
                  data-testid={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <IconComponent className={`text-4xl ${skill.color} mb-4 mx-auto`} />
                  <h4 className="font-semibold">{skill.name}</h4>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
