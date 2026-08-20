import React from 'react';

export function TurkishLira({ className = "h-5 w-5" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Curved vertical stem resembling the official Lira hook */}
      <path d="M12 3v14c0 1.66-1.5 3-3.5 3S5 18.66 5 17" />
      {/* Two sloped parallel crossbars crossing the stem */}
      <path d="M6 10.5l8-3" />
      <path d="M6 6.5l8-3" />
    </svg>
  );
}

export default TurkishLira;
