import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services - Luxe Nails & Spa',
  description: 'Explore our comprehensive menu of nail care services including manicures, pedicures, nail art, and spa treatments.',
};

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  category: string;
}

const services: Service[] = [
  {
    id: 1,
    name: 'Classic Manicure',
    description: 'Traditional nail care including shaping, cuticle care, and polish application',
    price: '$35',
    duration: '45 min',
    category: 'Manicures',
  },
  {
    id: 2,
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish that cures under UV light for chip-free nails',
    price: '$50',
    duration: '60 min',
    category: 'Manicures',
  },
  {
    id: 3,
    name: 'Deluxe Spa Manicure',
    description: 'Premium treatment with exfoliation, hot stone massage, and hydrating mask',
    price: '$65',
    duration: '75 min',
    category: 'Manicures',
  },
  {
    id: 4,
    name: 'Classic Pedicure',
    description: 'Complete foot care with soak, scrub, massage, and polish',
    price: '$45',
    duration: '60 min',
    category: 'Pedicures',
  },
  {
    id: 5,
    name: 'Gel Pedicure',
    description: 'Spa pedicure finished with long-lasting gel polish',
    price: '$60',
    duration: '75 min',
    category: 'Pedicures',
  },
  {
    id: 6,
    name: 'Luxury Spa Pedicure',
    description: 'Ultimate pampering with paraffin wax, extended massage, and premium products',
    price: '$85',
    duration: '90 min',
    category: 'Pedicures',
  },
  {
    id: 7,
    name: 'Acrylic Full Set',
    description: 'Durable acrylic extensions for length and strength',
    price: '$65',
    duration: '90 min',
    category: 'Nail Enhancements',
  },
  {
    id: 8,
    name: 'Dip Powder Nails',
    description: 'Lightweight, durable alternative to acrylics with vibrant color options',
    price: '$55',
    duration: '75 min',
    category: 'Nail Enhancements',
  },
  {
    id: 9,
    name: 'Nail Art (per nail)',
    description: 'Custom designs, patterns, and embellishments to express your style',
    price: '$5-15',
    duration: '15 min',
    category: 'Specialty Services',
  },
  {
    id: 10,
    name: 'Nail Repair',
    description: 'Fix broken or damaged nails to restore their beauty',
    price: '$10',
    duration: '15 min',
    category: 'Specialty Services',
  },
];

const categories = Array.from(new Set(services.map(s => s.category)));

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Discover our comprehensive menu of nail care and spa services, 
            designed to help you look and feel your absolute best
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding">
        <div className="container-custom">
          {categories.map((category) => (
            <div key={category} className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 pb-3 border-b-2 border-primary-400">
                {category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services
                  .filter((service) => service.category === category)
                  .map((service) => (
                    <div
                      key={service.id}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                    >
                      <div className="bg-gradient-to-br from-primary-500 to-primary-600 h-2 group-hover:h-3 transition-all duration-300"></div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                          <span className="text-2xl font-bold text-primary-600">{service.price}</span>
                        </div>
                        <p className="text-gray-600 mb-4">{service.description}</p>
                        <div className="flex items-center text-sm text-gray-500">
                          <svg className="w-4 h-4 mr-1" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{service.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Book Your Service?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us today to schedule your appointment
          </p>
          <a href="/booking" className="btn-primary">
            Book Now
          </a>
        </div>
      </section>
    </div>
  );
}
