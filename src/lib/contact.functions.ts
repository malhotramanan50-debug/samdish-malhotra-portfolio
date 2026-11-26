import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';

export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    // Public write-only contact action: no caller can read submissions or choose a table.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { error } = await supabaseAdmin.from('contact_submissions').insert({
      name: data.name, email: data.email, message: data.message,
    });
    if (error) throw new Error('Your message could not be saved. Please try again.');
    return { saved: true };
  });