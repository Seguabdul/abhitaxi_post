// Original cartoon scenes for the reel (SVG, viewBox 0 0 1080 360, ground line y=250).
// Shown 2.6s–7.7s. The taxi is drawn by reel.html (parked at x 330–740, drives off right at 5.4s).
// Timing: character enters 3.0–5.0s, gets into taxi at 5.0s, arrival moment 6.7s.
// Add a new key per theme (elderly, airport, ...) in the same flat style. Original characters only.
window.SCENES = {
student: `
 <!-- hostel -->
 <g>
  <rect x="30" y="40" width="230" height="210" rx="6" fill="#f3e3c3"/>
  <rect x="20" y="28" width="250" height="20" rx="4" fill="#8a3b2b"/>
  <rect x="70" y="8" width="150" height="34" rx="6" fill="#1d1d1f"/>
  <text x="145" y="32" font-family="DejaVu Sans" font-weight="bold" font-size="20" fill="#ffd34d" text-anchor="middle">HOSTEL</text>
  <g fill="#7fb2e0">
   <rect x="50" y="70" width="40" height="34" rx="4"/><rect x="125" y="70" width="40" height="34" rx="4"/><rect x="200" y="70" width="40" height="34" rx="4"/>
   <rect x="50" y="125" width="40" height="34" rx="4"/><rect x="200" y="125" width="40" height="34" rx="4"/>
  </g>
  <rect x="120" y="170" width="50" height="80" rx="4" fill="#6b3a1e"/>
  <circle cx="160" cy="212" r="4" fill="#ffd34d"/>
 </g>
 <!-- home -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#8a3b2b"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <text x="935" y="125" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- student walking to taxi -->
 <g class="walk"><g transform="translate(145,250)"><g class="fadeboy">
  <g class="legA"><rect x="-10" y="-42" width="10" height="42" rx="4" fill="#1d1d1f"/></g>
  <g class="legB"><rect x="2" y="-42" width="10" height="42" rx="4" fill="#2b2b33"/></g>
  <rect x="-20" y="-88" width="40" height="50" rx="12" fill="#2a6fdb"/>
  <rect x="-38" y="-86" width="22" height="40" rx="8" fill="#ffd34d"/>
  <path d="M-16 -84 Q-6 -70 -16 -52" stroke="#b8860b" stroke-width="4" fill="none"/>
  <g class="arm"><rect x="10" y="-82" width="9" height="36" rx="4" fill="#a0673d"/></g>
  <circle cx="2" cy="-106" r="18" fill="#a0673d"/>
  <path d="M-16 -110 Q-14 -128 4 -126 Q20 -124 20 -110 Q10 -118 -16 -110 Z" fill="#1d1d1f"/>
  <circle cx="10" cy="-106" r="2.5" fill="#1d1d1f"/>
  <path d="M6 -97 Q11 -94 15 -98" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
 </g></g></g>
 <!-- arrives home, waving -->
 <g class="home"><g transform="translate(985,250)">
  <rect x="-10" y="-42" width="10" height="42" rx="4" fill="#1d1d1f"/><rect x="2" y="-42" width="10" height="42" rx="4" fill="#2b2b33"/>
  <rect x="-20" y="-88" width="40" height="50" rx="12" fill="#2a6fdb"/>
  <g class="wave"><rect x="14" y="-120" width="9" height="38" rx="4" fill="#a0673d"/></g>
  <circle cx="0" cy="-106" r="18" fill="#a0673d"/>
  <path d="M-18 -110 Q-16 -128 0 -126 Q18 -124 18 -110 Q4 -118 -18 -110 Z" fill="#1d1d1f"/>
  <circle cx="-6" cy="-106" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-106" r="2.5" fill="#1d1d1f"/>
  <path d="M-6 -97 Q0 -92 6 -97" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  <g transform="translate(-250,-205)">
   <rect x="0" y="0" width="240" height="56" rx="28" fill="#fff"/>
   <path d="M200 50 L235 80 L170 54 Z" fill="#fff"/>
   <text x="120" y="36" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">வீடு வந்தாச்சு!</text>
  </g>
 </g></g>
`
};
