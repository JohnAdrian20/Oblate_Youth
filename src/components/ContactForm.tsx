import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Globe, CheckCircle2, AlertCircle, Sparkles, Heart, Info } from 'lucide-react';
import { Language, ContactSubmission } from '../types';
import { translations } from '../data/translations';
import { buildMailtoFallbackUrl, CONTACT_RECIPIENT_EMAIL, submitContactApplication } from '../config/contact';

interface ContactFormProps {
  currentLang: Language;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  age?: string;
  parish?: string;
  interest?: string;
  message?: string;
}

export const ContactForm: React.FC<ContactFormProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const [formData, setFormData] = useState<ContactSubmission>({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    parish: '',
    interest: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t.contact.validationErrors.fullName;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.validationErrors.email;
    }

    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, '').length < 9) {
      newErrors.phone = t.contact.validationErrors.phone;
    }

    const ageNum = parseInt(formData.age, 10);
    if (!formData.age.trim() || isNaN(ageNum) || ageNum < 14 || ageNum > 36) {
      newErrors.age = t.contact.validationErrors.age;
    }

    if (!formData.parish.trim()) {
      newErrors.parish = t.contact.validationErrors.parish;
    }

    if (!formData.interest.trim()) {
      newErrors.interest = t.contact.validationErrors.interest;
    }

    if (!formData.message.trim() || formData.message.trim().length < 15) {
      newErrors.message = t.contact.validationErrors.message;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactApplication(formData);
      if (res.ok) {
        setNeedsActivation(Boolean(res.needsActivation));
        setSubmitted(true);
      } else {
        setSubmitError(res.errorMessage || t.contact.errorTitle);
      }
    } catch {
      setSubmitError(t.contact.errorTitle);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      age: '',
      parish: '',
      interest: '',
      message: '',
    });
    setErrors({});
    setSubmitError(null);
    setNeedsActivation(false);
    setSubmitted(false);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 lg:py-24 bg-[#f8fdfe] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-omiteal-50 border border-omiteal-200 text-omiteal-700 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-omiteal-600" aria-hidden="true" />
            <span>{t.contact.tag}</span>
          </div>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-extrabold text-ominavy-900 tracking-tight">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ominavy-600 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Content Layout: Form & Province Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Form or Success Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-ominavy-100 shadow-xl">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-10 px-4 text-center flex flex-col items-center animate-in fade-in zoom-in-95 duration-200"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-ominavy-900 mb-2">
                  {t.contact.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-ominavy-700 max-w-md leading-relaxed mb-4">
                  {t.contact.successDesc}
                </p>
                <p className="text-xs text-ominavy-500 mb-5">
                  Recipient inbox (temporary): <span className="font-semibold text-omiteal-700">{CONTACT_RECIPIENT_EMAIL}</span>
                </p>
                {needsActivation && (
                  <div className="mb-6 max-w-md rounded-2xl bg-amber-50 border border-amber-200 p-4 text-left text-xs text-amber-900 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.contact.activationNote}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-omiteal-500 hover:bg-omiteal-600 text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  {t.contact.resetBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                    {t.contact.fullName} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder={t.contact.fullNamePlaceholder}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                      errors.fullName ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                      {t.contact.email} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      placeholder={t.contact.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                        errors.email ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                      {t.contact.phone} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      placeholder={t.contact.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                        errors.phone ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Age & Parish Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Age */}
                  <div>
                    <label htmlFor="age" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                      {t.contact.age} (15–35) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="age"
                      type="number"
                      min="14"
                      max="36"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.age}
                      aria-describedby={errors.age ? "age-error" : undefined}
                      placeholder={t.contact.agePlaceholder}
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                        errors.age ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                      }`}
                    />
                    {errors.age && (
                      <p id="age-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.age}</span>
                      </p>
                    )}
                  </div>

                  {/* Parish */}
                  <div>
                    <label htmlFor="parish" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                      {t.contact.parish} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="parish"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.parish}
                      aria-describedby={errors.parish ? "parish-error" : undefined}
                      placeholder={t.contact.parishPlaceholder}
                      value={formData.parish}
                      onChange={(e) => setFormData({ ...formData, parish: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                        errors.parish ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                      }`}
                    />
                    {errors.parish && (
                      <p id="parish-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.parish}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Area of Interest */}
                <div>
                  <label htmlFor="interest" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                    {t.contact.interest} <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="interest"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.interest}
                    aria-describedby={errors.interest ? "interest-error" : undefined}
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                      errors.interest ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                    }`}
                  >
                    <option value="">{t.contact.interestOptions.select}</option>
                    <option value="joyfulGivers">{t.contact.interestOptions.joyfulGivers}</option>
                    <option value="leadership">{t.contact.interestOptions.leadership}</option>
                    <option value="prayer">{t.contact.interestOptions.prayer}</option>
                    <option value="media">{t.contact.interestOptions.media}</option>
                    <option value="choir">{t.contact.interestOptions.choir}</option>
                    <option value="counseling">{t.contact.interestOptions.counseling}</option>
                  </select>
                  {errors.interest && (
                    <p id="interest-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.interest}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs sm:text-sm font-semibold text-ominavy-800 mb-1">
                    {t.contact.message} <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    placeholder={t.contact.messagePlaceholder}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-ominavy-900 transition-colors focus:outline-none focus:ring-2 focus:ring-omiteal-500 ${
                      errors.message ? 'border-rose-400 bg-rose-50/20' : 'border-ominavy-200 hover:border-ominavy-300'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs sm:text-sm text-rose-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-rose-900">{t.contact.errorTitle}</p>
                        <p className="text-xs text-rose-700 mt-0.5">{submitError}</p>
                      </div>
                    </div>
                    <a
                      href={buildMailtoFallbackUrl(formData)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-rose-300 text-rose-800 font-semibold text-xs hover:bg-rose-100 transition-colors shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.contact.errorFallbackBtn}</span>
                    </a>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-omiteal-500 hover:bg-omiteal-600 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-omi transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-omiteal-500 focus:ring-offset-2 disabled:opacity-70 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                </button>

              </form>
            )}
          </div>

          {/* Right Column: Province Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Provincial Headquarters Card */}
            <div className="bg-gradient-to-br from-ominavy-900 via-ominavy-800 to-ominavy-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-ominavy-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-omiteal-500/20 text-omiteal-300 text-xs font-semibold mb-4 border border-omiteal-500/30">
                <MapPin className="w-3.5 h-3.5" />
                <span>Provincial Administration</span>
              </div>
              
              <h3 className="text-xl font-bold mb-4">
                {t.contact.contactInfoHeading}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-omiteal-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Thodarpaham Provincial House:</strong>
                    {t.contact.officeAddress}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-omigold-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Youth Animation Centre:</strong>
                    {t.contact.centreAddress}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-omiteal-400 shrink-0" />
                  <div>
                    <strong className="text-white block">Phone:</strong>
                    {t.contact.phoneText}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-omiteal-400 shrink-0" />
                  <div>
                    <strong className="text-white block">Email:</strong>
                    {t.contact.emailText}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-omigold-400 shrink-0" />
                  <div>
                    <strong className="text-white block">Province Portal:</strong>
                    <a
                      href="https://omijaffna.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-omiteal-300 hover:text-white underline underline-offset-2 transition-colors"
                    >
                      omijaffna.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Link */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/60">Located in Jaffna, Sri Lanka</span>
                <a
                  href="https://maps.google.com/?q=657/1+Hospital+Road,+Jaffna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                >
                  Open in Maps
                </a>
              </div>
            </div>

            {/* Joyful Givers Fellowship Note Card */}
            <div className="bg-omigold-50/80 p-6 rounded-3xl border border-omigold-200 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-omigold-500 text-ominavy-950 shrink-0">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div className="text-xs sm:text-sm text-ominavy-800 leading-relaxed">
                <strong className="block text-ominavy-950 font-bold mb-1">
                  Youth Accompaniment & Care
                </strong>
                Are you feeling anxious, burdened, or seeking personal counseling? All conversations with our Oblate animators and spiritual counselors are strictly confidential and free of judgment.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
