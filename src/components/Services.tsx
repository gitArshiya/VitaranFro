import React from 'react';
import { Map, Settings, Truck, Package } from 'lucide-react';

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
            <Settings className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Technical Driven Solutions</h3>
            <p className="text-gray-600">Advanced technology integration for seamless logistics management</p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
            <Package className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Project Logistics</h3>
            <p className="text-gray-600">Specialized handling for complex project cargo requirements</p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
            <Map className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-Time Map Tracking</h3>
            <p className="text-gray-600">Live tracking and monitoring of your shipments</p>
          </div>
          <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
            <Truck className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Reliable Truck Solutions</h3>
            <p className="text-gray-600">Dependable fleet for all your transportation needs</p>
          </div>
        </div>
      </div>
    </section>
  );
}