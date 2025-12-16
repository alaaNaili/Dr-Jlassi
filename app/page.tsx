'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                {t.home.hero.title}
              </h1>
              <p className="text-xl mb-4 text-primary-100">
                {t.home.hero.subtitle}
              </p>
              <p className="text-lg mb-8 text-primary-200">
                {t.home.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/appointments" className="bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 text-center">
                  {t.home.hero.bookButton}
                </Link>
                <Link href="/services" className="bg-transparent text-white border-2 border-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 text-center">
                  {t.home.hero.servicesButton}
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
                      <h3 className="font-bold">{t.home.features.experience}</h3>
                      <p className="text-primary-100">{t.home.features.experienceDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold">{t.home.features.technology}</h3>
                      <p className="text-primary-100">{t.home.features.technologyDesc}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✓</span>
                    </div>
                    <div>
                      <h3 className="font-bold">{t.home.features.care}</h3>
                      <p className="text-primary-100">{t.home.features.careDesc}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.home.specialties.title}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t.home.specialties.subtitle}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: t.home.specialties.gynecology.title,
                description: t.home.specialties.gynecology.desc,
                icon: '👶'
              },
              {
                title: t.home.specialties.fertility.title,
                description: t.home.specialties.fertility.desc,
                icon: '🤰'
              },
              {
                title: t.home.specialties.breast.title,
                description: t.home.specialties.breast.desc,
                icon: '🎗️'
              },
              {
                title: t.home.specialties.laparoscopy.title,
                description: t.home.specialties.laparoscopy.desc,
                icon: '🔬'
              },
              {
                title: t.home.specialties.ultrasound.title,
                description: t.home.specialties.ultrasound.desc,
                icon: '📡'
              },
              {
                title: t.home.specialties.womensHealth.title,
                description: t.home.specialties.womensHealth.desc,
                icon: '💊'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link href="/services" className="text-primary-600 font-medium hover:text-primary-700">
                  {t.home.specialties.learnMore} →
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.home.whyChoose.title}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {t.home.whyChoose.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.home.whyChoose.certified.title}</h3>
              <p className="text-gray-600">{t.home.whyChoose.certified.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.home.whyChoose.facility.title}</h3>
              <p className="text-gray-600">{t.home.whyChoose.facility.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.home.whyChoose.personalized.title}</h3>
              <p className="text-gray-600">{t.home.whyChoose.personalized.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="font-bold text-lg mb-2">{t.home.whyChoose.scheduling.title}</h3>
              <p className="text-gray-600">{t.home.whyChoose.scheduling.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t.home.cta.title}
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            {t.home.cta.subtitle}
          </p>
          <Link href="/appointments" className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
            {t.home.cta.button}
          </Link>
        </div>
      </section>
    </>
  );
}