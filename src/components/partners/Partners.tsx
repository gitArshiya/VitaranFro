import React from 'react';

export function Partners() {
  const partners = [
    {
      name: "Global Express",
      logo: "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      description: "International logistics partner"
    },
    {
      name: "FastTrack Logistics",
      logo: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      description: "Express delivery services"
    },
    {
      name: "SafeCargo Solutions",
      logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      description: "Secure cargo handling"
    },
    {
      name: "TechRoute Systems",
      logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      description: "Technology solutions provider"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Our Partners</h2>
          <p className="mt-4 text-xl text-gray-600">
            Working together with industry leaders to provide the best service
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">{partner.name}</h3>
                <p className="mt-2 text-gray-600">{partner.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8">Why Partner With Us?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-xl font-medium text-gray-900 mb-2">Global Network</h4>
              <p className="text-gray-600">Access to worldwide logistics infrastructure</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-xl font-medium text-gray-900 mb-2">Technology Integration</h4>
              <p className="text-gray-600">Seamless systems and process integration</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="text-xl font-medium text-gray-900 mb-2">Growth Opportunities</h4>
              <p className="text-gray-600">Expand your business with our network</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}