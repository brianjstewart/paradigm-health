import { useState, useRef } from 'react';
import { practice } from '../../data/navigation';
import { diagnosticServices } from '../../data/diagnostics';

export default function AlaCarteBookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    assessment: '',
    message: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState({ name: '', email: '', phone: '', assessment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const confirmationRef = useRef(null);
  const formRef = useRef(null);

  const validate = (name, value) => {
    switch (name) {
      case 'name': return value.trim() ? '' : 'Full name is required.';
      case 'email':
        if (!value.trim()) return 'Email address is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
        return '';
      case 'phone': return value.trim() ? '' : 'Phone number is required.';
      case 'assessment': return value ? '' : 'Please select an assessment.';
      default: return '';
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name in errors) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      name: validate('name', formData.name),
      email: validate('email', formData.email),
      phone: validate('phone', formData.phone),
      assessment: validate('assessment', formData.assessment),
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
          path: `A La Carte: ${formData.assessment}`,
          message: formData.message,
          website: formData.website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Send failed');

      setIsSubmitting(false);
      if (formRef.current) {
        formRef.current.style.transition = 'opacity 300ms ease';
        formRef.current.style.opacity = '0';
      }
      setTimeout(() => {
        setIsSuccess(true);
        setTimeout(() => confirmationRef.current?.focus(), 50);
      }, 300);
    } catch {
      setIsSubmitting(false);
      setSubmitError(`Something went wrong. Please call us at ${practice.phone} to book directly.`);
    }
  };

  const inputClass = (hasError) =>
    `w-full h-12 px-4 font-body text-body text-[16px] bg-white border rounded-sm transition-colors duration-150 focus:outline-none focus:border-blue hover:border-steel ${
      hasError ? 'border-error' : 'border-border-medium'
    }`;

  if (isSuccess) {
    return (
      <div ref={confirmationRef} tabIndex={-1} className="bg-white border border-border-light rounded-sm p-10 focus:outline-none">
        <p className="font-heading text-navy text-h3 mb-4">Booking request received.</p>
        <p className="font-body text-body text-body leading-[1.65]">
          Our care coordinator will contact you within one business day to confirm your appointment.
          Questions? Call{' '}
          <a href={practice.phoneTel} className="text-blue hover:underline">{practice.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="A la carte booking form">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />

      {submitError && (
        <div role="alert" className="mb-6 p-4 border border-error rounded-sm font-body text-error text-[14px]">
          {submitError}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {[
          { id: 'name', label: 'Full Name', type: 'text', required: true, autoComplete: 'name' },
          { id: 'email', label: 'Email Address', type: 'email', required: true, autoComplete: 'email' },
          { id: 'phone', label: 'Phone Number', type: 'tel', required: true, autoComplete: 'tel' },
        ].map(({ id, label, type, required, autoComplete }) => (
          <div key={id} className="flex flex-col gap-1.5">
            <label htmlFor={id} className="font-body font-medium text-label text-navy">
              {label}{required && <span className="text-error ml-1" aria-label="required">*</span>}
            </label>
            <input
              id={id} name={id} type={type} required={required} aria-required={required}
              aria-describedby={`${id}-error`} aria-invalid={!!errors[id]}
              value={formData[id]} onChange={handleChange} onBlur={handleBlur}
              className={inputClass(!!errors[id])} autoComplete={autoComplete}
            />
            <div id={`${id}-error`} role="alert" aria-live="polite" className="font-body text-error text-[13px] min-h-[18px]">
              {errors[id] || ''}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="assessment" className="font-body font-medium text-label text-navy">
            Which assessment?<span className="text-error ml-1" aria-label="required">*</span>
          </label>
          <div className="relative">
            <select
              id="assessment" name="assessment" required aria-required="true"
              aria-describedby="assessment-error" aria-invalid={!!errors.assessment}
              value={formData.assessment} onChange={handleChange} onBlur={handleBlur}
              className={`${inputClass(!!errors.assessment)} appearance-none pr-10`}
            >
              <option value="">Select an assessment</option>
              {diagnosticServices.map((s) => (
                <option key={s.id} value={s.name}>{s.name} — {s.price}</option>
              ))}
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="#6B7A90" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div id="assessment-error" role="alert" aria-live="polite" className="font-body text-error text-[13px] min-h-[18px]">
            {errors.assessment || ''}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="booking-message" className="font-body font-medium text-label text-navy">
            Anything you'd like us to know? (optional)
          </label>
          <textarea
            id="booking-message" name="message" rows={3}
            value={formData.message} onChange={handleChange}
            className="w-full px-4 py-3 font-body text-body text-[16px] bg-white border border-border-medium rounded-sm focus:outline-none focus:border-blue hover:border-steel transition-colors duration-150 resize-y"
          />
        </div>

        <button
          type="submit" disabled={isSubmitting}
          className="flex items-center justify-center gap-2 w-full h-12 bg-blue hover:bg-blue-hover active:bg-blue-active disabled:bg-blue-disabled text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
        >
          {isSubmitting ? 'Sending...' : 'Request This Assessment'}
        </button>
      </div>
    </form>
  );
}
