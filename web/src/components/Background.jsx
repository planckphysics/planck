export default function Background() {
  return (
    <svg
      className="bg-art"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="9">
        {/* Átomo */}
        <g transform="translate(90 120)">
          <ellipse rx="460" ry="160" />
          <ellipse rx="460" ry="160" transform="rotate(60)" />
          <ellipse rx="460" ry="160" transform="rotate(120)" />
          <circle r="46" fill="currentColor" stroke="none" />
        </g>

        {/* Niveles de energía */}
        <g transform="translate(1520 830)">
          <circle r="150" />
          <circle r="290" />
          <circle r="430" />
          <circle r="570" />
        </g>

        {/* Onda */}
        <path
          strokeWidth="12"
          d="M -100 760 q 100 -150 200 0 t 200 0 t 200 0 t 200 0 t 200 0 t 200 0"
        />
      </g>

      {/* Constante de Planck reducida */}
      <text
        x="1330"
        y="400"
        fontSize="560"
        fontStyle="italic"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="currentColor"
      >
        ħ
      </text>
    </svg>
  );
}