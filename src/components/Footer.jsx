import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                OTTFLIX
              </div>
              <div className="text-xs font-bold text-gray-300">PRO</div>
            </div>
            <p className="text-gray-400 text-sm">
              Your ultimate entertainment destination for unlimited movies and
              shows.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Movies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  My List
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Profile
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-200"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-gray-900 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg transition-all duration-200"
              >
                <FiTwitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg transition-all duration-200"
              >
                <FiGithub className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-900 hover:bg-red-600 text-gray-400 hover:text-white rounded-lg transition-all duration-200"
              >
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              © 2024 OTTFLIX PRO. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Privacy
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Terms
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
