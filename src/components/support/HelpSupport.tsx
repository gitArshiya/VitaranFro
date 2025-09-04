import React from 'react';
import { HelpCircle, MessageCircle, Phone, Mail } from 'lucide-react';

export function HelpSupport() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Help & Support
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We're here to help you with any questions or concerns
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* FAQs Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <HelpCircle className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer">
                  <span>How do I track my shipment?</span>
                </summary>
                <p className="mt-2 text-gray-600">
                  You can track your shipment by entering your tracking number on our homepage or in your account dashboard.
                </p>
              </details>
              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer">
                  <span>What are your delivery times?</span>
                </summary>
                <p className="mt-2 text-gray-600">
                  Delivery times vary by location and service type. Standard delivery typically takes 2-3 business days.
                </p>
              </details>
            </div>
          </div>

          {/* Live Chat Support */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <MessageCircle className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Live Chat Support</h3>
            <p className="text-gray-600 mb-4">
              Chat with our support team in real-time for immediate assistance.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Start Chat
            </button>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Phone className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-600 mr-3" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-600 mr-3" />
                <span>support@vitaran.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Support Hours */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Support Hours</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium">Weekdays</h4>
              <p className="text-gray-600">9:00 AM - 8:00 PM</p>
            </div>
            <div>
              <h4 className="font-medium">Weekends</h4>
              <p className="text-gray-600">10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}