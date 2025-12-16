'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.gynecology.title,
      description: t.services.gynecology.desc,
      icon: '👶',
      features: t.services.gynecology.features
    },
    {
      title: t.services.fertility.title,
      description: t.services.fertility.desc,
      icon: '🤰',
      features: t.services.fertility.features
    },
    {
      title: t.services.breast.title,
      description: t.services.breast.desc,
      icon: '🎗️',
      features: t.services.breast.features
    },
    {
      title: t.services.laparoscopy.title,
      description: t.services.laparoscopy.desc,
      icon: '🔬',
      features: t.services.laparoscopy.features
    },
    {
      title: t.services.ultrasound.title,
      description: t.services.ultrasound.desc,
      icon: '📡',
      features: t.services.ultrasound.features
    },
    {
      title: t.services.womensHealth.title,
      description: t.services.womensHealth.desc,
      icon: '💊',
      features: t.services.womensHealth.features
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.services.hero.title}</h1>
            <p className="text-xl text-primary-100">
              {t.services.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t.services.comprehensive.title}</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              {t.services.comprehensive.subtitle}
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
          <h2 className="text-3xl font-bold mb-12 text-center">{t.services.whyChoose.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.services.whyChoose.expert.title}</h3>
              <p className="text-gray-600 text-sm">{t.services.whyChoose.expert.desc}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.services.whyChoose.equipment.title}</h3>
              <p className="text-gray-600 text-sm">{t.services.whyChoose.equipment.desc}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.services.whyChoose.approach.title}</h3>
              <p className="text-gray-600 text-sm">{t.services.whyChoose.approach.desc}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.services.whyChoose.hours.title}</h3>
              <p className="text-gray-600 text-sm">{t.services.whyChoose.hours.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t.services.cta.title}
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            {t.services.cta.subtitle}
          </p>
          <Link 
            href="/appointments" 
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
          >
            {t.services.cta.button}
          </Link>
        </div>
      </section>
    </>
  );
}