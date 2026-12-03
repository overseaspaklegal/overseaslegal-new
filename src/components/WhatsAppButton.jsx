

const phone = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

const message = encodeURIComponent(
  'Hello Overseas Legal, I would like to enquire about legal assistance.'
);

export default function WhatsAppButton() {
  const href = phone
    ? `https://wa.me/${phone}?text=${message}`
    : `https://wa.me/?text=${message}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Overseas Legal on WhatsApp"
    >
      <span className="wa-icon">◉</span>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
