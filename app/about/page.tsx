'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.about.hero.title}</h1>
            <p className="text-xl text-primary-100">
              {t.about.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-6xl text-white">👩‍⚕️</span>
                  </div>
                  <p className="text-gray-600 font-medium">Dr Khelifi Najoua Hammami</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">{t.about.partner.title}</h2>
              <p className="text-gray-600 mb-4">{t.about.partner.p1}</p>
              <p className="text-gray-600 mb-4">{t.about.partner.p2}</p>
              <p className="text-gray-600">{t.about.partner.p3}</p>
            </div>
          </div>

          {/* Specializations */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">{t.about.specializations.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">👶</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.obstetrics.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.obstetrics.desc}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🤰</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.fertility.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.fertility.desc}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🎗️</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.breast.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.breast.desc}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🔬</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.laparoscopy.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.laparoscopy.desc}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">📡</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.ultrasound.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.ultrasound.desc}</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">💊</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">{t.about.specializations.gynecology.title}</h3>
                <p className="text-gray-600 text-sm">{t.about.specializations.gynecology.desc}</p>
              </div>
            </div>
          </div>

          {/* Credentials */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">{t.about.credentials.title}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">{t.about.credentials.education}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.md.title}</p>
                      <p className="text-gray-600">{t.about.credentials.md.org}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.specialization.title}</p>
                      <p className="text-gray-600">{t.about.credentials.specialization.org}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.laparoscopy.title}</p>
                      <p className="text-gray-600">{t.about.credentials.laparoscopy.org}</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">{t.about.credentials.memberships}</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.boardCertified.title}</p>
                      <p className="text-gray-600">{t.about.credentials.boardCertified.org}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.member.title}</p>
                      <p className="text-gray-600">{t.about.credentials.member.org}</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">{t.about.credentials.ultrasound.title}</p>
                      <p className="text-gray-600">{t.about.credentials.ultrasound.org}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">{t.about.philosophy.title}</h2>
            <div className="bg-primary-50 border-l-4 border-primary-600 p-6 rounded-lg">
              <p className="text-gray-700 text-lg mb-4 italic">{t.about.philosophy.quote}</p>
              <p className="text-gray-600">{t.about.philosophy.commitment}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}