export function DoodleBackground() {
  return (
    <svg aria-hidden="true" className="h-full w-full">
      <defs>
        <g id="nf-chisel" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="26" y="4" width="12" height="26" rx="4" fill="#78350F" fillOpacity="0.14" />
          <path d="M24 30h16" />
          <path d="M28 32h8l-2 26h-4z" />
        </g>
        <g id="nf-mallet" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="8" width="38" height="20" rx="5" fill="#78350F" fillOpacity="0.14" />
          <path d="M14 8v20M36 8v20" />
          <rect x="20" y="28" width="10" height="30" rx="3" />
        </g>
        <g id="nf-brush" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 6l16 16-26 26-16-16z" fill="#78350F" fillOpacity="0.14" />
          <path d="M16 32C8 34 6 44 6 58c14-2 22-6 26-10" />
        </g>
        <g id="nf-palette" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 6C14 6 4 20 4 32c0 16 14 26 26 26 8 0 6-8 12-8 14 0 18-12 18-20C60 16 48 6 32 6z" fill="#78350F" fillOpacity="0.14" />
          <circle cx="20" cy="28" r="4" />
          <circle cx="32" cy="18" r="4" />
          <circle cx="46" cy="26" r="4" />
          <circle cx="40" cy="42" r="4.5" />
        </g>
        <g id="nf-log" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="32" cy="32" r="26" fill="#78350F" fillOpacity="0.14" />
          <circle cx="32" cy="32" r="17" />
          <circle cx="32" cy="32" r="8" />
          <path d="M32 6v10" />
        </g>
        <g id="nf-sparkle" fill="#1C1917" fillOpacity="0.8" stroke="#1C1917" strokeWidth="2" strokeLinejoin="round">
          <path d="M32 6L36 28L58 32L36 36L32 58L28 36L6 32L28 28Z" />
        </g>
        <g id="nf-gunungan" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 4C40 14 54 20 54 36C54 50 44 58 32 58C20 58 10 50 10 36C10 20 24 14 32 4Z" fill="#78350F" fillOpacity="0.14" />
          <path d="M32 18v38M32 30l8 8M32 30l-8 8" />
        </g>
        <g id="nf-frame" fill="none" stroke="#1C1917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="12" width="48" height="40" rx="3" fill="#78350F" fillOpacity="0.14" />
          <path d="M8 44l14-14 10 10 8-8 16 16" />
          <circle cx="44" cy="24" r="4" />
        </g>
        <pattern id="nf-doodles" width="280" height="280" patternUnits="userSpaceOnUse">
          <use href="#nf-chisel" transform="translate(14 14) rotate(-28 32 32)" />
          <use href="#nf-palette" transform="translate(150 10) rotate(10 32 32)" />
          <use href="#nf-sparkle" transform="translate(236 46) scale(0.55)" />
          <use href="#nf-log" transform="translate(24 132) scale(0.9)" />
          <use href="#nf-mallet" transform="translate(120 128) rotate(32 32 32)" />
          <use href="#nf-brush" transform="translate(206 140) rotate(-12 32 32) scale(0.9)" />
          <use href="#nf-gunungan" transform="translate(70 214) rotate(8 32 32) scale(0.75)" />
          <use href="#nf-frame" transform="translate(176 224) rotate(-8 32 32) scale(0.7)" />
          <use href="#nf-sparkle" transform="translate(104 86) scale(0.3)" />
          <use href="#nf-sparkle" transform="translate(6 96) scale(0.25)" />
          <circle cx="100" cy="52" r="2.5" fill="#1C1917" fillOpacity="0.7" />
          <circle cx="262" cy="124" r="2.5" fill="#1C1917" fillOpacity="0.7" />
          <circle cx="140" cy="268" r="2.5" fill="#1C1917" fillOpacity="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#nf-doodles)" />
    </svg>
  );
}

export function Art404() {
  return (
    <svg viewBox="0 0 760 370" role="img" aria-label="404, halaman tidak ditemukan" className="h-auto w-full max-w-[640px]">
      <defs>
        <path id="nf-four" d="M140 0H192V150H230V200H192V250H140V200H0V160Z M140 70V150H45Z" fillRule="evenodd" />
      </defs>

      <g transform="translate(20 100)">
        <use href="#nf-four" transform="translate(9 9)" fill="#78350F" fillOpacity="0.2" />
        <use href="#nf-four" fill="#FAFAF9" stroke="#1C1917" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <g transform="translate(510 100)">
        <use href="#nf-four" transform="translate(9 9)" fill="#78350F" fillOpacity="0.2" />
        <use href="#nf-four" fill="#FAFAF9" stroke="#1C1917" strokeWidth="5" strokeLinejoin="round" />
      </g>

      <g className="nf-float">
        <circle cx="389" cy="224" r="100" fill="#78350F" fillOpacity="0.2" />
        <circle cx="380" cy="215" r="100" fill="#FAFAF9" stroke="#1C1917" strokeWidth="5" />

        <path d="M287 170Q380 128 473 170" fill="none" stroke="#78350F" strokeWidth="16" strokeLinecap="round" />
        <path d="M286 176l-24-12 4 24z" fill="#78350F" />
        <path d="M286 178l-14 22 24-4z" fill="#78350F" />

        <path d="M330 192Q345 183 360 192M400 192Q415 183 430 192" fill="none" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />
        <circle cx="345" cy="214" r="10" fill="#1C1917" />
        <circle cx="415" cy="214" r="10" fill="#1C1917" />
        <circle cx="348" cy="210" r="3.2" fill="#FFFFFF" />
        <circle cx="418" cy="210" r="3.2" fill="#FFFFFF" />
        <circle cx="322" cy="242" r="13" fill="#78350F" fillOpacity="0.25" />
        <circle cx="438" cy="242" r="13" fill="#78350F" fillOpacity="0.25" />
        <path d="M338 246Q380 298 422 246Z" fill="#FFFFFF" stroke="#1C1917" strokeWidth="4" strokeLinejoin="round" />
        <path d="M362 270Q380 262 398 270Q380 288 362 270Z" fill="#D9A27E" />

        <path d="M282 228Q246 242 254 272" fill="none" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        <circle cx="254" cy="277" r="8" fill="#FAFAF9" stroke="#1C1917" strokeWidth="4" />

        <path d="M470 222Q522 206 497 132" fill="none" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        <path d="M497 66V122" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        <circle cx="497" cy="127" r="9" fill="#FAFAF9" stroke="#1C1917" strokeWidth="4" />
        <rect x="402" y="8" width="190" height="58" rx="8" fill="#FAFAF9" stroke="#1C1917" strokeWidth="4" />
        <text
          x="497"
          y="47"
          textAnchor="middle"
          fontSize="28"
          fontStyle="italic"
          fill="#1C1917"
          fontFamily="Georgia, serif"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Cari aku!
        </text>

        <path d="M352 314V338M408 314V338" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="342" cy="345" rx="15" ry="7" fill="#78350F" stroke="#1C1917" strokeWidth="3" />
        <ellipse cx="418" cy="345" rx="15" ry="7" fill="#78350F" stroke="#1C1917" strokeWidth="3" />
      </g>
    </svg>
  );
}