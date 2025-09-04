import React from 'react';
import { MapPin, Route, Truck } from 'lucide-react';

export function Hero() {
  return (
    <div className="pt-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Vitaran</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your Trusted Partner in Logistics and Transportation
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://glittering-custard-690070.netlify.app/">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
                Track Your Order
              </button>
            </a>
            <a href="https://peaceful-sprite-aa5134.netlify.app/">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition">
                Book Now
              </button>
            </a>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <MapPin className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-Time Tracking</h3>
            <p className="text-gray-600">
              Monitor your shipments in real-time with our advanced tracking
              system
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <Route className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Route Optimization</h3>
            <p className="text-gray-600">
              Efficient route planning for faster and cost-effective deliveries
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <Truck className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Reliable Fleet</h3>
            <p className="text-gray-600">
              Modern fleet of vehicles ensuring safe and timely deliveries
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
