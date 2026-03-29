'use client';

import React, { useState } from 'react';
import wixClient from '@/lib/wix-client/wix-client';

interface FeedbackFormData {
  name: string;
  email: string;
  feedback: string;
}

async function submitData(formData: FeedbackFormData) {
  try {
    const result = await wixClient.items.insert('feedback', {
      name: formData.name,
      email: formData.email,
      feedback: formData.feedback,
      date: new Date().toISOString(),
    });
    console.log('Success!', result);
  } catch (error) {
    console.error('Submission failed:', error);
  }
}

export default function FeedbackForm() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error'>(
    'success'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (honeypot) {
      return;
    }

    // Validate required fields
    if (!name || !email || !feedback) {
      setMessageType('error');
      setMessage('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      await submitData({ name, email, feedback });
      setMessageType('success');
      setMessage('Thank you for your feedback!');
      setName('');
      setEmail('');
      setFeedback('');
      setHoneypot('');
    } catch (err) {
      setMessageType('error');
      setMessage(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl rounded-lg bg-white px-6 py-12 text-black shadow-lg md:px-12">
      <h3 className="mb-8 text-5xl font-bold text-black">
        You can email the Hub at:
      </h3>
      <p className="mb-4 text-lg text-gray-700">
        <a
          href="mailto:Hub@EasternFrontTheatre.com"
          className="text-blue-600 hover:underline"
        >
          Hub@EasternFrontTheatre.com
        </a>
      </p>
      <p className="mb-4 text-lg text-gray-700">
        Please let us know if you have any questions, concerns or suggestions.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-black"
          >
            Name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 text-black"
            type="text"
            name="name"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-black"
          >
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 text-black"
            type="email"
            name="email"
            required
          />
        </div>

        <div>
          <label
            htmlFor="feedback"
            className="block text-sm font-medium text-black"
          >
            Feedback
          </label>
          <textarea
            id="feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="mt-1 block w-full rounded border px-3 py-2 text-black"
            name="feedback"
            rows={5}
            required
          />
        </div>

        {/* Honeypot field - hidden from real users, catches bots */}
        <div style={{ display: 'none' }}>
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="rounded bg-[#70cbf2] px-4 py-2 disabled:opacity-60"
          >
            {submitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </div>

        {message && (
          <p
            className={`mt-2 text-lg ${
              messageType === 'success'
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
