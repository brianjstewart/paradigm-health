import { useState, useRef } from 'react';
import { practice } from '../../data/navigation';

const pathOptions = [
  'Life Plan ($5,500 one-time)',
  'Life Coach ($8,250/year)',
  'Life Team ($11,000/year)',
  'Life Navigator ($25,000/year)',
  'A La Carte Diagnostic ($150 per assessment)',
  'Not sure yet — I\'d like guidance',
];

const sourceOptions = [
  'Referral from a patient',
  'Google search',
  'Google review',
  'Social media',
  'Press or article',
  'Other',
];

const initialErrors = {
  name: '',
  email: '',
  phone: '',
  city: '',
  path: '',
};

function FormField({ id, label, required, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-body font-medium text-label text-navy"
      >
        {label}
        {required && <span className="text-error ml-1" aria-label="required">*</span>}
      </label>
      {children}
      <div
        id={`${id}-error`}
        role="alert"
        aria-live="polite"
        className="font-body text-error text-[13px] min-h-[18px]"
      >
        {error || ''}
      </div>
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full h-12 px-4 font-body text-body text-[16px] bg-white border rounded-sm transition-colors duration-150 focus:outline-none focus:ring-0 focus:border-blue focus:shadow-focus ${
    hasError ? 'border-error' : 'border-border-medium hover:border-steel'
  }`;

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    path: '',
    source: '',
    message: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState(initialErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const confirmationRef = useRef(null);
  const formRef = useRef(null);

  const validate = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim() ? '' : 'Full name is required.';
      case 'email':
        if (!value.trim()) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
        return '';
      case 'phone':
        return value.trim() ? '' : 'Phone number is required.';
      case 'city':
        return value.trim() ? '' : 'City or zip code is required.';
      case 'path':
        return value ? '' : 'Please select an option.';
      default:
        return '';
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name in initialErrors) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change if field was already errored
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors = {
      name: validate('name', formData.name),
      email: validate('email', formData.email),
      phone: validate('phone', formData.phone),
      city: validate('city', formData.city),
      path: validate('path', formData.path),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          path: formData.path,
          source: formData.source,
          message: formData.message,
          website: formData.website, // honeypot
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Send failed');
      }

      // Success
      setIsSubmitting(false);
      // Fade out form, fade in confirmation
      if (formRef.current) {
        formRef.current.style.transition = 'opacity 300ms ease';
        formRef.current.style.opacity = '0';
      }
      setTimeout(() => {
        setIsSuccess(true);
        setTimeout(() => {
          confirmationRef.current?.focus();
        }, 50);
      }, 300);
    } catch (err) {
      setIsSubmitting(false);
      setSubmitError(
        `Something went wrong on our end. Please try again, or call us at ${practice.phone} to schedule directly.`
      );
    }
  };

  if (isSuccess) {
    return (
      <div
        ref={confirmationRef}
        tabIndex={-1}
        className="bg-white border border-border-light rounded-sm p-10 focus:outline-none"
        style={{ animation: 'fadeIn 300ms ease 100ms both' }}
      >
        <p className="font-heading text-navy text-h3 mb-4">Your request has been received.</p>
        <p className="font-body text-body text-body leading-[1.65]">
          Our care coordinator will contact you at the email and phone number you provided within
          one business day. If you have a specific question before we call, you&rsquo;re welcome to reach
          us at{' '}
          <a href={`mailto:${practice.email}`} className="text-blue hover:underline">
            {practice.email}
          </a>{' '}
          or{' '}
          <a href={practice.phoneTel} className="text-blue hover:underline">
            {practice.phone}
          </a>
          . We look forward to the conversation.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Consultation request form"
    >
      {/* Honeypot — hidden off-screen */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={formData.website}
        onChange={handleChange}
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      {/* Submission-level error */}
      {submitError && (
        <div
          role="alert"
          className="mb-6 p-4 bg-white border border-error rounded-sm font-body text-error text-[14px] leading-relaxed"
        >
          {submitError}
        </div>
      )}

      <div className="flex flex-col gap-6">
        <FormField id="name" label="Full Name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            required
            aria-required="true"
            aria-describedby="name-error"
            aria-invalid={!!errors.name}
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass(!!errors.name)}
            autoComplete="name"
          />
        </FormField>

        <FormField id="email" label="Email Address" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            aria-required="true"
            aria-describedby="email-error"
            aria-invalid={!!errors.email}
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass(!!errors.email)}
            autoComplete="email"
          />
        </FormField>

        <FormField id="phone" label="Phone Number" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            aria-required="true"
            aria-describedby="phone-error"
            aria-invalid={!!errors.phone}
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass(!!errors.phone)}
            autoComplete="tel"
          />
        </FormField>

        <FormField id="city" label="City or Zip Code" required error={errors.city}>
          <input
            id="city"
            name="city"
            type="text"
            required
            aria-required="true"
            aria-describedby="city-error"
            aria-invalid={!!errors.city}
            value={formData.city}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass(!!errors.city)}
            autoComplete="postal-code"
          />
        </FormField>

        <FormField id="path" label="Which path interests you most?" required error={errors.path}>
          <div className="relative">
            <select
              id="path"
              name="path"
              required
              aria-required="true"
              aria-describedby="path-error"
              aria-invalid={!!errors.path}
              value={formData.path}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`${inputClass(!!errors.path)} appearance-none pr-10`}
            >
              <option value="">Select an option</option>
              {pathOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 6l4 4 4-4" stroke="#6B7A90" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </FormField>

        <FormField id="source" label="How did you hear about Paradigm Health? (optional)" error="">
          <div className="relative">
            <select
              id="source"
              name="source"
              value={formData.source}
              onChange={handleChange}
              className={`${inputClass(false)} appearance-none pr-10`}
            >
              <option value="">Select an option (optional)</option>
              {sourceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 6l4 4 4-4" stroke="#6B7A90" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </FormField>

        <FormField id="message" label="Anything you'd like us to know? (optional)" error="">
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-3 font-body text-body text-[16px] bg-white border border-border-medium rounded-sm transition-colors duration-150 focus:outline-none focus:border-blue focus:shadow-focus hover:border-steel resize-y"
          />
        </FormField>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 w-full h-12 bg-blue hover:bg-blue-hover active:bg-blue-active disabled:bg-blue-disabled text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <path d="M8 2a6 6 0 016 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Sending...
            </>
          ) : (
            'Submit Your Consultation Request'
          )}
        </button>

        {/* HIPAA notice */}
        <p className="font-body text-steel text-[13px] leading-relaxed">
          Your information is not stored in any database or shared with third parties. This form
          sends directly to our care coordinator. Paradigm Health is a HIPAA-compliant practice.
        </p>
      </div>
    </form>
  );
}
