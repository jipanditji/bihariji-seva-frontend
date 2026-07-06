'use client';

import { useState } from 'react';

export default function ContactBlock() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to your enquiry endpoint or a WhatsApp deep link before go-live.
    setSubmitted(true);
  }

  return (
    <section className="bg-peacock px-6 py-16 sm:px-10 lg:px-16" id="contact">
      <div className="mx-auto max-w-lg">
        <h2 className="font-display text-3xl font-semibold text-sandal sm:text-4xl">Have a question?</h2>
        <p className="mt-2 text-sandal/75">
          Write to us and we&apos;ll reply within a day, or reach us directly on WhatsApp.
        </p>

        {submitted ? (
          <p className="mt-8 rounded-xl bg-sandal/10 p-4 text-sandal">
            Thank you — your message has reached us. We&apos;ll be in touch shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <input
              required
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-sandal/20 bg-sandal/5 px-4 py-3 text-sandal placeholder:text-sandal/50 focus:border-gold focus:outline-none"
            />
            <input
              required
              type="tel"
              placeholder="Mobile number"
              className="w-full rounded-lg border border-sandal/20 bg-sandal/5 px-4 py-3 text-sandal placeholder:text-sandal/50 focus:border-gold focus:outline-none"
            />
            <textarea
              required
              placeholder="Your question"
              rows={3}
              className="w-full rounded-lg border border-sandal/20 bg-sandal/5 px-4 py-3 text-sandal placeholder:text-sandal/50 focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-gold px-7 py-3 font-semibold text-peacock transition hover:brightness-110"
            >
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
