import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';

export default function AppLogo(props) {
  return (
    <SvgIcon
      {...props}
      viewBox="0 0 540 70" // Wider viewBox to fit all text
      sx={{ width: 280, height: 60, ...props.sx }} // Increased display width
    >
      <defs>
        {/* Definition for the gradient */}
        <linearGradient id="smartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "#3B82F6", stopOpacity: 1 }} /> {/* Blue */}
          <stop offset="50%" style={{ stopColor: "#A855F7", stopOpacity: 1 }} /> {/* Purple */}
          <stop offset="100%" style={{ stopColor: "#EC4899", stopOpacity: 1 }} /> {/* Pink */}
        </linearGradient>
      </defs>

      {/* Fork Icon instead of Duck */}
      <g transform="translate(10, 10) scale(1.5)">
        <path
          d="M17 2H19V11H17V2M11 2H13V11H11V2M5 2H7V11H5V2M3 11V15C3 17.21 4.79 19 7 19V22H9V19H11V22H13V19H15C17.21 19 19 17.21 19 15V11H3Z"
          fill="#e78310" // Matches original logo color
        />
      </g>

      {/* Brand text */}
      <text
        x="65" // Positioned after the fork icon
        y="45"
        fontFamily="Poppins, sans-serif"
        fontSize="32"
        fontWeight="600"
        fill="url(#smartGradient)" // Applied the gradient
      >
        Smart
      </text>
      <text
        x="168" // Calculated x-position to follow "Smart"
        y="45"
        fontFamily="Poppins, sans-serif"
        fontSize="32"
        fontWeight="600"
        fill="black"
      >
        Recipe Assistant
      </text>
    </SvgIcon>
  );
}