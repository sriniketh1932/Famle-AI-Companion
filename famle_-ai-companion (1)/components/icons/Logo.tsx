
import React from 'react';

export const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="4"
  >
    <path
      d="M50 10 C 25 10, 10 30, 10 50 C 10 75, 25 90, 50 90"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M50 10 C 75 10, 90 30, 90 50 C 90 75, 75 90, 50 90"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform="rotate(180 50 50)"
    />
    <circle cx="50" cy="50" r="10" fill="currentColor" stroke="none" />
  </svg>
);
