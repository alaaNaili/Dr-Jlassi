import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Gynecology & Obstetrics Services',
  description: 'Specialized care in gynecology, obstetrics, fertility, breast diseases, laparoscopic surgery, and ultrasound.',
};

const services = [
  {
    title: 'Gynecology & Obstetrics',
    description: 'Comprehensive women\'s health care including prenatal care, pregnancy monitoring, and gynecological examinations.',
    icon: '👶',
    features: [
      'Prenatal and postnatal care',
      'Pregnancy monitoring and consultations',
      'Delivery and labor management',
      'Gynecological examinations',
      'Contraception counseling',
      'Menopause management'
    ]
  },
  {
    title: 'Sterility & Fertility Treatment',
    description: 'Expert evaluation and treatment for couples experiencing fertility challenges.',
    icon: '🤰',
    features: [
      'Fertility assessment and diagnosis',
      'Ovulation induction',
      'Fertility counseling',
      'Hormonal treatment',
      'Pre-conception counseling',
      'Infertility management'
    ]
  },
  {
    title: 'Breast Diseases',
    description: 'Specialized care for breast health including screening, diagnosis, and treatment of breast conditions.',
    icon: '🎗️',
    features: [
      'Breast examination and screening',
      'Breast ultrasound',
      'Breast disease diagnosis',
      'Benign breast condition treatment',
      'Breast cancer screening',
      'Follow-up care and monitoring'
    ]
  },
  {
    title: 'Laparoscopic Surgery',
    description: 'Minimally invasive surgical procedures with faster recovery and less scarring.',
    icon: '🔬',
    features: [
      'Laparoscopic hysterectomy',
      'Ovarian cyst removal',
      'Endometriosis treatment',
      'Fibroid removal',
      'Tubal ligation',
      'Diagnostic laparoscopy'
    ]
  },
  {
    title: 'Ultrasound Services',
    description: 'Advanced ultrasound imaging for accurate diagnosis and pregnancy monitoring.',
    icon: '📡',
    features: [
      'Obstetric ultrasound (2D, 3D, 4D)',
      'Fetal growth monitoring',
      'Pelvic ultrasound',
      'Breast ultrasound',
      'Transvaginal ultrasound',
      'Early pregnancy assessment'
    ]
  },
  {
    title: 'Women\'s Health Consultation',
    description: 'Personalized consultations for all aspects of women\'s health and wellness.',
    icon: '💊',
    features: [
      'Annual gynecological check-ups',
      'Pap smear testing',
      'STI screening and treatment',
      'Hormonal disorder management',
      'Menstrual disorder treatment',
      'Preventive care counseling'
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
              Specialized care in Gynecology, Obstetrics, Fertility, Breast Health, and Minimally Invasive Surgery
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Comprehensive Women's Healthcare</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              We provide expert medical care with a focus on women's health at every stage of life, 
              from adolescence through pregnancy and menopause.
            </p>
          </div>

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

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Our Practice</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Care</h3>
              <p className="text-gray-600 text-sm">Board-certified specialist with years of experience</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Modern Equipment</h3>
              <p className="text-gray-600 text-sm">Latest technology for diagnosis and treatment</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Compassionate Approach</h3>
              <p className="text-gray-600 text-sm">Personalized care with empathy and understanding</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Flexible Hours</h3>
              <p className="text-gray-600 text-sm">Convenient scheduling to fit your lifestyle</p>
            </div>
          </div>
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