import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Medical Services - Dr. Smith',
  description: 'Comprehensive healthcare services including preventive care, chronic disease management, and more.',
};

const services = [
  {
    title: 'General Consultation',
    description: 'Comprehensive health assessments, routine check-ups, and diagnosis of common medical conditions.',
    icon: '🩺',
    features: [
      'Annual physical examinations',
      'Health risk assessments',
      'Diagnostic testing',
      'Treatment planning'
    ]
  },
  {
    title: 'Preventive Care',
    description: 'Stay healthy with regular screenings, vaccinations, and wellness counseling.',
    icon: '💉',
    features: [
      'Immunizations and vaccines',
      'Health screenings',
      'Lifestyle counseling',
      'Disease prevention strategies'
    ]
  },
  {
    title: 'Chronic Disease Management',
    description: 'Ongoing care and support for managing long-term health conditions.',
    icon: '❤️',
    features: [
      'Diabetes management',
      'Hypertension control',
      'Asthma treatment',
      'Medication management'
    ]
  },
  {
    title: 'Women\'s Health',
    description: 'Comprehensive healthcare services tailored to women\'s unique needs.',
    icon: '👩‍⚕️',
    features: [
      'Annual gynecological exams',
      'Contraceptive counseling',
      'Prenatal care coordination',
      'Menopause management'
    ]
  },
  {
    title: 'Minor Procedures',
    description: 'In-office procedures performed in a comfortable, clinical setting.',
    icon: '🔬',
    features: [
      'Wound care and suturing',
      'Skin biopsies',
      'Joint injections',
      'Minor surgical procedures'
    ]
  },
  {
    title: 'Mental Health Support',
    description: 'Compassionate care for mental health concerns and emotional wellbeing.',
    icon: '🧠',
    features: [
      'Anxiety and depression screening',
      'Stress management',
      'Counseling referrals',
      'Mental health medication management'
    ]
  }
];

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-primary-100">
              Comprehensive healthcare services designed to meet all your medical needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="text-accent-500 mr-2 mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Insurance & Payment</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We accept most major insurance plans. Contact our office to verify your coverage. 
            We also offer flexible payment options for uninsured patients.
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"
          >
            Contact Us About Insurance
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Schedule Your Visit?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Take the first step toward better health. Book your appointment today.
          </p>
          <Link 
            href="/appointments" 
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
          >
            Book Appointment
          </Link>
        </div>
      </section>
    </>
  );
}