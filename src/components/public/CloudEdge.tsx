/** Soft cloud scallops that bridge the hero into the wishlist body. */
export function CloudEdge({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Back mist — slightly cooler so front puffs read with depth */}
      <path
        fill="#e8f0f4"
        d="M0 180V92
           C48 92 72 48 120 48
           C168 48 186 78 228 72
           C280 64 292 28 348 28
           C412 28 428 68 480 74
           C540 82 560 40 620 40
           C688 40 702 78 760 78
           C820 78 840 36 900 36
           C968 36 984 78 1040 78
           C1100 78 1120 44 1180 44
           C1248 44 1268 82 1320 82
           C1372 82 1396 58 1440 58
           V180 Z"
      />
      {/* Front snow clouds */}
      <path
        fill="#ffffff"
        d="M0 180V108
           C36 108 56 70 108 70
           C156 70 172 98 220 92
           C276 84 290 52 346 52
           C406 52 424 90 476 96
           C532 104 552 66 610 66
           C672 66 690 100 744 100
           C800 100 820 62 878 62
           C940 62 958 100 1012 100
           C1068 100 1090 70 1148 70
           C1210 70 1230 104 1284 104
           C1336 104 1368 82 1440 82
           V180 Z"
      />
      {/* Soft highlight puffs along the ridge */}
      <ellipse cx="120" cy="78" rx="46" ry="22" fill="#ffffff" opacity="0.9" />
      <ellipse cx="348" cy="62" rx="58" ry="26" fill="#ffffff" />
      <ellipse cx="620" cy="74" rx="52" ry="24" fill="#ffffff" />
      <ellipse cx="900" cy="70" rx="56" ry="26" fill="#ffffff" />
      <ellipse cx="1180" cy="78" rx="50" ry="22" fill="#ffffff" opacity="0.95" />
    </svg>
  );
}
