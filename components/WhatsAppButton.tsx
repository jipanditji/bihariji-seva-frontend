const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '911234567890';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Namaste, I have a question about booking a seva.')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-tulsi shadow-lg transition hover:brightness-110"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-sandal" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.4 4 15c0 2.3.7 4.5 1.9 6.4L4 29l7.8-1.9C13.6 28 14.8 28 16 28c6.6 0 12-5.4 12-12S22.6 3 16 3zm6.9 17c-.3.9-1.7 1.7-2.6 1.9-.7.1-1.6.2-4.6-1-3.9-1.6-6.4-5.5-6.6-5.7-.2-.3-1.6-2.1-1.6-4s1-2.8 1.4-3.2c.4-.4.9-.5 1.2-.5h.9c.3 0 .6 0 .9.7.3.8 1.1 2.7 1.2 2.9.1.2.2.5 0 .7-.5.9-1 .9-.5 1.6 1.9 2.7 3.5 3.5 4.4 4 .3.2.5.1.7-.1.3-.3.9-1 .9-1s.4.2.7.4c.8.4 1.6.9 2 1.1.2.1.4.2.3.6-.1.4-.5.9-.5.9z" />
      </svg>
    </a>
  );
}
