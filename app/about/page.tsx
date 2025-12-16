import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - Specialist in Gynecology & Obstetrics',
  description: 'Expert in women\'s health, obstetrics, fertility treatment, breast diseases, and laparoscopic surgery.',
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Our Practice</h1>
            <p className="text-xl text-primary-100">
              Dedicated to providing expert care in women's health for over 15 years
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
                  <p className="text-gray-600 font-medium">Gynecology & Obstetrics Specialist</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Your Women's Health Partner</h2>
              <p className="text-gray-600 mb-4">
                As a board-certified specialist in Gynecology and Obstetrics, I am committed to 
                providing comprehensive, compassionate care for women at every stage of life. 
                With over 15 years of experience, I have dedicated my career to helping women 
                achieve optimal health and well-being.
              </p>
              <p className="text-gray-600 mb-4">
                My practice focuses on creating a comfortable, supportive environment where women 
                feel heard and respected. I believe in partnering with my patients to develop 
                personalized treatment plans that address their unique needs and concerns.
              </p>
              <p className="text-gray-600">
                Whether you're planning a pregnancy, managing a gynecological condition, or seeking 
                preventive care, I am here to guide you with expertise, empathy, and the latest 
                medical advances.
              </p>
            </div>
          </div>

          {/* Specializations */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Areas of Specialization</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">👶</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Obstetrics</h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive prenatal care, pregnancy monitoring, and delivery services to ensure 
                  the health of both mother and baby.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🤰</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Fertility & Sterility</h3>
                <p className="text-gray-600 text-sm">
                  Expert evaluation and treatment for couples experiencing fertility challenges, 
                  with personalized treatment plans.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🎗️</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Breast Diseases</h3>
                <p className="text-gray-600 text-sm">
                  Comprehensive breast health services including screening, diagnosis, and treatment 
                  of various breast conditions.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">🔬</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Laparoscopic Surgery</h3>
                <p className="text-gray-600 text-sm">
                  Minimally invasive surgical techniques for faster recovery, less pain, and minimal 
                  scarring.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">📡</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Ultrasound Imaging</h3>
                <p className="text-gray-600 text-sm">
                  Advanced ultrasound technology including 2D, 3D, and 4D imaging for accurate 
                  diagnosis and pregnancy monitoring.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-4xl mb-3">💊</div>
                <h3 className="text-xl font-bold mb-2 text-primary-600">Gynecology</h3>
                <p className="text-gray-600 text-sm">
                  Complete gynecological care including routine exams, disease prevention, and 
                  treatment of various conditions.
                </p>
              </div>
            </div>
          </div>

          {/* Credentials */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Education & Credentials</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">Medical Education</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Medical Degree (MD)</p>
                      <p className="text-gray-600">Faculty of Medicine, University</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Specialization in Gynecology & Obstetrics</p>
                      <p className="text-gray-600">Residency Program, Teaching Hospital</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Advanced Training in Laparoscopic Surgery</p>
                      <p className="text-gray-600">International Certification</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">Professional Memberships</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Board Certified in Obstetrics & Gynecology</p>
                      <p className="text-gray-600">National Board Certification</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Member, Society of Gynecology & Obstetrics</p>
                      <p className="text-gray-600">Active Professional Member</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Certified Ultrasound Specialist</p>
                      <p className="text-gray-600">Advanced Imaging Certification</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <div className="bg-primary-50 border-l-4 border-primary-600 p-6 rounded-lg">
              <p className="text-gray-700 text-lg mb-4 italic">
                "Every woman deserves compassionate, personalized care delivered with respect and understanding. 
                My goal is to empower women with knowledge about their health and provide the highest quality 
                medical care in a comfortable, supportive environment."
              </p>
              <p className="text-gray-600">
                I am committed to staying at the forefront of medical advances while never losing sight 
                of the human side of medicine. Your health, comfort, and well-being are my top priorities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}