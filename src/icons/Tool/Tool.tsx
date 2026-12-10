interface ToolProps {
  width?: number;
  height?: number;
}

// Собственная SVG-иконка фрезы (лабораторные работы №5 и №8).
// Размер задаётся свойствами, поэтому используется и в заголовке карточки, и в примере.
export default function Tool({ width = 321, height = 321 }: ToolProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="42" y="2" width="16" height="30" fill="#9e9e9e" />
      <rect x="30" y="32" width="40" height="10" fill="#607d8b" />
      <path d="M30 42 L70 42 L62 96 L38 96 Z" fill="#455a64" />
      <path
        d="M32 46 L36 90 M44 46 L46 92 M56 46 L54 92 M68 46 L64 90"
        stroke="#90a4ae"
        strokeWidth="2"
      />
    </svg>
  );
}
