export function UsersHeroScene() {
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#061428]"
      aria-hidden="true"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 72% 38%, rgba(64,140,255,0.28), transparent 36%), radial-gradient(ellipse at 18% 80%, rgba(12,42,82,0.9), transparent 42%), linear-gradient(180deg, #061428 0%, #0a2344 46%, #07182c 100%)",
      }}
    >
      <div className="absolute top-[18%] right-[28%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(80,160,255,0.28),transparent_68%)] blur-md" />
      <svg
        className="absolute inset-x-0 bottom-0 h-[52%] w-full"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="users-skyline" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#163a68" />
            <stop offset="100%" stopColor="#071526" />
          </linearGradient>
          <linearGradient id="users-gate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1f4d86" />
            <stop offset="100%" stopColor="#0a1c33" />
          </linearGradient>
        </defs>
        <path
          fill="url(#users-skyline)"
          d="M0 338h64v-42h28v42h46V286h34v52h58v-70h40v70h52v-48h30v48h74V268h38v70h56v-36h28v36h70v-84h42v84h50v-44h34v44h78V292h36v46h88v-58h40v58h70v-34h32v34h96v182H0z"
        />
        <g fill="url(#users-gate)" transform="translate(1048 188)">
          <rect x="10" y="86" width="176" height="16" rx="2" />
          <rect x="28" y="102" width="24" height="128" />
          <rect x="144" y="102" width="24" height="128" />
          <path d="M52 102h92v128H52z" />
          <path d="M74 102c0-36 48-36 48 0" fill="#0a1c33" />
          <rect x="0" y="230" width="196" height="18" />
          <rect x="82" y="48" width="32" height="38" rx="3" />
          <path d="M74 48h48l-8-20H82z" />
        </g>
        <g fill="#050d18" opacity="0.94">
          <circle cx="150" cy="438" r="15" />
          <path d="M126 456c8-20 40-20 48 0v42h-48z" />
          <circle cx="214" cy="446" r="13" />
          <path d="M194 462c7-16 34-16 40 0v36h-40z" />
          <circle cx="276" cy="434" r="16" />
          <path d="M250 454c9-22 44-22 52 0v44h-52z" />
          <path
            d="M300 412c8-26 6-44 0-56"
            stroke="#050d18"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
