import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public', 'images');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Portrait Placeholder SVG
const portraitSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#11141D"/>
      <stop offset="50%" stop-color="#0C0E14"/>
      <stop offset="100%" stop-color="#171B26"/>
    </linearGradient>
    <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F5A623"/>
      <stop offset="100%" stop-color="#FFD166"/>
    </linearGradient>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(245, 166, 35, 0.05)" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="600" height="750" fill="url(#bgGrad)"/>
  <rect width="600" height="750" fill="url(#grid)"/>

  <!-- Camera Viewfinder Safe Margins -->
  <rect x="40" y="40" width="520" height="670" fill="none" stroke="#282F42" stroke-width="1.5" stroke-dasharray="8 6"/>
  <rect x="60" y="60" width="480" height="630" fill="none" stroke="#1E2332" stroke-width="1"/>

  <!-- Corner Brackets -->
  <path d="M 40 70 L 40 40 L 70 40" fill="none" stroke="#F5A623" stroke-width="3"/>
  <path d="M 530 40 L 560 40 L 560 70" fill="none" stroke="#F5A623" stroke-width="3"/>
  <path d="M 40 680 L 40 710 L 70 710" fill="none" stroke="#F5A623" stroke-width="3"/>
  <path d="M 530 710 L 560 710 L 560 680" fill="none" stroke="#F5A623" stroke-width="3"/>

  <!-- Center Crosshairs -->
  <line x1="285" y1="375" x2="315" y2="375" stroke="#F5A623" stroke-width="2" opacity="0.6"/>
  <line x1="300" y1="360" x2="300" y2="390" stroke="#F5A623" stroke-width="2" opacity="0.6"/>
  <circle cx="300" cy="375" r="45" fill="none" stroke="#F5A623" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>

  <!-- Viewfinder Metadata -->
  <circle cx="80" cy="80" r="6" fill="#FF334B"/>
  <text x="96" y="85" fill="#FF334B" font-family="monospace" font-size="14" font-weight="bold">REC ● 4K 24FPS</text>
  <text x="440" y="85" fill="#F5A623" font-family="monospace" font-size="13">ISO 800</text>
  <text x="80" y="675" fill="#5A6585" font-family="monospace" font-size="12">SHUTTER 1/48s</text>
  <text x="430" y="675" fill="#10B981" font-family="monospace" font-size="12">RAW 12-BIT</text>

  <!-- Portrait Silhouette Graphic -->
  <g transform="translate(180, 180)">
    <circle cx="120" cy="90" r="65" fill="#1E2332" stroke="#3D465F" stroke-width="2"/>
    <path d="M 30 250 C 30 180, 70 170, 120 170 C 170 170, 210 180, 210 250 Z" fill="#1E2332" stroke="#3D465F" stroke-width="2"/>
    <!-- Headphone / Editor gear accent -->
    <path d="M 50 85 C 50 40, 190 40, 190 85" fill="none" stroke="#F5A623" stroke-width="5" stroke-linecap="round"/>
    <rect x="42" y="70" width="16" height="32" rx="6" fill="#F5A623"/>
    <rect x="182" y="70" width="16" height="32" rx="6" fill="#F5A623"/>
  </g>

  <!-- Text Instructions -->
  <text x="300" y="490" fill="#F0F3F8" font-family="sans-serif" font-size="20" font-weight="700" text-anchor="middle" letter-spacing="2">GOKUL</text>
  <text x="300" y="520" fill="#F5A623" font-family="sans-serif" font-size="13" font-weight="600" text-anchor="middle" letter-spacing="1">YOUR PORTRAIT PHOTO HERE</text>
  <text x="300" y="550" fill="#8A94B0" font-family="monospace" font-size="11" text-anchor="middle">Add file: public/images/portrait.jpg</text>
  <text x="300" y="570" fill="#5A6585" font-family="sans-serif" font-size="11" text-anchor="middle">Ramco Institute of Technology · CSBS</text>
</svg>`;

// 2. About Photo Placeholder SVG
const aboutSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="abGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#171B26"/>
      <stop offset="100%" stop-color="#0C0E14"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#abGrad)"/>
  <rect x="30" y="30" width="540" height="540" rx="16" fill="none" stroke="#282F42" stroke-width="2"/>
  
  <!-- Film strip top and bottom -->
  <rect x="30" y="30" width="540" height="40" fill="#11141D"/>
  <rect x="30" y="530" width="540" height="40" fill="#11141D"/>
  ${Array.from({length: 12}).map((_, i) => `
    <rect x="${55 + i * 44}" y="42" width="20" height="16" rx="3" fill="#282F42"/>
    <rect x="${55 + i * 44}" y="542" width="20" height="16" rx="3" fill="#282F42"/>
  `).join('')}

  <!-- Graphic -->
  <g transform="translate(175, 160)">
    <rect x="0" y="0" width="250" height="160" rx="10" fill="#11141D" stroke="#F5A623" stroke-width="2"/>
    <!-- Timeline inside monitor -->
    <rect x="15" y="15" width="220" height="85" rx="6" fill="#0C0E14"/>
    <line x1="120" y1="15" x2="120" y2="100" stroke="#FF334B" stroke-width="2"/>
    <polygon points="115,15 125,15 120,23" fill="#FF334B"/>
    <!-- Tracks -->
    <rect x="25" y="40" width="80" height="14" rx="2" fill="#3A86FF" opacity="0.8"/>
    <rect x="110" y="40" width="110" height="14" rx="2" fill="#F5A623" opacity="0.8"/>
    <rect x="25" y="60" width="140" height="12" rx="2" fill="#10B981" opacity="0.8"/>
    <rect x="170" y="60" width="50" height="12" rx="2" fill="#9D4EDD" opacity="0.8"/>
  </g>

  <text x="300" y="400" fill="#F0F3F8" font-family="sans-serif" font-size="18" font-weight="700" text-anchor="middle">CREATIVE WORKSPACE & EDITING SUITE</text>
  <text x="300" y="430" fill="#F5A623" font-family="sans-serif" font-size="13" font-weight="600" text-anchor="middle">ABOUT ME PHOTO PLACEHOLDER</text>
  <text x="300" y="460" fill="#8A94B0" font-family="monospace" font-size="11" text-anchor="middle">Add file: public/images/about.jpg</text>
</svg>`;

// 3. Flat Log RAW Video Frame (Before)
const logBeforeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <!-- Washed out, desaturated log look -->
    <linearGradient id="logGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4F525A"/>
      <stop offset="50%" stop-color="#646870"/>
      <stop offset="100%" stop-color="#4B4E56"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#logGrad)"/>
  
  <!-- Silhouette of cinematic subject with flat gray grading -->
  <path d="M 200 450 L 320 220 L 380 200 L 440 220 L 560 450 Z" fill="#3D4046" opacity="0.85"/>
  <circle cx="380" cy="160" r="50" fill="#3D4046" opacity="0.85"/>
  <rect x="0" y="320" width="800" height="130" fill="#383A3F" opacity="0.9"/>

  <!-- Info Overlay -->
  <rect x="25" y="25" width="220" height="45" rx="6" fill="rgba(0,0,0,0.6)"/>
  <text x="40" y="45" fill="#E2E8F0" font-family="monospace" font-size="13" font-weight="bold">LOG: S-LOG3 / RAW</text>
  <text x="40" y="60" fill="#A0AEC0" font-family="monospace" font-size="10">GAMMA: S-GAMUT3.CINE</text>
</svg>`;

// 4. Color Graded Frame (After)
const gradedAfterSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
  <defs>
    <!-- Rich cinematic teal and orange look -->
    <linearGradient id="gradedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0E2433"/>
      <stop offset="40%" stop-color="#183D54"/>
      <stop offset="70%" stop-color="#803D1A"/>
      <stop offset="100%" stop-color="#241108"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="65%" cy="35%" r="50%">
      <stop offset="0%" stop-color="#FFA439" stop-opacity="0.85"/>
      <stop offset="50%" stop-color="#E25822" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#0E2433" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="450" fill="url(#gradedGrad)"/>
  <rect width="800" height="450" fill="url(#sunGlow)"/>

  <!-- Silhouette with high contrast rim lighting -->
  <path d="M 200 450 L 320 220 L 380 200 L 440 220 L 560 450 Z" fill="#06090E"/>
  <path d="M 370 200 L 440 220 L 450 250 L 410 230 Z" fill="#FFA439" opacity="0.6"/>
  <circle cx="380" cy="160" r="50" fill="#06090E"/>
  <circle cx="415" cy="145" r="18" fill="#FFA439" opacity="0.5" filter="blur(3px)"/>
  <rect x="0" y="320" width="800" height="130" fill="#080C12"/>

  <!-- Light highlights -->
  <path d="M 0 320 Q 400 300 800 320 L 800 325 Q 400 305 0 325 Z" fill="#FFA439" opacity="0.4"/>

  <!-- Info Overlay -->
  <rect x="25" y="25" width="240" height="45" rx="6" fill="rgba(0,0,0,0.8)" stroke="#F5A623" stroke-width="1"/>
  <text x="40" y="45" fill="#F5A623" font-family="monospace" font-size="13" font-weight="bold">GRADED: REC.709 FILM LUT</text>
  <text x="40" y="60" fill="#E2E8F0" font-family="monospace" font-size="10">CONTRAST + TEAL/AMBER SPLIT</text>
</svg>`;

// Write all files
fs.writeFileSync(path.join(outDir, 'portrait-placeholder.svg'), portraitSvg);
fs.writeFileSync(path.join(outDir, 'about-placeholder.svg'), aboutSvg);
fs.writeFileSync(path.join(outDir, 'log-before.svg'), logBeforeSvg);
fs.writeFileSync(path.join(outDir, 'graded-after.svg'), gradedAfterSvg);

console.log('Successfully generated asset SVGs in public/images/');

