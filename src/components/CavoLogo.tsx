interface CavoLogoProps {
  variant?: "dark" | "light" | "navy";
  className?: string;
  height?: number | string;
}

export function CavoLogo({ variant = "dark", className = "", height = 18 }: CavoLogoProps) {
  const textColor = variant === "light" ? "#ffffff" : variant === "navy" ? "#1f3864" : "#09090b";
  const ringOpacity = variant === "light" ? "0.6" : variant === "navy" ? "0.25" : "0.15";
  const ringStroke = textColor;

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 282.91 92.03" 
      height={height} 
      className={className}
    >
      <text 
        fill={textColor} 
        fontFamily="Geist, sans-serif" 
        fontSize="81.34" 
        fontWeight="700" 
        transform="translate(104.14 68.69)"
      >
        <tspan letterSpacing="0" x="0" y="0">c</tspan>
        <tspan x="42.21" y="0">a</tspan>
        <tspan letterSpacing="0" x="91.99" y="0">v</tspan>
        <tspan x="133.47" y="0">o</tspan>
      </text>
      {/* ring */}
      <circle 
        cx="41.69" 
        cy="42.58" 
        r="34.19" 
        fill="none" 
        stroke={ringStroke} 
        strokeOpacity={ringOpacity} 
        strokeWidth="15" 
        strokeMiterlimit="10"
      />
      {/* coral arc */}
      <path 
        d="M66.82,19.42c-6.25-6.77-15.2-11.02-25.14-11.02-8.02,0-15.4,2.76-21.23,7.39" 
        fill="none" 
        stroke="#e7513a" 
        strokeWidth="15" 
        strokeLinecap="round" 
        strokeMiterlimit="10"
      />
      {/* dots */}
      <circle cx="13.77" cy="22.86" r="7.5" fill="#e7513a"/>
      <circle cx="8.49"  cy="35.08" r="7.5" fill="#e7513a"/>
      <circle cx="10.24" cy="55.82" r="7.5" fill="#e7513a" opacity=".75"/>
      <circle cx="28.77" cy="73.99" r="7.5" fill="#e7513a" opacity=".5"/>
      <circle cx="59.32" cy="71.78" r="7.5" fill="#e7513a" opacity=".25"/>
    </svg>
  );
}
