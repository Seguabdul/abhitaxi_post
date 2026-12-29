// Original cartoon scenes for the reel (SVG, viewBox 0 0 1080 360, ground line y=250).
// Shown 2.6s–7.7s. The taxi is drawn by reel.html (parked at x 330–740, drives off right at 5.4s).
// Timing: character enters 3.0–5.0s, gets into taxi at 5.0s, arrival moment 6.7s.
// Add a new key per theme (elderly, airport, ...) in the same flat style. Original characters only.
window.SCENES = {
group4: `
 <!-- city apartment where friends meet -->
 <g>
  <rect x="30" y="30" width="200" height="220" rx="6" fill="#e9dcc4"/>
  <rect x="20" y="20" width="220" height="16" rx="4" fill="#5a5a66"/>
  <g fill="#7fb2e0">
   <rect x="50" y="55" width="36" height="30" rx="4"/><rect x="112" y="55" width="36" height="30" rx="4"/><rect x="174" y="55" width="36" height="30" rx="4"/>
   <rect x="50" y="105" width="36" height="30" rx="4"/><rect x="112" y="105" width="36" height="30" rx="4"/><rect x="174" y="105" width="36" height="30" rx="4"/>
  </g>
  <rect x="105" y="170" width="50" height="80" rx="4" fill="#6b3a1e"/>
  <path d="M40 160 Q80 175 120 160 Q160 175 220 160" stroke="#ffd34d" stroke-width="3" fill="none"/>
  <g fill="#ff5a5a"><circle cx="60" cy="166" r="4"/><circle cx="100" cy="168" r="4"/><circle cx="160" cy="168" r="4"/><circle cx="200" cy="166" r="4"/></g>
 </g>
 <!-- hill station destination -->
 <g>
  <path d="M770 250 L880 95 L960 190 L1010 120 L1080 210 L1080 250 Z" fill="#2f6b4f"/>
  <path d="M880 95 L860 124 L880 118 L900 126 Z M1010 120 L996 140 L1010 136 L1024 142 Z" fill="#fff"/>
  <g fill="#1f5a3e"><path d="M800 250 L815 200 L830 250 Z"/><path d="M1040 250 L1055 196 L1070 250 Z"/></g>
  <rect x="955" y="40" width="110" height="42" rx="8" fill="#1d1d1f"/>
  <text x="1010" y="70" font-family="T" font-weight="800" font-size="22" fill="#ffd34d" text-anchor="middle">மலை ட்ரிப்</text>
  <path d="M790 60 l4 -10 4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 Z M900 30 l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 Z" fill="#ffd34d"/>
 </g>
 <!-- four friends walking to the taxi -->
 <g class="walk"><g class="fadeboy">
  <g transform="translate(60,250)">
   <g class="legA"><rect x="-9" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/></g><g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/></g>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#2a6fdb"/>
   <g class="arm"><rect x="11" y="-82" width="8" height="34" rx="4" fill="#a0673d"/></g>
   <circle cx="0" cy="-100" r="16" fill="#a0673d"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#1d1d1f"/>
   <circle cx="8" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M4 -92 Q9 -89 13 -93" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(108,250)">
   <g class="legA"><rect x="-9" y="-40" width="9" height="40" rx="4" fill="#3a3a46"/></g><g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#3a3a46"/></g>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#1f8a5b"/><rect x="-34" y="-80" width="18" height="34" rx="6" fill="#ffd34d"/>
   <g class="arm"><rect x="11" y="-82" width="8" height="34" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-100" r="16" fill="#8a5a34"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#2b1a10"/>
   <circle cx="8" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M4 -92 Q9 -89 13 -93" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(156,250)">
   <g class="legA"><rect x="-9" y="-40" width="9" height="40" rx="4" fill="#24303f"/></g><g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#24303f"/></g>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#ffd34d"/>
   <g class="arm"><rect x="11" y="-82" width="8" height="34" rx="4" fill="#b07848"/></g>
   <circle cx="0" cy="-100" r="16" fill="#b07848"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#1d1d1f"/>
   <circle cx="8" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M4 -92 Q9 -89 13 -93" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(204,250)">
   <g class="legA"><rect x="-9" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/></g><g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/></g>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#9b3fc2"/><rect x="-32" y="-60" width="16" height="22" rx="4" fill="#C8102E"/>
   <g class="arm"><rect x="11" y="-82" width="8" height="34" rx="4" fill="#7a4a2a"/></g>
   <circle cx="0" cy="-100" r="16" fill="#7a4a2a"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#2b1a10"/>
   <circle cx="8" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M4 -92 Q9 -89 13 -93" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
 </g></g>
 <!-- friends arrive at the hills, waving -->
 <g class="home">
  <g transform="translate(850,250)">
   <rect x="-9" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#2a6fdb"/>
   <g class="wave"><rect x="11" y="-118" width="8" height="34" rx="4" fill="#a0673d"/></g>
   <circle cx="0" cy="-100" r="16" fill="#a0673d"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#1d1d1f"/>
   <circle cx="-5" cy="-100" r="2.5" fill="#1d1d1f"/><circle cx="5" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M-6 -92 Q0 -87 6 -92" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(908,250)">
   <rect x="-9" y="-40" width="9" height="40" rx="4" fill="#3a3a46"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#3a3a46"/>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#1f8a5b"/>
   <g class="wave"><rect x="11" y="-118" width="8" height="34" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-100" r="16" fill="#8a5a34"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#2b1a10"/>
   <circle cx="-5" cy="-100" r="2.5" fill="#1d1d1f"/><circle cx="5" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M-6 -92 Q0 -87 6 -92" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(966,250)">
   <rect x="-9" y="-40" width="9" height="40" rx="4" fill="#24303f"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#24303f"/>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#ffd34d"/>
   <g class="wave"><rect x="11" y="-118" width="8" height="34" rx="4" fill="#b07848"/></g>
   <circle cx="0" cy="-100" r="16" fill="#b07848"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#1d1d1f"/>
   <circle cx="-5" cy="-100" r="2.5" fill="#1d1d1f"/><circle cx="5" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M-6 -92 Q0 -87 6 -92" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(1024,250)">
   <rect x="-9" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#1d1d1f"/>
   <rect x="-18" y="-84" width="36" height="48" rx="11" fill="#9b3fc2"/>
   <g class="wave"><rect x="11" y="-118" width="8" height="34" rx="4" fill="#7a4a2a"/></g>
   <circle cx="0" cy="-100" r="16" fill="#7a4a2a"/>
   <path d="M-16 -104 Q-14 -121 2 -119 Q17 -118 17 -104 Q8 -112 -16 -104 Z" fill="#2b1a10"/>
   <circle cx="-5" cy="-100" r="2.5" fill="#1d1d1f"/><circle cx="5" cy="-100" r="2.5" fill="#1d1d1f"/><path d="M-6 -92 Q0 -87 6 -92" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(560,30)">
   <rect x="0" y="0" width="270" height="56" rx="28" fill="#fff"/>
   <path d="M230 50 L285 86 L190 54 Z" fill="#fff"/>
   <text x="135" y="37" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">ஜாலி ட்ரிப்!</text>
  </g>
 </g>
`,
village: `
 <!-- empty village bus stop: no bus -->
 <g>
  <rect x="40" y="120" width="12" height="130" fill="#5a5a66"/><rect x="238" y="120" width="12" height="130" fill="#5a5a66"/>
  <path d="M20 122 L270 122 L250 96 L40 96 Z" fill="#2f7d6d"/>
  <rect x="60" y="200" width="170" height="14" rx="4" fill="#8a5a34"/><rect x="70" y="214" width="8" height="36" fill="#6b3a1e"/><rect x="212" y="214" width="8" height="36" fill="#6b3a1e"/>
  <rect x="62" y="20" width="166" height="64" rx="8" fill="#1d1d1f"/>
  <text x="145" y="46" font-family="DejaVu Sans" font-weight="bold" font-size="20" fill="#ffd34d" text-anchor="middle">BUS STOP</text>
  <text x="145" y="74" font-family="T" font-weight="800" font-size="20" fill="#fff" text-anchor="middle">பஸ் இல்லை!</text>
  <rect x="140" y="84" width="10" height="12" fill="#5a5a66"/>
  <circle cx="275" cy="60" r="26" fill="#fff"/><circle cx="275" cy="60" r="21" fill="none" stroke="#1d1d1f" stroke-width="3"/>
  <path d="M275 60 V44 M275 60 L287 66" stroke="#C8102E" stroke-width="4" stroke-linecap="round"/>
 </g>
 <!-- village home with coconut tree -->
 <g>
  <rect x="1046" y="60" width="12" height="190" fill="#6b3a1e"/>
  <path d="M1052 64 q-50 -10 -74 20 M1052 64 q-30 -40 -70 -34 M1052 64 q20 -38 28 -40" stroke="#2f8f4e" stroke-width="14" fill="none" stroke-linecap="round"/>
  <circle cx="1046" cy="74" r="7" fill="#8a5a34"/><circle cx="1058" cy="76" r="7" fill="#8a5a34"/>
  <path d="M790 150 L905 78 L1020 150 Z" fill="#b5651d"/>
  <path d="M790 150 L1020 150" stroke="#7a3e12" stroke-width="6"/>
  <rect x="805" y="150" width="200" height="100" fill="#fff3d6"/>
  <rect x="884" y="178" width="42" height="72" rx="4" fill="#2f7d6d"/>
  <rect x="824" y="172" width="40" height="36" rx="4" fill="#7fb2e0"/><rect x="946" y="172" width="40" height="36" rx="4" fill="#7fb2e0"/>
  <path d="M824 190 H864 M844 172 V208 M946 190 H986 M966 172 V208" stroke="#fff3d6" stroke-width="4"/>
  <path d="M884 178 H926" stroke="#ffd34d" stroke-width="6" stroke-dasharray="6 4"/>
  <text x="905" y="138" font-family="T" font-weight="800" font-size="24" fill="#fff" text-anchor="middle">ஊர்</text>
 </g>
 <!-- man with shoulder bag walking from bus stop to taxi -->
 <g class="walk"><g transform="translate(150,250)"><g class="fadeboy">
  <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#f2f2f2"/></g>
  <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#e2e2e2"/></g>
  <rect x="-20" y="-94" width="40" height="54" rx="12" fill="#e0752d"/>
  <path d="M-14 -92 L18 -52" stroke="#6b3a1e" stroke-width="5"/>
  <rect x="10" y="-60" width="26" height="24" rx="5" fill="#8a5a34"/>
  <g class="arm"><rect x="-22" y="-88" width="9" height="38" rx="4" fill="#9a6238"/></g>
  <circle cx="2" cy="-112" r="18" fill="#9a6238"/>
  <path d="M-16 -116 Q-14 -134 4 -132 Q20 -130 20 -116 Q10 -124 -16 -116 Z" fill="#1d1d1f"/>
  <path d="M4 -100 Q12 -98 18 -101" stroke="#1d1d1f" stroke-width="4" fill="none"/>
  <circle cx="10" cy="-114" r="2.5" fill="#1d1d1f"/>
 </g></g></g>
 <!-- arrival at village home, waving -->
 <g class="home"><g transform="translate(905,250)">
  <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#f2f2f2"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#e2e2e2"/>
  <rect x="-20" y="-94" width="40" height="54" rx="12" fill="#e0752d"/>
  <g class="wave"><rect x="14" y="-128" width="9" height="38" rx="4" fill="#9a6238"/></g>
  <circle cx="0" cy="-112" r="18" fill="#9a6238"/>
  <path d="M-18 -116 Q-16 -134 0 -132 Q18 -130 18 -116 Q4 -124 -18 -116 Z" fill="#1d1d1f"/>
  <circle cx="-6" cy="-112" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-112" r="2.5" fill="#1d1d1f"/>
  <path d="M-6 -102 Q0 -97 6 -102" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  <g transform="translate(-300,-215)">
   <rect x="0" y="0" width="250" height="56" rx="28" fill="#fff"/>
   <path d="M210 50 L250 82 L180 54 Z" fill="#fff"/>
   <text x="125" y="37" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">ஊர் வந்தாச்சு!</text>
  </g>
 </g></g>
`,
hospital: `
 <!-- family's house -->
 <g>
  <rect x="20" y="110" width="230" height="140" rx="4" fill="#f6e7c8"/>
  <path d="M5 116 L135 50 L265 116 Z" fill="#4f7cac"/>
  <path d="M5 116 L265 116" stroke="#2f5680" stroke-width="6"/>
  <rect x="112" y="165" width="46" height="85" rx="4" fill="#6b3a1e"/>
  <rect x="40" y="150" width="44" height="38" rx="4" fill="#7fb2e0"/><rect x="186" y="150" width="44" height="38" rx="4" fill="#7fb2e0"/>
  <path d="M40 169 H84 M62 150 V188 M186 169 H230 M208 150 V188" stroke="#f6e7c8" stroke-width="4"/>
 </g>
 <!-- hospital building (generic, green plus) -->
 <g>
  <rect x="790" y="60" width="280" height="190" rx="6" fill="#f4f7fb"/>
  <rect x="780" y="48" width="300" height="18" rx="4" fill="#2f7d6d"/>
  <rect x="855" y="8" width="150" height="34" rx="6" fill="#1d1d1f"/>
  <text x="930" y="32" font-family="DejaVu Sans" font-weight="bold" font-size="18" fill="#ffd34d" text-anchor="middle">HOSPITAL</text>
  <rect x="918" y="78" width="24" height="64" rx="4" fill="#1fa37a"/><rect x="898" y="98" width="64" height="24" rx="4" fill="#1fa37a"/>
  <g fill="#9cc8ee">
   <rect x="810" y="80" width="54" height="34" rx="4"/><rect x="996" y="80" width="54" height="34" rx="4"/>
   <rect x="810" y="150" width="54" height="34" rx="4"/><rect x="996" y="150" width="54" height="34" rx="4"/>
  </g>
  <rect x="900" y="170" width="60" height="80" rx="4" fill="#7fb2e0"/><path d="M930 170 V250" stroke="#f4f7fb" stroke-width="4"/>
 </g>
 <!-- son helping mother walk to taxi -->
 <g class="walk"><g class="fadeboy">
  <!-- mother in saree -->
  <g transform="translate(100,250)">
   <g class="legA"><rect x="-8" y="-40" width="9" height="40" rx="4" fill="#7a4a2a"/></g>
   <g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#6a3e22"/></g>
   <path d="M-22 -86 Q-26 -40 -24 -12 L24 -12 Q26 -40 22 -86 Z" fill="#8a3ea8"/>
   <path d="M-22 -86 L22 -40" stroke="#ffd34d" stroke-width="6"/>
   <path d="M-24 -18 H24" stroke="#ffd34d" stroke-width="5"/>
   <rect x="14" y="-80" width="40" height="9" rx="4" fill="#8a5a34"/>
   <circle cx="0" cy="-104" r="17" fill="#8a5a34"/>
   <path d="M-17 -106 Q-15 -124 0 -123 Q16 -122 17 -106 Q6 -114 -17 -106 Z" fill="#cfcfcf"/>
   <circle cx="-15" cy="-112" r="8" fill="#cfcfcf"/>
   <circle cx="0" cy="-112" r="2" fill="#C8102E"/>
   <circle cx="8" cy="-104" r="2.5" fill="#1d1d1f"/>
   <path d="M3 -96 Q8 -93 12 -97" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <!-- son holding her arm, carrying a file -->
  <g transform="translate(165,250)">
   <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/></g>
   <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1d1d1f"/></g>
   <rect x="-20" y="-96" width="40" height="56" rx="12" fill="#2f9e8f"/>
   <g class="arm"><rect x="12" y="-90" width="9" height="38" rx="4" fill="#a0673d"/></g>
   <rect x="18" y="-60" width="26" height="32" rx="3" fill="#ffd34d"/><path d="M24 -50 H38 M24 -42 H38" stroke="#b8860b" stroke-width="3"/>
   <circle cx="2" cy="-114" r="18" fill="#a0673d"/>
   <path d="M-16 -118 Q-14 -136 4 -134 Q20 -132 20 -118 Q10 -126 -16 -118 Z" fill="#1d1d1f"/>
   <circle cx="10" cy="-114" r="2.5" fill="#1d1d1f"/>
   <path d="M5 -104 Q10 -101 15 -105" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
 </g></g>
 <!-- arrival at hospital, waving -->
 <g class="home">
  <g transform="translate(845,250)">
   <rect x="-8" y="-40" width="9" height="40" rx="4" fill="#7a4a2a"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#6a3e22"/>
   <path d="M-22 -86 Q-26 -40 -24 -12 L24 -12 Q26 -40 22 -86 Z" fill="#8a3ea8"/>
   <path d="M-22 -86 L22 -40" stroke="#ffd34d" stroke-width="6"/><path d="M-24 -18 H24" stroke="#ffd34d" stroke-width="5"/>
   <circle cx="0" cy="-104" r="17" fill="#8a5a34"/>
   <path d="M-17 -106 Q-15 -124 0 -123 Q16 -122 17 -106 Q6 -114 -17 -106 Z" fill="#cfcfcf"/>
   <circle cx="0" cy="-112" r="2" fill="#C8102E"/>
   <circle cx="-6" cy="-104" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-104" r="2.5" fill="#1d1d1f"/>
   <path d="M-5 -96 Q0 -92 5 -96" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(1020,250)">
   <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1d1d1f"/>
   <rect x="-20" y="-96" width="40" height="56" rx="12" fill="#2f9e8f"/>
   <g class="wave"><rect x="15" y="-128" width="9" height="38" rx="4" fill="#a0673d"/></g>
   <circle cx="0" cy="-114" r="18" fill="#a0673d"/>
   <path d="M-18 -118 Q-16 -136 0 -134 Q18 -132 18 -118 Q4 -126 -18 -118 Z" fill="#1d1d1f"/>
   <circle cx="-6" cy="-114" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-114" r="2.5" fill="#1d1d1f"/>
   <path d="M-6 -105 Q0 -100 6 -105" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(420,40)">
   <rect x="0" y="0" width="340" height="56" rx="28" fill="#fff"/>
   <path d="M290 50 L350 80 L250 54 Z" fill="#fff"/>
   <text x="170" y="37" font-family="T" font-weight="800" font-size="23" fill="#C8102E" text-anchor="middle" textLength="300" lengthAdjust="spacingAndGlyphs">நேரத்துல வந்தாச்சு!</text>
  </g>
 </g>
`,
carowner: `
 <style>
  @keyframes zz{0%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translate(18px,-50px) scale(1.3)}}
  .zz{transform-box:fill-box;transform-origin:50% 50%;animation:zz 1.4s linear 4 both}
 </style>
 <!-- owner's own car parked at home, staying parked -->
 <g>
  <rect x="10" y="80" width="250" height="170" rx="6" fill="#efe1c6"/>
  <path d="M0 86 L135 20 L270 86 Z" fill="#5b4a8a"/>
  <rect x="150" y="150" width="40" height="100" rx="4" fill="#6b3a1e"/>
  <rect x="40" y="110" width="40" height="34" rx="4" fill="#7fb2e0"/><path d="M40 127 H80 M60 110 V144" stroke="#efe1c6" stroke-width="4"/>
  <path d="M135 34 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z" fill="#ffd34d"/>
 </g>
 <g transform="translate(-6,176) scale(.4)">
  <ellipse cx="190" cy="186" rx="185" ry="12" fill="rgba(0,0,0,.35)"/>
  <path d="M10 150 Q10 124 40 120 L96 114 L150 76 Q162 68 180 68 L262 68 Q278 68 290 80 L326 116 L350 122 Q366 127 366 148 L366 160 L10 160 Z" fill="#4f7cac"/>
  <path d="M112 114 L158 82 Q164 78 174 78 L214 78 L214 114 Z M226 78 L262 78 Q272 78 280 86 L306 114 L226 114 Z" fill="#cfe0f0"/>
  <circle cx="92" cy="160" r="30" fill="#1d1d1f"/><circle cx="92" cy="160" r="12" fill="#bbb"/>
  <circle cx="290" cy="160" r="30" fill="#1d1d1f"/><circle cx="290" cy="160" r="12" fill="#bbb"/>
 </g>
 <!-- tired Zzz above own car -->
 <g font-family="DejaVu Sans" font-weight="bold" fill="#ffd34d">
  <text class="zz" x="60" y="190" font-size="30">Z</text>
  <text class="zz" style="animation-delay:.45s" x="85" y="175" font-size="24">z</text>
  <text class="zz" style="animation-delay:.9s" x="105" y="165" font-size="20">z</text>
 </g>
 <!-- relative's home with Christmas star -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#8a3b2b"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <path d="M935 62 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z" fill="#ffd34d"/>
  <text x="935" y="128" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- car owner with keys walks from own car to taxi -->
 <g class="walk"><g transform="translate(205,250)"><g class="fadeboy">
  <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b3a55"/></g>
  <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1f2b40"/></g>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#f2f2f2"/>
  <path d="M-21 -70 H21" stroke="#C8102E" stroke-width="4"/>
  <g class="arm"><rect x="12" y="-86" width="9" height="38" rx="4" fill="#9a6438"/></g>
  <circle cx="2" cy="-110" r="18" fill="#9a6438"/>
  <path d="M-16 -114 Q-14 -132 4 -130 Q20 -128 20 -114 Q10 -122 -16 -114 Z" fill="#3a2a1e"/>
  <path d="M-6 -95 Q4 -88 14 -95 L12 -92 Q4 -84 -4 -92 Z" fill="#3a2a1e"/>
  <circle cx="10" cy="-111" r="2.5" fill="#1d1d1f"/>
 </g></g></g>
 <!-- arrives relaxed, waving -->
 <g class="home"><g transform="translate(985,250)">
  <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b3a55"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1f2b40"/>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#f2f2f2"/>
  <path d="M-21 -70 H21" stroke="#C8102E" stroke-width="4"/>
  <g class="wave"><rect x="15" y="-124" width="9" height="38" rx="4" fill="#9a6438"/></g>
  <circle cx="0" cy="-110" r="18" fill="#9a6438"/>
  <path d="M-18 -114 Q-16 -132 0 -130 Q18 -128 18 -114 Q4 -122 -18 -114 Z" fill="#3a2a1e"/>
  <circle cx="-6" cy="-112" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-112" r="2.5" fill="#1d1d1f"/>
  <path d="M-8 -100 Q0 -92 8 -100" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  <g transform="translate(-330,-215)">
   <rect x="0" y="0" width="320" height="56" rx="28" fill="#fff"/>
   <path d="M280 50 L315 80 L250 54 Z" fill="#fff"/>
   <text x="160" y="36" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">ஜாலியா வந்தாச்சு!</text>
  </g>
 </g></g>
`,
breakdown: `
 <style>
  @keyframes puff{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.85}100%{opacity:0;transform:translate(-14px,-70px) scale(1.6)}}
  .puff{transform-box:fill-box;transform-origin:50% 50%;animation:puff 1.2s linear 6 both}
  @keyframes blink{0%,49%{opacity:1}50%,100%{opacity:.25}}
  .blink{animation:blink .5s 2.6s 10 both}
 </style>
 <!-- broken-down car, bonnet up, smoking -->
 <g transform="translate(10,128) scale(.62)">
  <ellipse cx="190" cy="190" rx="185" ry="12" fill="rgba(0,0,0,.35)"/>
  <path d="M10 150 Q10 124 40 120 L96 114 L150 76 Q162 68 180 68 L262 68 Q278 68 290 80 L326 116 L350 122 Q366 127 366 148 L366 160 L10 160 Z" fill="#4f7cac"/>
  <path d="M112 114 L158 82 Q164 78 174 78 L214 78 L214 114 Z M226 78 L262 78 Q272 78 280 86 L306 114 L226 114 Z" fill="#cfe0f0"/>
  <path d="M300 118 L330 40 L366 46 L352 122 Z" fill="#3d6591"/>
  <circle cx="92" cy="160" r="30" fill="#1d1d1f"/><circle cx="92" cy="160" r="12" fill="#bbb"/>
  <circle cx="290" cy="160" r="30" fill="#1d1d1f"/><circle cx="290" cy="160" r="12" fill="#bbb"/>
  <circle class="puff" cx="335" cy="70" r="22" fill="#d9d9d9"/>
  <circle class="puff" style="animation-delay:.4s" cx="350" cy="60" r="18" fill="#c4c4c4"/>
  <circle class="puff" style="animation-delay:.8s" cx="325" cy="55" r="16" fill="#e6e6e6"/>
 </g>
 <!-- warning triangle -->
 <g class="blink" transform="translate(150,250)">
  <path d="M0 0 L22 -40 L44 0 Z" fill="#ffd34d" stroke="#C8102E" stroke-width="5" stroke-linejoin="round"/>
  <text x="22" y="-7" font-family="DejaVu Sans" font-weight="bold" font-size="22" fill="#1d1d1f" text-anchor="middle">!</text>
 </g>
 <!-- home -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#8a3b2b"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <path d="M935 62 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z" fill="#ffd34d"/>
  <text x="935" y="128" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- traveller with bag walks from broken car to taxi -->
 <g class="walk"><g transform="translate(250,250)"><g class="fadeboy">
  <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#3b3b44"/></g>
  <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/></g>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#2e9d6a"/>
  <rect x="-34" y="-60" width="26" height="22" rx="5" fill="#8a5a2b"/>
  <path d="M-28 -60 Q-21 -70 -14 -60" stroke="#5c3a18" stroke-width="3" fill="none"/>
  <g class="arm"><rect x="12" y="-86" width="9" height="38" rx="4" fill="#8d5a34"/></g>
  <circle cx="2" cy="-110" r="18" fill="#8d5a34"/>
  <path d="M-16 -114 Q-14 -132 4 -130 Q20 -128 20 -114 Q10 -122 -16 -114 Z" fill="#1d1d1f"/>
  <circle cx="10" cy="-110" r="2.5" fill="#1d1d1f"/>
  <path d="M4 -102 Q11 -104 17 -101" stroke="#1d1d1f" stroke-width="3" fill="none"/>
 </g></g></g>
 <!-- arrives home, waving -->
 <g class="home"><g transform="translate(985,250)">
  <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#3b3b44"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#2e9d6a"/>
  <g class="wave"><rect x="15" y="-124" width="9" height="38" rx="4" fill="#8d5a34"/></g>
  <circle cx="0" cy="-110" r="18" fill="#8d5a34"/>
  <path d="M-18 -114 Q-16 -132 0 -130 Q18 -128 18 -114 Q4 -122 -18 -114 Z" fill="#1d1d1f"/>
  <circle cx="-6" cy="-110" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-110" r="2.5" fill="#1d1d1f"/>
  <path d="M-7 -102 Q0 -104 7 -102" stroke="#1d1d1f" stroke-width="3" fill="none"/>
  <path d="M-6 -99 Q0 -94 6 -99" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  <g transform="translate(-250,-205)">
   <rect x="0" y="0" width="240" height="56" rx="28" fill="#fff"/>
   <path d="M200 50 L235 80 L170 54 Z" fill="#fff"/>
   <text x="120" y="36" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">வீடு வந்தாச்சு!</text>
  </g>
 </g></g>
`,
luggage: `
 <!-- city apartment -->
 <g>
  <rect x="20" y="30" width="200" height="220" rx="6" fill="#e9d8b8"/>
  <rect x="10" y="20" width="220" height="18" rx="4" fill="#5b4a8a"/>
  <rect x="50" y="0" width="140" height="30" rx="6" fill="#1d1d1f"/>
  <text x="120" y="22" font-family="DejaVu Sans" font-weight="bold" font-size="18" fill="#ffd34d" text-anchor="middle">CITY FLAT</text>
  <g fill="#7fb2e0">
   <rect x="40" y="58" width="36" height="30" rx="4"/><rect x="102" y="58" width="36" height="30" rx="4"/><rect x="164" y="58" width="36" height="30" rx="4"/>
   <rect x="40" y="110" width="36" height="30" rx="4"/><rect x="164" y="110" width="36" height="30" rx="4"/>
  </g>
  <rect x="96" y="170" width="48" height="80" rx="4" fill="#6b3a1e"/>
  <!-- christmas star -->
  <path d="M120 112 l7 14 15 2 -11 10 3 15 -14 -8 -14 8 3 -15 -11 -10 15 -2 Z" fill="#ffd34d"/>
 </g>
 <!-- luggage pile waiting at the taxi boot (loaded at 5s) -->
 <g class="fadeboy">
  <rect x="262" y="180" width="54" height="70" rx="8" fill="#2a6fdb"/><rect x="278" y="170" width="22" height="12" rx="4" fill="none" stroke="#1d1d1f" stroke-width="4"/>
  <path d="M272 195 H306 M272 215 H306 M272 235 H306" stroke="#1f55aa" stroke-width="3"/>
  <rect x="268" y="138" width="42" height="34" rx="5" fill="#C8102E"/><path d="M268 155 H310 M289 138 V172" stroke="#ffd34d" stroke-width="5"/>
  <path d="M289 138 q-12 -14 -18 -2 q8 6 18 2 q12 -14 18 -2 q-8 6 -18 2" fill="#ffd34d"/>
 </g>
 <!-- home -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#8a3b2b"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <path d="M935 62 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z" fill="#ffd34d"/>
  <text x="935" y="128" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- traveller pulling a big suitcase walks to taxi -->
 <g class="walk"><g transform="translate(140,250)"><g class="fadeboy">
  <!-- rolling suitcase behind -->
  <rect x="-78" y="-62" width="46" height="62" rx="8" fill="#ffd34d" stroke="#b8860b" stroke-width="3"/>
  <circle cx="-68" cy="2" r="5" fill="#1d1d1f"/><circle cx="-42" cy="2" r="5" fill="#1d1d1f"/>
  <path d="M-38 -62 L-12 -76" stroke="#1d1d1f" stroke-width="4"/>
  <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#3b3b44"/></g>
  <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/></g>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#e0742b"/>
  <rect x="8" y="-74" width="26" height="30" rx="6" fill="#2e9d6a"/>
  <path d="M-14 -90 L20 -74" stroke="#1f6e4a" stroke-width="4"/>
  <g class="arm"><rect x="-20" y="-86" width="9" height="36" rx="4" fill="#8d5a34"/></g>
  <circle cx="2" cy="-110" r="18" fill="#8d5a34"/>
  <path d="M-16 -114 Q-14 -132 4 -130 Q20 -128 20 -114 Q10 -122 -16 -114 Z" fill="#1d1d1f"/>
  <circle cx="10" cy="-110" r="2.5" fill="#1d1d1f"/>
  <path d="M6 -101 Q11 -98 15 -102" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
 </g></g></g>
 <!-- arrives home with all bags, waving -->
 <g class="home"><g transform="translate(985,250)">
  <rect x="-92" y="-62" width="46" height="62" rx="8" fill="#ffd34d" stroke="#b8860b" stroke-width="3"/>
  <rect x="-148" y="-70" width="50" height="70" rx="8" fill="#2a6fdb"/>
  <rect x="-140" y="-104" width="38" height="32" rx="5" fill="#C8102E"/><path d="M-140 -88 H-102 M-121 -104 V-72" stroke="#ffd34d" stroke-width="5"/>
  <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#3b3b44"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#2b2b33"/>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#e0742b"/>
  <g class="wave"><rect x="15" y="-124" width="9" height="38" rx="4" fill="#8d5a34"/></g>
  <circle cx="0" cy="-110" r="18" fill="#8d5a34"/>
  <path d="M-18 -114 Q-16 -132 0 -130 Q18 -128 18 -114 Q4 -122 -18 -114 Z" fill="#1d1d1f"/>
  <circle cx="-6" cy="-110" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-110" r="2.5" fill="#1d1d1f"/>
  <path d="M-6 -99 Q0 -94 6 -99" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  <g transform="translate(-410,-215)">
   <rect x="0" y="0" width="400" height="56" rx="28" fill="#fff"/>
   <path d="M360 50 L395 80 L330 54 Z" fill="#fff"/>
   <text x="200" y="36" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">எல்லா பையும் வந்தாச்சு!</text>
  </g>
 </g></g>
`,
elderly: `
 <!-- parents' own house (village style) -->
 <g>
  <rect x="20" y="110" width="230" height="140" rx="4" fill="#f6e7c8"/>
  <path d="M5 116 L135 50 L265 116 Z" fill="#b5532f"/>
  <path d="M5 116 L265 116" stroke="#7a3520" stroke-width="6"/>
  <rect x="112" y="165" width="46" height="85" rx="4" fill="#6b3a1e"/>
  <rect x="40" y="150" width="44" height="38" rx="4" fill="#7fb2e0"/><rect x="186" y="150" width="44" height="38" rx="4" fill="#7fb2e0"/>
  <path d="M40 169 H84 M62 150 V188 M186 169 H230 M208 150 V188" stroke="#f6e7c8" stroke-width="4"/>
  <path d="M100 250 Q135 238 170 250" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 5"/>
 </g>
 <!-- son's home with Christmas star -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#2f6b4f"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <path d="M935 62 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2 Z" fill="#ffd34d"/>
  <path d="M822 142 Q850 156 878 142 Q906 156 934 142 Q962 156 990 142 Q1018 156 1048 142" stroke="#ffd34d" stroke-width="3" fill="none"/>
  <g fill="#ff5a5a"><circle cx="850" cy="150" r="4"/><circle cx="906" cy="150" r="4"/><circle cx="962" cy="150" r="4"/><circle cx="1018" cy="150" r="4"/></g>
  <text x="935" y="128" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- elderly couple walking to taxi -->
 <g class="walk"><g class="fadeboy">
  <!-- grandpa with walking stick -->
  <g transform="translate(105,250)">
   <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#f4f4f4"/></g>
   <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#e6e6e6"/></g>
   <rect x="-16" y="-46" width="32" height="30" rx="4" fill="#fafafa"/>
   <rect x="-20" y="-92" width="40" height="52" rx="12" fill="#e8c27a"/>
   <path d="M-20 -60 H20" stroke="#b88a3a" stroke-width="3"/>
   <g class="arm"><rect x="12" y="-86" width="9" height="38" rx="4" fill="#8a5a34"/></g>
   <path d="M24 -50 L30 0" stroke="#6b3a1e" stroke-width="5" stroke-linecap="round"/>
   <circle cx="2" cy="-110" r="18" fill="#8a5a34"/>
   <path d="M-16 -112 Q-14 -130 4 -129 Q20 -128 20 -112 Q12 -120 -16 -112 Z" fill="#dcdcdc"/>
   <path d="M-2 -100 Q6 -95 14 -100" stroke="#eee" stroke-width="4" fill="none"/>
   <circle cx="10" cy="-111" r="5" fill="none" stroke="#1d1d1f" stroke-width="2"/>
  </g>
  <!-- grandma in saree -->
  <g transform="translate(165,250)">
   <g class="legA"><rect x="-8" y="-40" width="9" height="40" rx="4" fill="#7a4a2a"/></g>
   <g class="legB"><rect x="2" y="-40" width="9" height="40" rx="4" fill="#6a3e22"/></g>
   <path d="M-22 -86 Q-26 -40 -24 -12 L24 -12 Q26 -40 22 -86 Z" fill="#1f8a5b"/>
   <path d="M-22 -86 L22 -40" stroke="#ffd34d" stroke-width="6"/>
   <path d="M-24 -18 H24" stroke="#ffd34d" stroke-width="5"/>
   <g class="arm"><rect x="12" y="-82" width="9" height="34" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-104" r="17" fill="#8a5a34"/>
   <path d="M-17 -106 Q-15 -124 0 -123 Q16 -122 17 -106 Q6 -114 -17 -106 Z" fill="#cfcfcf"/>
   <circle cx="-15" cy="-112" r="8" fill="#cfcfcf"/>
   <circle cx="0" cy="-112" r="2" fill="#C8102E"/>
   <circle cx="8" cy="-104" r="2.5" fill="#1d1d1f"/>
   <path d="M3 -96 Q8 -93 12 -97" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
 </g></g>
 <!-- couple arrives at son's home, waving -->
 <g class="home">
  <g transform="translate(905,250)">
   <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#f4f4f4"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#e6e6e6"/>
   <rect x="-16" y="-46" width="32" height="30" rx="4" fill="#fafafa"/>
   <rect x="-20" y="-92" width="40" height="52" rx="12" fill="#e8c27a"/>
   <g class="wave"><rect x="15" y="-124" width="9" height="38" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-110" r="18" fill="#8a5a34"/>
   <path d="M-18 -112 Q-16 -130 0 -129 Q18 -128 18 -112 Q4 -120 -18 -112 Z" fill="#dcdcdc"/>
   <circle cx="-6" cy="-110" r="5" fill="none" stroke="#1d1d1f" stroke-width="2"/><circle cx="6" cy="-110" r="5" fill="none" stroke="#1d1d1f" stroke-width="2"/>
   <path d="M-6 -99 Q0 -94 6 -99" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(1000,250)">
   <rect x="-8" y="-40" width="9" height="40" rx="4" fill="#7a4a2a"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#6a3e22"/>
   <path d="M-22 -86 Q-26 -40 -24 -12 L24 -12 Q26 -40 22 -86 Z" fill="#1f8a5b"/>
   <path d="M-22 -86 L22 -40" stroke="#ffd34d" stroke-width="6"/><path d="M-24 -18 H24" stroke="#ffd34d" stroke-width="5"/>
   <g class="wave"><rect x="14" y="-118" width="9" height="34" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-104" r="17" fill="#8a5a34"/>
   <path d="M-17 -106 Q-15 -124 0 -123 Q16 -122 17 -106 Q6 -114 -17 -106 Z" fill="#cfcfcf"/>
   <circle cx="0" cy="-112" r="2" fill="#C8102E"/>
   <circle cx="-6" cy="-104" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-104" r="2.5" fill="#1d1d1f"/>
   <path d="M-5 -96 Q0 -92 5 -96" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(600,40)">
   <rect x="0" y="0" width="250" height="56" rx="28" fill="#fff"/>
   <path d="M215 50 L260 80 L180 54 Z" fill="#fff"/>
   <text x="125" y="37" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">வந்துட்டோம்!</text>
  </g>
 </g>
`,
airport: `
 <!-- airport terminal -->
 <g>
  <rect x="10" y="110" width="260" height="140" rx="6" fill="#d8e6f2"/>
  <path d="M0 116 Q140 70 280 116 Z" fill="#4a6a8a"/>
  <g fill="#7fb2e0"><rect x="28" y="130" width="50" height="70" rx="4"/><rect x="88" y="130" width="50" height="70" rx="4"/><rect x="148" y="130" width="50" height="70" rx="4"/><rect x="208" y="130" width="50" height="70" rx="4"/></g>
  <rect x="112" y="205" width="56" height="45" fill="#5b7fa3"/><path d="M140 205 V250" stroke="#d8e6f2" stroke-width="3"/>
  <rect x="60" y="50" width="160" height="34" rx="6" fill="#1d1d1f"/>
  <text x="140" y="74" font-family="DejaVu Sans" font-weight="bold" font-size="19" fill="#ffd34d" text-anchor="middle">AIRPORT</text>
  <rect x="236" y="40" width="22" height="70" fill="#9fb4c8"/><rect x="226" y="22" width="42" height="22" rx="5" fill="#4a6a8a"/>
  <!-- generic plane landing -->
  <g transform="translate(300,18) rotate(8)">
   <path d="M0 20 Q0 10 14 10 L110 10 Q126 12 132 20 Q126 28 110 30 L14 30 Q0 30 0 20 Z" fill="#fff"/>
   <path d="M50 18 L80 -10 L92 -10 L76 18 Z M50 24 L80 50 L92 50 L76 24 Z M6 18 L0 -4 L12 -4 L22 14 Z" fill="#C8102E"/>
   <g fill="#7fb2e0"><circle cx="30" cy="18" r="2.5"/><circle cx="40" cy="18" r="2.5"/><circle cx="96" cy="18" r="2.5"/><circle cx="106" cy="18" r="2.5"/></g>
  </g>
 </g>
 <!-- hometown house with New Year stars -->
 <g>
  <path d="M800 140 L935 50 L1070 140 Z" fill="#8a3b2b"/>
  <rect x="820" y="140" width="230" height="110" fill="#fff3d6"/>
  <rect x="915" y="175" width="44" height="75" rx="4" fill="#C8102E"/>
  <rect x="845" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/><rect x="985" y="165" width="44" height="40" rx="4" fill="#7fb2e0"/>
  <path d="M845 185 H889 M867 165 V205 M985 185 H1029 M1007 165 V205" stroke="#fff3d6" stroke-width="4"/>
  <path d="M890 250 Q937 236 984 250" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 5"/>
  <path d="M780 40 l4 -10 4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 Z M1050 30 l3 -7 3 7 7 3 -7 3 -3 7 -3 -7 -7 3 Z" fill="#ffd34d"/>
  <text x="935" y="128" font-family="T" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">வீடு</text>
 </g>
 <!-- traveller from abroad with suitcase walks to taxi -->
 <g class="walk"><g transform="translate(150,250)"><g class="fadeboy">
  <rect x="-80" y="-64" width="48" height="64" rx="8" fill="#5b4a8a" stroke="#3b2e60" stroke-width="3"/>
  <path d="M-70 -64 V0 M-42 -64 V0" stroke="#3b2e60" stroke-width="3"/>
  <rect x="-66" y="-46" width="20" height="12" rx="2" fill="#ffd34d"/>
  <circle cx="-70" cy="2" r="5" fill="#1d1d1f"/><circle cx="-42" cy="2" r="5" fill="#1d1d1f"/>
  <path d="M-38 -64 L-12 -78" stroke="#1d1d1f" stroke-width="4"/>
  <g class="legA"><rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b3a55"/></g>
  <g class="legB"><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1f2b40"/></g>
  <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#f2f2f2"/>
  <path d="M-21 -92 L0 -70 L21 -92" stroke="#2a6fdb" stroke-width="5" fill="none"/>
  <g class="arm"><rect x="-20" y="-86" width="9" height="36" rx="4" fill="#9a6238"/></g>
  <circle cx="2" cy="-110" r="18" fill="#9a6238"/>
  <path d="M-16 -114 Q-14 -132 4 -130 Q20 -128 20 -114 Q10 -122 -16 -114 Z" fill="#1d1d1f"/>
  <rect x="2" y="-115" width="18" height="7" rx="3" fill="#1d1d1f"/>
  <path d="M6 -101 Q11 -98 15 -102" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
 </g></g></g>
 <!-- arrives home: traveller and mother waving -->
 <g class="home">
  <g transform="translate(905,250)">
   <rect x="-92" y="-64" width="48" height="64" rx="8" fill="#5b4a8a" stroke="#3b2e60" stroke-width="3"/>
   <rect x="-10" y="-44" width="11" height="44" rx="4" fill="#2b3a55"/><rect x="2" y="-44" width="11" height="44" rx="4" fill="#1f2b40"/>
   <rect x="-21" y="-92" width="42" height="52" rx="12" fill="#f2f2f2"/>
   <path d="M-21 -92 L0 -70 L21 -92" stroke="#2a6fdb" stroke-width="5" fill="none"/>
   <g class="wave"><rect x="15" y="-124" width="9" height="38" rx="4" fill="#9a6238"/></g>
   <circle cx="0" cy="-110" r="18" fill="#9a6238"/>
   <path d="M-18 -114 Q-16 -132 0 -130 Q18 -128 18 -114 Q4 -122 -18 -114 Z" fill="#1d1d1f"/>
   <circle cx="-6" cy="-110" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-110" r="2.5" fill="#1d1d1f"/>
   <path d="M-6 -99 Q0 -94 6 -99" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(1010,250)">
   <rect x="-8" y="-40" width="9" height="40" rx="4" fill="#7a4a2a"/><rect x="2" y="-40" width="9" height="40" rx="4" fill="#6a3e22"/>
   <path d="M-22 -86 Q-26 -40 -24 -12 L24 -12 Q26 -40 22 -86 Z" fill="#C8102E"/>
   <path d="M-22 -86 L22 -40" stroke="#ffd34d" stroke-width="6"/><path d="M-24 -18 H24" stroke="#ffd34d" stroke-width="5"/>
   <g class="wave"><rect x="14" y="-118" width="9" height="34" rx="4" fill="#8a5a34"/></g>
   <circle cx="0" cy="-104" r="17" fill="#8a5a34"/>
   <path d="M-17 -106 Q-15 -124 0 -123 Q16 -122 17 -106 Q6 -114 -17 -106 Z" fill="#3a3a3a"/>
   <circle cx="-15" cy="-112" r="8" fill="#3a3a3a"/>
   <circle cx="0" cy="-112" r="2" fill="#C8102E"/>
   <circle cx="-6" cy="-104" r="2.5" fill="#1d1d1f"/><circle cx="6" cy="-104" r="2.5" fill="#1d1d1f"/>
   <path d="M-5 -96 Q0 -92 5 -96" stroke="#1d1d1f" stroke-width="2.5" fill="none"/>
  </g>
  <g transform="translate(560,40)">
   <rect x="0" y="0" width="300" height="56" rx="28" fill="#fff"/>
   <path d="M255 50 L300 80 L220 54 Z" fill="#fff"/>
   <text x="150" y="37" font-family="T" font-weight="800" font-size="24" fill="#C8102E" text-anchor="middle">ஊருக்கு வந்தாச்சு!</text>
  </g>
 </g>
`,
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
