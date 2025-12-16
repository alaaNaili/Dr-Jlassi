'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Appointments() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    appointmentDate: '',
    appointmentTime: '',
    reason: '',
    isNewPatient: 'yes',
    insuranceProvider: '',
    additionalNotes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitMessage(t.appointments.form.successMessage);
    setIsSubmitting(false);
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      isNewPatient: 'yes',
      insuranceProvider: '',
      additionalNotes: ''
    });
    
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.appointments.hero.title}</h1>
            <p className="text-xl text-primary-100">
              {t.appointments.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitMessage && (
            <div className="mb-8 p-6 bg-accent-50 border-2 border-accent-200 text-accent-800 rounded-lg">
              <h3 className="font-bold text-lg mb-2">{t.appointments.form.successTitle}</h3>
              <p>{submitMessage}</p>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-2">{t.appointments.form.title}</h2>
            <p className="text-gray-600 mb-8">{t.appointments.form.subtitle}</p>

            <form onSubmit={handleSubmit}>
              {/* Personal Information */}
              <div className="mb-8">
                <h3 className="text-lg font-bold mb-4 text-primary-600">{t.appointments.form.personalDetails}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.firstName} *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.lastName} *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.email} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.phone} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.dateOfBirth} *
                    </label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="isNewPatient" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.newPatient} *
                    </label>
                    <select
                      id="isNewPatient"
                      name="isNewPatient"
                      required
                      value={formData.isNewPatient}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="yes">{t.appointments.form.yesNew}</option>
                      <option value="no">{t.appointments.form.noExisting}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="mb-8">
                <h3 className="text-lg font-bold mb-4 text-primary-600">{t.appointments.form.appointmentDetails}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="appointmentDate" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.preferredDate} *
                    </label>
                    <input
                      type="date"
                      id="appointmentDate"
                      name="appointmentDate"
                      required
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="appointmentTime" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.preferredTime} *
                    </label>
                    <select
                      id="appointmentTime"
                      name="appointmentTime"
                      required
                      value={formData.appointmentTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">{t.appointments.form.selectTime}</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.reasonForVisit} *
                    </label>
                    <select
                      id="reason"
                      name="reason"
                      required
                      value={formData.reason}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">{t.appointments.form.selectReason}</option>
                      <option value="prenatal">{t.appointments.form.prenatal}</option>
                      <option value="gynecology">{t.appointments.form.gynecology}</option>
                      <option value="fertility">{t.appointments.form.fertility}</option>
                      <option value="breast">{t.appointments.form.breast}</option>
                      <option value="ultrasound">{t.appointments.form.ultrasound}</option>
                      <option value="surgery">{t.appointments.form.surgery}</option>
                      <option value="followup">{t.appointments.form.followup}</option>
                      <option value="other">{t.appointments.form.other}</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="insuranceProvider" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.insuranceProvider}
                    </label>
                    <input
                      type="text"
                      id="insuranceProvider"
                      name="insuranceProvider"
                      value={formData.insuranceProvider}
                      onChange={handleChange}
                      placeholder={t.appointments.form.insurancePlaceholder}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.appointments.form.additionalNotes}
                    </label>
                    <textarea
                      id="additionalNotes"
                      name="additionalNotes"
                      rows={4}
                      value={formData.additionalNotes}
                      onChange={handleChange}
                      placeholder={t.appointments.form.notesPlaceholder}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 text-white px-6 py-4 rounded-lg font-medium text-lg hover:bg-primary-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t.appointments.form.submitting : t.appointments.form.requestButton}
              </button>

              <p className="text-sm text-gray-500 mt-4 text-center">
                {t.appointments.form.requiredNote}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}