import { BUSINESS_CONFIG } from '../data/zentrixaData';

export function WhatsAppFloatButton() {
  const quickMessage = `Hello ${BUSINESS_CONFIG.brandName} Hyderabad, I would like to inquire about plumbing or thermal leak detection service.`;
  const href = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(quickMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zentrixa on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-[0_10px_28px_-6px_rgba(21,128,61,0.55)] border border-white/15 transition-all duration-150 active:scale-[0.98]"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.95L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.34 11.92-11.92a11.84 11.84 0 0 0-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
