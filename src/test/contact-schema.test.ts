import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';

describe('Contact submission validation', () => {
  const valid = { name: 'Recruiter test', email: 'review@example.com', message: 'Portfolio inquiry' };
  it('accepts a complete message', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it('rejects an invalid email', () => {
    expect(contactSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false);
  });
  it('rejects blank messages', () => {
    expect(contactSchema.safeParse({ ...valid, message: '  ' }).success).toBe(false);
  });
  it('rejects a populated spam trap', () => {
    expect(contactSchema.safeParse({ ...valid, website: 'spam' }).success).toBe(false);
  });
});