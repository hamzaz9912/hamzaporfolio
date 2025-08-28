import { SiWhatsapp, SiLinkedin, SiGithub } from "react-icons/si";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-50">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn text-white p-4 rounded-full shadow-lg"
        data-testid="link-whatsapp"
      >
        <SiWhatsapp className="text-2xl" />
      </a>
      
      {/* LinkedIn Button */}
      <a
        href="https://linkedin.com/in/muhammad-hamza"
        target="_blank"
        rel="noopener noreferrer"
        className="linkedin-btn text-white p-4 rounded-full shadow-lg"
        data-testid="link-linkedin"
      >
        <SiLinkedin className="text-2xl" />
      </a>
      
      {/* GitHub Button */}
      <a
        href="https://github.com/muhammad-hamza"
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn text-white p-4 rounded-full shadow-lg"
        data-testid="link-github"
      >
        <SiGithub className="text-2xl" />
      </a>
    </div>
  );
}
