import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Dr. Jlassi - Expert Medical Care',
  description: 'Learn about Dr. Jlassi\'s experience, qualifications, and commitment to providing quality healthcare.',
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Dr. Jlassi</h1>
            <p className="text-xl text-primary-100">
              Dedicated to providing compassionate, expert medical care for over 15 years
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
                  <p className="text-gray-600 font-medium">Dr. Jlassi</p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Meet Your Doctor</h2>
              <p className="text-gray-600 mb-4">
                Dr. Jlassi Najoua is a board-certified physician with over 25 years of experience in 
                family medicine. With a passion for preventive care and patient education, 
                Dr. Jlassi believes in treating the whole person, not just symptoms.
              </p>
              <p className="text-gray-600 mb-4">
                After completing medical school at a prestigious institution, Dr. Jlassi pursued 
                specialized training in internal medicine and has since dedicated their career 
                to providing personalized, evidence-based care to patients of all ages.
              </p>
              <p className="text-gray-600">
                Known for a warm, approachable demeanor and excellent listening skills, 
                Dr. Jlassi takes the time to understand each patient&apos;s unique health concerns 
                and goals, working collaboratively to develop effective treatment plans.
              </p>
            </div>
          </div>

          {/* Credentials */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Education & Credentials</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">Education</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Doctor of Medicine (MD)</p>
                      <p className="text-gray-600">University Medical School, 2008</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Residency in Internal Medicine</p>
                      <p className="text-gray-600">City Hospital, 2008-2011</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Bachelor of Science</p>
                      <p className="text-gray-600">State University, 2004</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4 text-primary-600">Certifications</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Board Certified - Internal Medicine</p>
                      <p className="text-gray-600">American Board of Internal Medicine</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Licensed Physician</p>
                      <p className="text-gray-600">State Medical Board</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent-500 mr-2">✓</span>
                    <div>
                      <p className="font-semibold">Advanced Cardiac Life Support</p>
                      <p className="text-gray-600">American Heart Association</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-gray-600 text-lg mb-4">
              I believe that the best healthcare is built on trust, communication, and partnership 
              between doctor and patient. My goal is to empower you with the knowledge and support 
              you need to make informed decisions about your health.
            </p>
            <p className="text-gray-500 italic">- Dr. Jlassi</p>
          </div>
        </div>
      </section>
    </>
  );
}