import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us - Luxe Nails & Spa',
  description: 'Learn about our story, meet our talented team, and discover what makes Luxe Nails & Spa the premier nail salon.',
};

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Owner & Master Nail Technician',
      bio: '15+ years of experience in nail artistry and salon management',
    },
    {
      name: 'Michelle Lee',
      role: 'Senior Nail Technician',
      bio: 'Specialist in nail art and gel techniques with 10 years experience',
    },
    {
      name: 'Jessica Martinez',
      role: 'Spa Pedicure Specialist',
      bio: 'Expert in luxury spa treatments and customer care',
    },
    {
      name: 'Emily Chen',
      role: 'Nail Technician',
      bio: 'Passionate about creating beautiful, healthy nails for every client',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Your trusted destination for premium nail care and spa services
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2015, Luxe Nails & Spa has been dedicated to providing exceptional 
                  nail care services in a welcoming and luxurious environment. What started as a 
                  small dream has blossomed into a beloved community destination for beauty and relaxation.
                </p>
                <p>
                  We believe that nail care is more than just a beauty treatment—it's an essential 
                  form of self-care and personal expression. Our mission is to help every client 
                  feel confident, pampered, and beautiful while experiencing the highest standards 
                  of service and hygiene.
                </p>
                <p>
                  At Luxe Nails & Spa, we combine traditional techniques with innovative trends, 
                  using only premium products that are safe for you and the environment. Our team 
                  stays current with the latest nail artistry techniques and industry standards 
                  through continuous education and training.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-400 to-accent-500 rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="text-6xl font-bold mb-4">10+</div>
                  <div className="text-2xl font-serif">Years of Excellence</div>
                  <div className="text-lg mt-6 opacity-90">Serving our community</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on the quality of our products or services, ensuring every client 
                receives the best possible experience.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-14 h-14 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-secondary-700" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Client Care</h3>
              <p className="text-gray-600">
                Your comfort, satisfaction, and safety are our top priorities. We treat every client 
                like family.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="w-14 h-14 bg-accent-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-accent-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We stay ahead of trends and continuously learn new techniques to offer you the latest 
                in nail artistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Meet Our Team</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our talented professionals are dedicated to making you look and feel amazing
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="mb-4 relative">
                  <div className="w-48 h-48 mx-auto bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                    <svg className="w-24 h-24 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Experience the Luxe Difference
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join our family of satisfied clients and discover why we're the preferred choice for nail care
          </p>
          <a href="/booking" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl inline-block">
            Book Your Appointment
          </a>
        </div>
      </section>
    </div>
  );
}
