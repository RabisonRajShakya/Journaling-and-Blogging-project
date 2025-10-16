import { NavLink } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-white text-gray-900 py-12 mt-10 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo / Brand Section */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold text-black mb-4">
              MyJournal
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Your personal space for thoughts, reflections, and memories. Start your journaling journey today.
            </p>
            <div className="flex space-x-3">
              <NavLink to="#" className="w-10 h-10 bg-gray-200 hover:bg-blue-600 hover:text-white rounded-full flex items-center justify-center transition-colors duration-300">
                <Facebook size={18} />
              </NavLink>
              <NavLink to="#" className="w-10 h-10 bg-gray-200 hover:bg-blue-400 hover:text-white rounded-full flex items-center justify-center transition-colors duration-300">
                <Twitter size={18} />
              </NavLink>
              <NavLink to="#" className="w-10 h-10 bg-gray-200 hover:bg-pink-600 hover:text-white rounded-full flex items-center justify-center transition-colors duration-300">
                <Instagram size={18} />
              </NavLink>
              <NavLink to="#" className="w-10 h-10 bg-gray-200 hover:bg-blue-700 hover:text-white rounded-full flex items-center justify-center transition-colors duration-300">
                <Linkedin size={18} />
              </NavLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/profile" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Profile
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/blog" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/help" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Help Center
                </NavLink>
              </li>
              <li>
                <NavLink to="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Privacy Policy
                </NavLink>
              </li>
              <li>
                <NavLink to="/terms" className="text-gray-700 hover:text-blue-600 transition-colors duration-300 flex items-center">
                  <span className="mr-2">›</span> Terms of Service
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start text-gray-700">
                <Mail size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-sm">rabisonshakya6@gmail.com</span>
              </li>
              <li className="flex items-start text-gray-700">
                <Phone size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-sm">+977 9861492520</span>
              </li>
              <li className="flex items-start text-gray-700">
                <MapPin size={18} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-sm">123 Journal St, Suite 100<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-300 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-600 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} MyJournal. All rights reserved.
            </div>

            {/* Additional Links */}
            <div className="flex space-x-6 text-sm">
              <NavLink to="/sitemap" className="text-gray-700 hover:text-blue-600 transition-colors duration-300">
                Sitemap
              </NavLink>
              <NavLink to="/accessibility" className="text-gray-700 hover:text-blue-600 transition-colors duration-300">
                Accessibility
              </NavLink>
              <NavLink to="/cookies" className="text-gray-700 hover:text-blue-600 transition-colors duration-300">
                Cookie Policy
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;