import type { ContactFormData, ContactValidationErrors } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(data: ContactFormData): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (data.phone.trim()) {
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  if (!data.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share a brief overview of your project (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Builds the JSON payload sent to the existing Google Apps Script webhook.
 * Preserves all original keys (name, email, phone, type, message) so the existing
 * Google Sheet columns continue working seamlessly, while also attaching structured
 * company, service, and budget fields.
 */
export function buildContactPayload(data: ContactFormData) {
  const contextParts: string[] = [];
  if (data.company.trim()) {
    contextParts.push(`Organization: ${data.company.trim()}`);
  }
  if (data.service.trim()) {
    contextParts.push(`Service: ${data.service.trim()}`);
  }
  if (data.budget.trim()) {
    contextParts.push(`Budget: ${data.budget.trim()}`);
  }

  const formattedMessage =
    contextParts.length > 0
      ? `[${contextParts.join(' | ')}]\n\n${data.message.trim()}`
      : data.message.trim();

  return {
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    type: data.service.trim() || data.type || 'General Inquiry',
    company: data.company.trim(),
    service: data.service.trim(),
    budget: data.budget.trim(),
    message: formattedMessage,
  };
}
