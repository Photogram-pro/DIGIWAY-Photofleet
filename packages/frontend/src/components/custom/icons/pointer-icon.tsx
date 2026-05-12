interface PointerIconProps {
  fillHexCode: string;
}

export function PointerIcon({ fillHexCode }: PointerIconProps) {
  return (
    <svg
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32" // Increase viewBox for padding
      width="32"
      height="32"
    >
      <g transform="rotate(-45 16 16)">
        <path fill={fillHexCode} d="M16.004,15.957v8.089L24.024,8L8.022,15.957H16.004z" />
      </g>
    </svg>
  );
}
