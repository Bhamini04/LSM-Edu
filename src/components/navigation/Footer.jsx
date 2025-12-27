import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                EduPro LMS
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering learners worldwide with cutting-edge online education and innovative learning experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              <Link to="/student/courses" className="block text-gray-400 hover:text-white transition-colors">
                Browse Courses
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          <div>
            <span className="text-white font-semibold mb-4 block">Support</span>
            <div className="space-y-2">
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Help Center
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="block text-gray-400 hover:text-white transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 EduPro LMS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;