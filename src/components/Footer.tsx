import { Instagram } from 'lucide-react';

interface FooterProps {}

export default function Footer({}: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              farm houses by_v1h
            </h3>
            <p className="text-gray-300 mb-4">
              Premium Luxury Farm Stays & Event Villas in Hyderabad
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-green-400 font-semibold">✓ License Approved</span>
            </div>
            <div className="flex items-center space-x-1 mt-2">
              <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('services');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <p className="text-gray-300 mb-4 text-sm">
              Follow us on Instagram for updates and special offers
            </p>
            <a
              href="https://www.instagram.com/farm_houses_by_v1h"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Instagram size={20} />
              <span>@farm_houses_by_v1h</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">
            Copyright © 2025 farm houses by_v1h. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
