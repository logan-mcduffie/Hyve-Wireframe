interface HexagonLogoProps {
  size?: number;
  color?: string;
}

export function HexagonLogo({ size = 24, color = '#F7A800' }: HexagonLogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main hexagon cluster - 3 hexagons forming a small honeycomb */}
      <path
        d="M12 2L17.196 5.5V12.5L12 16L6.804 12.5V5.5L12 2Z"
        fill={color}
        opacity="0.9"
      />
      <path
        d="M6 9L11.196 12.5V19.5L6 23L0.804 19.5V12.5L6 9Z"
        fill={color}
        opacity="0.6"
      />
      <path
        d="M18 9L23.196 12.5V19.5L18 23L12.804 19.5V12.5L18 9Z"
        fill={color}
        opacity="0.75"
      />
    </svg>
  );
}

export function HexagonIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L21 7.5V16.5L12 22L3 16.5V7.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
