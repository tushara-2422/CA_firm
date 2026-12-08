import { services } from '@/data/services';

export const serviceOptions = [...services.map((service) => service.title), 'Other enquiry'];

export const limits = { fullName: 100, email: 160, phone: 20, company: 120, message: 3000 };

/** Shared by the form (instant feedback) and the API route (authoritative check). */
export function validateEnquiry(input = {}) {
  const read = (key) => (typeof input[key] === 'string' ? input[key].trim() : '');
  const values = {
    fullName: read('fullName'),
    email: read('email'),
    phone: read('phone'),
    company: read('company'),
    service: read('service'),
    message: read('message'),
  };
  const errors = {};

  if (values.fullName.length < 2) errors.fullName = 'Enter your full name.';
  if (!values.email) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = 'Enter an email address in the form name@company.com.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone) errors.phone = 'Enter your phone number.';
  else if (!/^\+?[\d\s().-]+$/.test(values.phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.';
  }

  if (!serviceOptions.includes(values.service)) errors.service = 'Select the service you need.';
  if (values.message.length < 20) errors.message = 'Describe your requirement in at least 20 characters.';

  for (const [key, max] of Object.entries(limits)) {
    if (values[key].length > max) errors[key] = `Keep this within ${max} characters.`;
  }

  return { values, errors, isValid: Object.keys(errors).length === 0 };
}
