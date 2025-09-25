import { useEffect } from "react";
import Navbar from "../components/navigation/navbar";
import Hero from "../components/sections/hero";
import About from "../components/sections/about";
import Skills from "../components/sections/skills";
import Projects from "../components/sections/projects";
import Testimonials from "../components/sections/testimonials";
import Contact from "../components/sections/contact";
import Footer from "../components/sections/footer";
import FloatingButtons from "../components/ui/floating-buttons";
import BackToTop from "../components/ui/back-to-top";
import Chatbot from "../components/ui/chatbot";

export default function Home() {
  useEffect(() => {
    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate').forEach(el => {
      observer.observe(el);
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('text-primary');
        link.classList.add('text-foreground');
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
          link.classList.remove('text-foreground');
          link.classList.add('text-primary');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
      <BackToTop />
      <Chatbot />
    </div>
  );
}
