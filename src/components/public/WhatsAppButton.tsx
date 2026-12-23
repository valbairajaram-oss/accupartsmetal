'use client';

import React from 'react';

interface WhatsAppButtonProps {
  whatsappNumber?: string;
  productName?: string;
  productSlug?: string;
  className?: string;
  compact?: boolean;
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2.016 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.766-.891.969-1.203.203-.313.406-.25.688-.156.281.094 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export default function WhatsAppButton({
  whatsappNumber = '919725470062',
  productName,
  productSlug,
  className = '',
  compact = false,
}: WhatsAppButtonProps) {
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://accupartsmetal.com';

  const productLink = productSlug ? `${siteUrl}/specification/${productSlug}` : siteUrl;
  const text = productName
    ? `Hello Accuparts Metal Industries, I am interested in *${productName}* (${productLink}). Please share price & details.`
    : `Hello Accuparts Metal Industries, I would like to inquire about your precision brass components.`;

  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`WhatsApp Inquiry${productName ? ` for ${productName}` : ''}`}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-semibold transition-all shadow-sm hover:shadow ${
        compact ? 'px-3 py-2 text-xs' : 'px-4 py-2.5 text-sm'
      } ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>WhatsApp</span>
    </a>
  );
}
