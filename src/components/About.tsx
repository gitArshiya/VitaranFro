import React from 'react';

export function About() {
  return (
    <section id="about" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
              alt="Logistics Center"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">About Us</h2>
            <p className="text-gray-600 mb-4">
              Vitaran is a leading logistics and transportation company committed to providing innovative solutions
              for businesses of all sizes. With years of experience and a dedication to excellence, we've built
              a reputation for reliability and efficiency.
            </p>
            <p className="text-gray-600 mb-4">
              Our state-of-the-art technology and experienced team ensure that your goods are delivered safely
              and on time, every time. We understand the importance of your cargo and treat each shipment with
              the utmost care and attention.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center">
                <h4 className="text-3xl font-bold text-blue-600">1000+</h4>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div className="text-center">
                <h4 className="text-3xl font-bold text-blue-600">50+</h4>
                <p className="text-gray-600">Cities Covered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}