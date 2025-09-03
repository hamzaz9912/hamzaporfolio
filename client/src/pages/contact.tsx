import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import axios from "axios";
import Navbar from "@/components/navigation/navbar";
import Footer from "@/components/sections/footer";
import FloatingButtons from "@/components/ui/floating-buttons";
import BackToTop from "@/components/ui/back-to-top";
import Chatbot from "@/components/ui/chatbot";


export default function Contact() {
   const [formData, setFormData] = useState({
     name: "",
     email: "",
     subject: "",
     message: ""
   });
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [submitMessage, setSubmitMessage] = useState("");

   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setIsSubmitting(true);
     setSubmitMessage("");

     try {
       const response = await axios.post('/api/contact', formData);
       setSubmitMessage(response.data.message || "Message sent successfully!");
       setFormData({ name: "", email: "", subject: "", message: "" });
     } catch (error: any) {
       console.error("Error sending message:", error);
       setSubmitMessage(error.response?.data?.error || "Failed to send message. Please try again.");
     } finally {
       setIsSubmitting(false);
     }
   };

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hamza.z9912@gmail.com",
    link: "mailto:hamza.z9912@gmail.com",
    description: "Drop me a line anytime"
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: "+92 3150604307",
    link: "https://wa.me/923150604307",
    description: "Quick chat on WhatsApp"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Lahore, Pakistan",
    link: "#",
    description: "Available for remote work globally"
  },
  {
    icon: Calendar,
    title: "Response Time",
    value: "Within 24 hours",
    link: "#",
    description: "Usually much faster!"
  }
];

  const services = [
    {
      title: "AI Integration",
      description: "AI-powered features and chatbot implementations",
      price: "Starting from $1500"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your project and create something amazing together
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold mb-6">Send me a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input
                    type="text"
                    placeholder="Project inquiry / Collaboration / etc."
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea
                    placeholder="Tell me about your project, requirements, timeline, budget, etc."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  size="lg"
                  disabled={isSubmitting}
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>

              {submitMessage && (
                <div className={`mt-4 p-4 rounded-lg ${
                  submitMessage.includes("successfully")
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}>
                  {submitMessage}
                </div>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={index}
                      href={info.link}
                      target={
                        info.link.startsWith("http") || info.link.startsWith("mailto")
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        info.link.startsWith("http") || info.link.startsWith("mailto")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-start p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg mr-4">
                        <info.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold group-hover:text-blue-600 transition-colors">
                          {info.title}
                        </h3>
                        <p className="text-muted-foreground">{info.value}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                 <Button 
  asChild
  className="w-full bg-green-600 hover:bg-green-700 text-white"
>
  <a
    href="https://wa.me/923150604307?text=Hi%2C%20I%20have%20a%20question%20about%20your%20services"
    target="_blank"
    rel="noopener noreferrer"
  >
    <MessageCircle className="w-4 h-4 mr-2" />
    WhatsApp Chat
  </a>
</Button>

                  <Button 
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <a href="mailto:hamza.z9912@gmail.com">
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </a>
                  </Button>
                  <Button 
                    asChild
                    variant="outline"
                    className="w-full"
                  >
                    <a href="#" target="_blank">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Meeting
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services & Pricing */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Services & Pricing</h2>
            <p className="text-muted-foreground">Transparent pricing for quality development services</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="font-bold text-lg mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                <div className="text-blue-600 font-bold text-lg">{service.price}</div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mt-8"
          >
            <p className="text-muted-foreground mb-4">
              All projects include free consultation, project planning, and post-launch support
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              asChild
            >
              <a href="https://wa.me/923001234567">Get Custom Quote</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Quick answers to common questions</p>
          </motion.div>
          
          <div className="space-y-6">
            {[
              {
                q: "What's your typical project timeline?",
                a: "Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex applications can take 2-6 months. I provide detailed timelines during consultation."
              },
              {
                q: "Do you work with international clients?",
                a: "Absolutely! I work with clients worldwide and am available in multiple time zones. All communication is in English and I use modern collaboration tools."
              },
              {
                q: "What technologies do you specialize in?",
                a: "I specialize in the MERN stack (MongoDB, Express.js, React.js, Node.js), React Native for mobile, and emerging technologies like AI integration and Web3."
              },
              {
                q: "Do you provide post-launch support?",
                a: "Yes! All projects include 30 days of free support after launch. I also offer ongoing maintenance packages for long-term partnerships."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
              >
                <h3 className="font-semibold text-lg mb-3">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
      <BackToTop />
      <Chatbot />
    </div>
  );
}