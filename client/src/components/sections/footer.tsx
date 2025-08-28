import { SiX, SiInstagram, SiFacebook } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-2xl font-bold mb-6" data-testid="footer-name">Muhammad Hamza</div>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            MERN Stack Developer passionate about creating innovative web solutions
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="#"
              className="text-gray-400 hover:text-white text-2xl transition-colors duration-300"
              data-testid="link-twitter"
            >
              <SiX />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white text-2xl transition-colors duration-300"
              data-testid="link-instagram"
            >
              <SiInstagram />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white text-2xl transition-colors duration-300"
              data-testid="link-facebook"
            >
              <SiFacebook />
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400" data-testid="copyright">
              © 2024 Muhammad Hamza. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
