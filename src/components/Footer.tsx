import React from 'react';
import { Link, Truck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center">
              <Truck className="h-8 w-8" />
              <span className="ml-2 text-xl font-bold">Vitaran</span>
            </div>
            <p className="mt-4">
              Your trusted logistics partner for reliable transportation
              solutions.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="hover:text-blue-200">
                  Features
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="https://effulgent-llama-e422f8.netlify.app/">
                  Help and Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>Technical Solutions</li>
              <li>Project Logistics</li>
              <li>Real-Time Tracking</li>
              <li>Truck Delivery</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <ul className="space-y-2">
              <li>Facebook</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-blue-500 text-center">
          <p>&copy; {new Date().getFullYear()} Vitaran. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
