'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(e.target);

    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
        consent: formData.get('consent'),
      }),
    });

    setLoading(false);

    if (res.ok) {
      setStatus('success');
      e.target.reset();
    } else {
      setStatus('error');
    }
  }

  return (
    <main className='mx-auto max-w-6xl px-6 py-20'>
      {/* Header */}
      <section className='mb-12 text-center'>
        <h1 className='text-4xl font-bold mb-4'>Get in Touch</h1>
        <p className='text-muted-foreground'>
          Telephone: <strong>+1 224 806 4572</strong>
          <br />
          Email:{' '}
          <a
            href='mailto:centerupt@gmail.com'
            className='underline hover:text-foreground'
          >
            centerupt@gmail.com
          </a>
        </p>
      </section>

      <div className='grid gap-12 md:grid-cols-2'>
        {/* Contact Form */}
        <Card className='p-8'>
          <form onSubmit={handleSubmit} className='space-y-6'>
            <div>
              <Label htmlFor='name' className='block mb-2'>
                Name *
              </Label>
              <Input id='name' name='name' required />
            </div>

            <div>
              <Label htmlFor='email' className='block mb-2'>
                E-mail *
              </Label>
              <Input id='email' name='email' type='email' required />
            </div>

            <div>
              <Label htmlFor='message' className='block mb-2'>
                Message *
              </Label>
              <Textarea id='message' name='message' rows={5} required />
            </div>

            <div className='flex items-start gap-3'>
              <Checkbox id='consent' name='consent' required />
              <Label
                htmlFor='consent'
                className='text-sm text-muted-foreground leading-snug'
              >
                I hereby agree that this data will be stored and processed for
                the purpose of establishing contact. I am aware that I can
                revoke my consent at any time.*
              </Label>
            </div>

            <Button type='submit' size='lg' disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </Button>

            {status === 'success' && (
              <p className='text-green-600 text-sm'>
                Message sent successfully.
              </p>
            )}
            {status === 'error' && (
              <p className='text-red-600 text-sm'>
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </Card>

        {/* Map */}
        <Card className='overflow-hidden'>
          <iframe
            title='Map'
            src='https://www.google.com/maps?q=10860%20Cambria%20Ct%20Huntley%20IL%2060142&output=embed'
            className='h-full w-full border-0'
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        </Card>
      </div>
    </main>
  );
}
