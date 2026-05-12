export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFormData, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeInput(value: string) {
  return value.replace(/[<>]/g, '').trim();
}

export function sanitizeContactForm(data: ContactFormData): ContactFormData {
  return {
    name: sanitizeInput(data.name),
    email: sanitizeInput(data.email),
    subject: sanitizeInput(data.subject),
    message: sanitizeInput(data.message)
  };
}

export function validateContactForm(data: ContactFormData) {
  const sanitized = sanitizeContactForm(data);
  const errors: ContactErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Enter your name.';
  }

  if (!emailPattern.test(sanitized.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (sanitized.subject.length < 4) {
    errors.subject = 'Use a clear subject.';
  }

  if (sanitized.message.length < 20) {
    errors.message = 'Write at least 20 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: sanitized
  };
}
