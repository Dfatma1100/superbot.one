const LangIcon = () => {
  return (
   <svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Gradient for background -->
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a3e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f0f2e;stop-opacity:1" />
    </linearGradient>
    
    <!-- Glow filters -->
    <filter id="glow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <filter id="strongGlow">
      <feGaussianBlur stdDeviation="15" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    
    <!-- Glass effect gradient -->
    <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4591ce;stop-opacity:0.9" />
      <stop offset="50%" style="stop-color:#87ceeb;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4591ce;stop-opacity:0.8" />
    </linearGradient>
    
    <radialGradient id="glowCircle1">
      <stop offset="0%" style="stop-color:#4591ce;stop-opacity:0.6" />
      <stop offset="70%" style="stop-color:#4591ce;stop-opacity:0.2" />
      <stop offset="100%" style="stop-color:#4591ce;stop-opacity:0" />
    </radialGradient>
    
    <radialGradient id="glowCircle2">
      <stop offset="0%" style="stop-color:#4591ce;stop-opacity:0.5" />
      <stop offset="70%" style="stop-color:#4591ce;stop-opacity:0.15" />
      <stop offset="100%" style="stop-color:#4591ce;stop-opacity:0" />
    </radialGradient>
  </defs>
  
  <!-- Deep indigo background -->
  <rect width="1200" height="800" fill="url(#bgGradient)"/>
  
  <!-- Connection lines -->
  <line x1="200" y1="150" x2="350" y2="250" stroke="#4591ce" stroke-width="1" opacity="0.2"/>
  <line x1="350" y1="250" x2="550" y2="200" stroke="#4591ce" stroke-width="1" opacity="0.15"/>
  <line x1="550" y1="200" x2="750" y2="300" stroke="#4591ce" stroke-width="1" opacity="0.2"/>
  <line x1="750" y1="300" x2="900" y2="180" stroke="#4591ce" stroke-width="1" opacity="0.15"/>
  <line x1="300" y1="500" x2="500" y2="450" stroke="#4591ce" stroke-width="1" opacity="0.2"/>
  <line x1="500" y1="450" x2="700" y2="550" stroke="#4591ce" stroke-width="1" opacity="0.15"/>
  <line x1="700" y1="550" x2="950" y2="500" stroke="#4591ce" stroke-width="1" opacity="0.2"/>
  <line x1="200" y1="150" x2="300" y2="500" stroke="#4591ce" stroke-width="1" opacity="0.1"/>
  <line x1="900" y1="180" x2="950" y2="500" stroke="#4591ce" stroke-width="1" opacity="0.1"/>
  
  <!-- Glowing auras -->
  <circle cx="200" cy="150" r="80" fill="url(#glowCircle1)" opacity="0.6"/>
  <circle cx="550" cy="200" r="100" fill="url(#glowCircle2)" opacity="0.5"/>
  <circle cx="750" cy="300" r="90" fill="url(#glowCircle1)" opacity="0.6"/>
  <circle cx="300" cy="500" r="85" fill="url(#glowCircle2)" opacity="0.5"/>
  <circle cx="700" cy="550" r="95" fill="url(#glowCircle1)" opacity="0.6"/>
  <circle cx="950" cy="500" r="80" fill="url(#glowCircle2)" opacity="0.5"/>
  
  <!-- Devanagari Characters (glass effect with glow) -->
  <g filter="url(#strongGlow)">
    <text x="200" y="150" font-size="60" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.85" transform="rotate(-15 200 150)">अ</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="350" y="250" font-size="50" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.75" transform="rotate(20 350 250)">क</text>
  </g>
  
  <g filter="url(#strongGlow)">
    <text x="750" y="300" font-size="65" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.9" transform="rotate(-25 750 300)">ग</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="300" y="500" font-size="55" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.8" transform="rotate(10 300 500)">म</text>
  </g>
  
  <g filter="url(#strongGlow)">
    <text x="700" y="550" font-size="58" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.85" transform="rotate(-18 700 550)">य</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="150" y="400" font-size="48" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.7" transform="rotate(35 150 400)">न</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="450" y="380" font-size="52" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.75" transform="rotate(-30 450 380)">श</text>
  </g>
  
  <!-- English Latin Characters (glass effect with glow) -->
  <g filter="url(#strongGlow)">
    <text x="550" y="200" font-size="68" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.9" transform="rotate(12 550 200)">A</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="900" y="180" font-size="54" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.8" transform="rotate(-22 900 180)">B</text>
  </g>
  
  <g filter="url(#strongGlow)">
    <text x="500" y="450" font-size="62" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.85" transform="rotate(18 500 450)">L</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="950" y="500" font-size="56" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.8" transform="rotate(-12 950 500)">T</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="1050" y="350" font-size="50" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.75" transform="rotate(25 1050 350)">E</text>
  </g>
  
  <g filter="url(#strongGlow)">
    <text x="600" y="600" font-size="60" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.85" transform="rotate(-20 600 600)">C</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="850" y="650" font-size="53" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.78" transform="rotate(15 850 650)">H</text>
  </g>
  
  <g filter="url(#glow)">
    <text x="400" y="680" font-size="49" fill="url(#glassGradient)" text-anchor="middle" font-family="Arial" opacity="0.73" transform="rotate(-28 400 680)">R</text>
  </g>
  
  <!-- Additional small floating characters for depth -->
  <g filter="url(#glow)" opacity="0.5">
    <text x="100" y="600" font-size="38" fill="#4591ce" text-anchor="middle" font-family="Arial" transform="rotate(40 100 600)">द</text>
  </g>
  
  <g filter="url(#glow)" opacity="0.5">
    <text x="1100" y="200" font-size="40" fill="#4591ce" text-anchor="middle" font-family="Arial" transform="rotate(-35 1100 200)">S</text>
  </g>
  
  <g filter="url(#glow)" opacity="0.45">
    <text x="250" y="700" font-size="36" fill="#4591ce" text-anchor="middle" font-family="Arial" transform="rotate(20 250 700)">P</text>
  </g>
  
  <g filter="url(#glow)" opacity="0.5">
    <text x="800" y="100" font-size="42" fill="#4591ce" text-anchor="middle" font-family="Arial" transform="rotate(-15 800 100)">व</text>
  </g>
</svg>
  );
};

export default LangIcon;
