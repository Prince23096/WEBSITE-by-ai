import React from 'react';

const WandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 4V2" />
    <path d="M15 22V20" />
    <path d="M12.24 6.5l1.26-1.26" />
    <path d="M10.49 19.75l1.26-1.26" />
    <path d="M4 15H2" />
    <path d="M22 15H20" />
    <path d="M6.5 12.24l-1.26 1.26" />
    <path d="M19.75 10.49l-1.26 1.26" />
    <path d="m15 15-3 3-3-3-3-3 3-3 3 3 3 3z" />
  </svg>
);

export default WandIcon;
