import { MapPin, Calendar, ExternalLink, Users, Award, TrendingUp } from "lucide-react";
import { SiLinkedin, SiGithub, SiWhatsapp } from "react-icons/si";
import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/navigation/navbar";
import Footer from "../components/sections/footer";

interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
  responsibilities?: string[];
  achievements?: string[];
  industry?: string;
  companySize?: string;
}

export default function Experiences() {
  const { t } = useTranslation();

  const experiences = t('experiences.experiences', { returnObjects: true }) as Experience[];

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
              {t('experiences.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-102 animate-slideInFromSide"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {/* Company Header */}
                <div className="p-8 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl animate-pulse-soft shadow-lg">
                      {experience.company.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-foreground mb-1">
                        {experience.company}
                      </h3>
                      <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-2">{experience.position}</p>
                      <div className="flex items-center space-x-6 text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5" />
                          <span className="font-medium">{experience.period}</span>
                        </div>
                      </div>
                    </div>
                    {experience.company === "Built in Logix" && experience.position === "Software Engineer" && (
                      <div className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-pulse shadow-lg">
                        Current Role
                      </div>
                    )}
                  </div>

                  <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
                    {experience.description}
                  </p>
                </div>

                {/* Accordion Details Section */}
                <div className="p-8">
                  <Accordion type="multiple" className="w-full space-y-4">
                    {experience.responsibilities && experience.responsibilities.length > 0 && (
                      <AccordionItem value={`responsibilities-${index}`} className="border border-gray-200 dark:border-gray-700 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center text-left">
                            <Users className="w-5 h-5 mr-3 text-blue-500 flex-shrink-0" />
                            <span className="text-lg font-semibold">Key Responsibilities</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <motion.div layout>
                            <ul className="space-y-3 ml-8">
                              {experience.responsibilities.map((responsibility, idx) => (
                                <li key={idx} className="flex items-start space-x-3 text-muted-foreground">
                                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                                  <span className="leading-relaxed">{responsibility}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    {experience.achievements && experience.achievements.length > 0 && (
                      <AccordionItem value={`achievements-${index}`} className="border border-gray-200 dark:border-gray-700 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center text-left">
                            <Award className="w-5 h-5 mr-3 text-purple-500 flex-shrink-0" />
                            <span className="text-lg font-semibold">Key Achievements</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <motion.div layout>
                            <ul className="space-y-3 ml-8">
                              {experience.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start space-x-3 text-muted-foreground">
                                  <TrendingUp className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                                  <span className="leading-relaxed">{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </AccordionContent>
                      </AccordionItem>
                    )}

                    <AccordionItem value={`technologies-${index}`} className="border border-gray-200 dark:border-gray-700 rounded-lg px-4">
                      <AccordionTrigger className="hover:no-underline">
                        <div className="flex items-center text-left">
                          <span className="w-5 h-5 mr-3 text-green-500 flex-shrink-0">⚡</span>
                          <span className="text-lg font-semibold">Technologies Used</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-2">
                        <motion.div layout>
                          <div className="flex flex-wrap gap-3 ml-8">
                            {experience.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/50 dark:to-purple-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold border border-blue-200 dark:border-blue-800 hover:scale-105 transform transition-transform duration-300 shadow-sm"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </AccordionContent>
                    </AccordionItem>

                    {(experience.industry || experience.companySize) && (
                      <AccordionItem value={`company-${index}`} className="border border-gray-200 dark:border-gray-700 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center text-left">
                            <span className="w-5 h-5 mr-3 text-orange-500 flex-shrink-0">🏢</span>
                            <span className="text-lg font-semibold">Company Information</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-2">
                          <motion.div layout>
                            <div className="space-y-3 text-muted-foreground bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl ml-8">
                              {experience.industry && (
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">Industry:</span>
                                  <span className="font-semibold text-foreground">{experience.industry}</span>
                                </div>
                              )}
                              {experience.companySize && (
                                <div className="flex items-center justify-between">
                                  <span className="font-medium">Company Size:</span>
                                  <span className="font-semibold text-foreground">{experience.companySize}</span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        </AccordionContent>
                      </AccordionItem>
                    )}
                  </Accordion>
                </div>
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