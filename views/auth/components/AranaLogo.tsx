import Box from '@mui/material/Box';

interface AranaLogoProps {
  width?: number | string;
  height?: number | string;
}

export default function AranaLogo({ width = 160, height = 46 }: AranaLogoProps) {
  return (
    <Box
      component="svg"
      viewBox="0 0 200 55"
      sx={{
        width,
        height,
        display: 'block',
      }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aranaBlade1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3E64" />
          <stop offset="100%" stopColor="#0B1A2E" />
        </linearGradient>
        <linearGradient id="aranaBlade2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2E658E" />
          <stop offset="100%" stopColor="#163456" />
        </linearGradient>
        <linearGradient id="aranaBlade3" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5393B8" />
          <stop offset="100%" stopColor="#1B426B" />
        </linearGradient>
        <linearGradient id="aranaBlade4" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#7EBFDD" />
          <stop offset="100%" stopColor="#2A5C87" />
        </linearGradient>
      </defs>

      {/* Circular Swirl Emblem */}
      <g transform="translate(4, 3.5)">
        {/* Outer circular shadow ring */}
        <circle cx="24" cy="24" r="23.5" stroke="#E2E8F0" strokeWidth="1" fill="#F8FAFC" />
        
        {/* 4 Turbine Swirl Blades */}
        <path
          d="M24 6 C24 6, 38 7, 41 21 C36 17, 30 18, 24 24 C24 16, 23 10, 24 6 Z"
          fill="url(#aranaBlade1)"
        />
        <path
          d="M42 24 C42 24, 41 38, 27 41 C31 36, 30 30, 24 24 C32 24, 38 23, 42 24 Z"
          fill="url(#aranaBlade2)"
        />
        <path
          d="M24 42 C24 42, 10 41, 7 27 C12 31, 18 30, 24 24 C24 32, 25 38, 24 42 Z"
          fill="url(#aranaBlade3)"
        />
        <path
          d="M6 24 C6 24, 7 10, 21 7 C17 12, 18 18, 24 24 C16 24, 10 25, 6 24 Z"
          fill="url(#aranaBlade4)"
        />

        {/* Center circular hub */}
        <circle cx="24" cy="24" r="4.5" fill="#FFFFFF" />
      </g>

      {/* Typography: "ARANA" & "SECURITY" */}
      <text
        x="60"
        y="25"
        fontFamily="'Roboto', 'Inter', -apple-system, sans-serif"
        fontSize="17.5"
        fontWeight="800"
        letterSpacing="4.5"
        fill="#1C3352"
      >
        ARANA
      </text>
      <text
        x="60.5"
        y="42"
        fontFamily="'Roboto', 'Inter', -apple-system, sans-serif"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="3.5"
        fill="#4A5568"
      >
        SECURITY
      </text>
    </Box>
  );
}
