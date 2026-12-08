'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import FormField from './FormField';
import { getService } from '@/data/services';
import { limits, serviceOptions, validateEnquiry } from '@/lib/validation';
import styles from './ContactForm.module.css';

const emptyValues = { fullName: '', email: '', phone: '', company: '', service: '', message: '' };

export default function ContactForm() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [ready, setReady] = useState(false);
  const formRef = useRef(null);
  const startedAt = useRef(0);
  const sending = status.type === 'sending';

  useEffect(() => {
    startedAt.current = Date.now();
    setReady(true);
    // A service page can pre-select its service: /?service=taxation#contact
    const slug = new URLSearchParams(window.location.search).get('service');
    const service = slug && getService(slug);
    if (service) setValues((current) => ({ ...current, service: service.title }));
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const onBlur = (event) => {
    const { name, value } = event.target;
    if (!value) return; // do not flag fields the visitor has only tabbed through
    const result = validateEnquiry({ ...values, [name]: value });
    setErrors((current) => ({ ...current, [name]: result.errors[name] }));
  };

  const focusFirstError = (found) => {
    const first = Object.keys(emptyValues).find((key) => found[key]);
    if (first) formRef.current?.elements.namedItem(first)?.focus();
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    const result = validateEnquiry(values);
    setErrors(result.errors);
    if (!result.isValid) {
      setStatus({ type: 'error', message: 'Your enquiry has not been sent. Check the highlighted fields.' });
      focusFirstError(result.errors);
      return;
    }

    setStatus({ type: 'sending', message: '' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...result.values,
          website: event.target.elements.namedItem('website').value,
          elapsedMs: Date.now() - startedAt.current,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
          focusFirstError(data.errors);
        }
        setStatus({ type: 'error', message: data.message || 'Your message was not sent. Please try again.' });
        return;
      }
      setValues(emptyValues);
      startedAt.current = Date.now();
      setStatus({ type: 'success', message: data.message });
    } catch {
      setStatus({
        type: 'error',
        message: 'Your message was not sent. Check your internet connection and try again.',
      });
    }
  };

  const field = (id) => ({
    id,
    value: values[id],
    error: errors[id],
    maxLength: limits[id],
    onChange,
    onBlur,
  });

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} method="post" noValidate>
      <h3 className={styles.title}>Send an enquiry</h3>
      <p className={styles.legend}>Fields marked * are required.</p>

      <div className={styles.grid}>
        <FormField {...field('fullName')} label="Full Name" required autoComplete="name" />
        <FormField {...field('email')} label="Business Email" required type="email" autoComplete="email" />
        <FormField {...field('phone')} label="Phone Number" required type="tel" autoComplete="tel" />
        <FormField {...field('company')} label="Company Name" autoComplete="organization" />
        <FormField
          id="service"
          label="Service Required"
          required
          wide
          as="select"
          value={values.service}
          error={errors.service}
          onChange={onChange}
        >
          <option value="">Select a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </FormField>
        <FormField {...field('message')} label="Message" required wide as="textarea" rows={5} />
      </div>

      {/* Honeypot: hidden from people, tempting to automated form fillers */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.consent}>
        We use these details to respond to your enquiry, as described in our{' '}
        <Link href="/privacy-policy">Privacy Policy</Link>. Please do not include passwords or identity numbers.
      </p>

      <Button type="submit" variant="navy" className={styles.submit} disabled={!ready || sending}>
        {sending && <LoaderCircle size={18} className={styles.spinner} aria-hidden="true" />}
        {sending ? 'Sending…' : 'Submit Enquiry'}
      </Button>
      <noscript>
        <p className={styles.consent}>This form needs JavaScript. Please contact us by phone or email.</p>
      </noscript>

      <div role="status" aria-live="polite">
        {(status.type === 'success' || status.type === 'error') && (
          <p className={`${styles.status} ${styles[status.type]}`}>
            {status.type === 'success' ? (
              <CircleCheck size={20} aria-hidden="true" />
            ) : (
              <CircleAlert size={20} aria-hidden="true" />
            )}
            <span>{status.message}</span>
          </p>
        )}
      </div>
    </form>
  );
}
