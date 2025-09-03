import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  platform: string;
  rating: number;
  review: string;
  project: string;
  avatar?: string;
  date: string;
  verified: boolean;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "TechStart Inc.",
      platform: "Upwork",
      rating: 5,
      review: "Muhammad Hamza delivered exceptional work on our React Native app. His attention to detail and ability to understand complex requirements was outstanding. The app performs flawlessly and our users love it!",
      project: "React Native Mobile App",
      date: "2024-08-15",
      verified: true
    },
    {
      id: "2",
      name: "David Chen",
      role: "CTO",
      company: "InnovateLab",
      platform: "Upwork",
      rating: 5,
      review: "Working with Hamza was a game-changer for our startup. He built our entire MERN stack application from scratch, including AI integration. His code quality is top-notch and he always delivers on time.",
      project: "Full-Stack Web Application with AI",
      date: "2024-07-22",
      verified: true
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      role: "Founder",
      company: "EduTech Solutions",
      platform: "Upwork",
      rating: 5,
      review: "Hamza transformed our educational platform with modern UI/UX and seamless functionality. His expertise in React and Node.js helped us scale from MVP to production. Highly recommended!",
      project: "Educational Platform Redesign",
      date: "2024-06-10",
      verified: true
    },
    {
      id: "4",
      name: "Michael Thompson",
      role: "CEO",
      company: "DataFlow Corp",
      platform: "Upwork",
      rating: 5,
      review: "The AI chatbot Hamza integrated into our system has revolutionized our customer support. His technical knowledge and problem-solving skills are exceptional. Will definitely work with him again!",
      project: "AI Chatbot Integration",
      date: "2024-05-18",
      verified: true
    },
    {
      id: "5",
      name: "Lisa Wang",
      role: "Marketing Director",
      company: "GrowthHack Agency",
      platform: "Upwork",
      rating: 5,
      review: "Hamza's work on our marketing dashboard was outstanding. He not only delivered a beautiful, responsive design but also optimized performance significantly. Our team is thrilled with the results!",
      project: "Marketing Analytics Dashboard",
      date: "2024-04-25",
      verified: true
    },
    {
      id: "6",
      name: "Robert Kim",
      role: "Lead Developer",
      company: "BlockChain Solutions",
      platform: "Upwork",
      rating: 5,
      review: "Hamza's expertise in Web3 and blockchain development helped us launch our NFT marketplace successfully. His understanding of smart contracts and modern web technologies is impressive.",
      project: "NFT Marketplace Platform",
      date: "2024-03-12",
      verified: true
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex]);

  const currentTestimonial = testimonials[currentIndex];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by professionals worldwide on leading platforms
          </p>
        </motion.div>

        {/* Main Testimonial Card */}
        <motion.div
          key={currentTestimonial.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full translate-y-12 -translate-x-12"></div>

            <div className="relative z-10">
              {/* Quote Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center mb-6">
                <div className="flex items-center space-x-1">
                  {renderStars(currentTestimonial.rating)}
                </div>
              </div>

              {/* Review Text */}
              <blockquote className="text-xl md:text-2xl text-center text-gray-700 dark:text-gray-300 mb-8 leading-relaxed font-medium">
                "{currentTestimonial.review}"
              </blockquote>

              {/* Client Info */}
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {currentTestimonial.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {currentTestimonial.role} at {currentTestimonial.company}
                    </p>
                  </div>
                </div>

                {/* Platform & Verification */}
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {currentTestimonial.platform}
                    </span>
                    {currentTestimonial.verified && (
                      <div className="flex items-center text-green-600 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                        Verified
                      </div>
                    )}
                  </div>
                </div>

                {/* Project & Date */}
                <div className="text-sm text-muted-foreground">
                  <p className="mb-1">
                    <span className="font-medium">Project:</span> {currentTestimonial.project}
                  </p>
                  <p>
                    <span className="font-medium">Date:</span> {new Date(currentTestimonial.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center space-x-6 mt-8"
        >
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full border-2 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full border-2 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">4.9★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">98%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Support</div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together. Join the growing list of satisfied clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              asChild
            >
              <a href="#contact">
                Start Your Project
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
            >
              <a href="https://www.upwork.com/freelancers/~01abcd1234567890" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Upwork Profile
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}