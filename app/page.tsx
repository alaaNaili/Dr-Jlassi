import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Expert Women's Healthcare
              </h1>
              <p className="text-xl mb-4 text-primary-100">
                Specialized in Gynecology, Obstetrics, Fertility Treatment, and Minimally Invasive Surgery
              </p>
              <p className="text-lg mb-8 text-primary-200">
                Providing compassionate, personalized care for women at every stage of life
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/appointments" className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 text-center">
                  Book Appointment
                </Link>
                <Link href="/services" className="bg-transparent text-white border-2 border-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 text-center">
                  Our Services
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold">15+ Years Experience</h3>
                      <p className="text-primary-100">Expert in women's health</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold">Advanced Technology</h3>
                      <p className="text-primary-100">3D/4D ultrasound & laparoscopy</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold">Compassionate Care</h3>
                      <p className="text-primary-100">Your comfort is our priority</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Specialties</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive women's healthcare services with expertise and compassion
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Gynecology & Obstetrics',
                description: 'Complete prenatal care, pregnancy monitoring, and gynecological health services',
                icon: '👶'
              },
              {
                title: 'Fertility Treatment',
                description: 'Expert evaluation and personalized treatment for fertility challenges',
                icon: '🤰'
              },
              {
                title: 'Breast Diseases',
                description: 'Comprehensive screening, diagnosis, and treatment of breast conditions',
                icon: '🎗️'
              },
              {
                title: 'Laparoscopic Surgery',
                description: 'Minimally invasive procedures for faster recovery and better outcomes',
                icon: '🔬'
              },
              {
                title: 'Ultrasound Services',
                description: 'Advanced 2D, 3D, and 4D imaging for accurate diagnosis',
                icon: '📡'
              },
              {
                title: 'Women\'s Health',
                description: 'Preventive care, screenings, and treatment for all stages of life',
                icon: '💊'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link href="/services" className="text-primary-600 font-medium hover:text-primary-700">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Practice</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We combine expertise, technology, and compassion to provide exceptional care
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Board Certified</h3>
              <p className="text-gray-600">Specialized training and certification in gynecology & obstetrics</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Modern Facility</h3>
              <p className="text-gray-600">State-of-the-art equipment including 3D/4D ultrasound</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Personalized Care</h3>
              <p className="text-gray-600">Individual attention and customized treatment plans</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600">Convenient appointment times to fit your schedule</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Schedule your consultation today and experience compassionate, expert care
          </p>
          <Link href="/appointments" className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  );
}