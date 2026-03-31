'use client';

export default function BaroqueCorner({ position = 'top-left' }: { position?: string }) {
  const positionClasses: Record<string, string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 scale-x-[-1]',
    'bottom-left': 'bottom-0 left-0 scale-y-[-1]',
    'bottom-right': 'bottom-0 right-0 scale-x-[-1] scale-y-[-1]',
  };

  return (
    <svg
      className={`absolute ${positionClasses[position]} w-24 h-24 opacity-30 pointer-events-none`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ornamental corner */}
      <path
        d="M 10 10 Q 20 5 30 10 Q 35 15 30 20 Q 20 25 10 20 Z"
        stroke="#d4af37"
        strokeWidth="1"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M 5 5 L 35 5 M 5 5 L 5 35"
        stroke="#d4af37"
        strokeWidth="1.5"
        opacity="0.4"
      />
      {/* Decorative flourishes */}
      <circle cx="15" cy="15" r="2" fill="#d4af37" opacity="0.5" />
      <circle cx="25" cy="10" r="1.5" fill="#d4af37" opacity="0.6" />
      <circle cx="10" cy="25" r="1.5" fill="#d4af37" opacity="0.6" />
    </svg>
  );
}
