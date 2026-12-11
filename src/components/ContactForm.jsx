import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2 } from 'lucide-react';
import { submitLead } from '../lib/submitLead';
import { services } from '../data/services';
import { SITE } from '../data/site';

const budgets = ['Under $500', '$500 – $1,000', '$1,000 – $5,000', '$5,000 – $10,000', '$10,000+'];

const emptyForm = { name: '', email: '', mobile: '', service: '', budget: '', message: '' };

const inputClass =
  'block w-full rounded-[4px] border border-line bg-white px-3 py-2.5 text-[15px] leading-5 text-ink placeholder:text-muted transition-colors duration-150 hover:border-ink/40 focus:border-ink focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-brand-700/30 user-invalid:border-accent-700';

const Field = ({ id, label, required, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-[14px] leading-5 font-medium">
      {label} {required && <span className="text-accent-700" aria-hidden="true">*</span>}
    </label>
    {children}
  </div>
);

const ContactForm = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead(formData, `New Lead from RanCoTech Website — ${formData.service}`);
      setSubmittedEmail(formData.email);
      setStatus('success');
      setFormData(emptyForm);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-start bg-white p-8 lg:p-12" role="status">
        <CheckCircle2 size={40} strokeWidth={1.4} className="text-brand-700" aria-hidden="true" />
        <h2 className="t-h2 mt-8">Thanks — we’ve got your message</h2>
        <p className="t-body text-dim mt-4 max-w-md">
          We’ll reply to <strong className="text-ink">{submittedEmail || 'your email'}</strong>, during business hours (Monday to Saturday, IST).
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="pill pill-solid mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 lg:p-12"
    >
      <h2 className="t-h3">Tell us about your project</h2>
      <p className="t-small text-dim mt-3">Fields marked <span className="text-accent-700">*</span> are required.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" className={inputClass} value={formData.name} onChange={handleChange} required />
        </Field>
        <Field id="email" label="Email" required>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" className={inputClass} value={formData.email} onChange={handleChange} required />
        </Field>
        <Field id="mobile" label="Phone / WhatsApp" required>
          <input id="mobile" name="mobile" type="tel" autoComplete="tel" placeholder="+1 234 567 8900" className={inputClass} value={formData.mobile} onChange={handleChange} required />
        </Field>
        <Field id="service" label="Service needed" required>
          <select id="service" name="service" className={inputClass} value={formData.service} onChange={handleChange} required>
            <option value="">Select a service</option>
            {services.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
            <option value="Other">Other / not sure</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="budget" label="Estimated budget">
            <select id="budget" name="budget" className={inputClass} value={formData.budget} onChange={handleChange}>
              <option value="">Select a budget range</option>
              {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Project details">
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Your goals, key features, timeline, examples you like…"
              className={`${inputClass} resize-y`}
              value={formData.message}
              onChange={handleChange}
            />
          </Field>
        </div>
      </div>

      {status === 'error' && (
        <p className="t-body mt-6 border-l-2 border-accent-700 bg-accent-50 px-4 py-3 text-accent-700" role="alert">
          Something went wrong sending your message. Please email us at{' '}
          <a href={`mailto:${SITE.email}`} className="font-semibold underline">{SITE.email}</a> or WhatsApp {SITE.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="pill pill-solid mt-8 disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending…' : <>Send my request <Send size={16} aria-hidden="true" /></>}
      </button>
      <p className="t-small text-dim mt-4">
        By submitting, you agree to our{' '}
        <Link to="/privacy-policy" className="underline hover:text-brand-700">privacy policy</Link>. We never sell your data.
      </p>
    </form>
  );
};

export default ContactForm;
