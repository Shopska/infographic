interface IconProps {
  size?: number;
  className?: string;
}

/** Rounded "package" icon with a small Ukraine flag badge — block A (producers supplying goods). */
export function PackageUaIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <path d="M28 6 L50 16 V40 L28 50 L6 40 V16 Z" fill="#D9A066" stroke="#A9743F" strokeWidth="1.5" />
      <path d="M28 6 L50 16 L28 26 L6 16 Z" fill="#E8B989" />
      <path d="M28 26 V50" stroke="#A9743F" strokeWidth="1.5" />
      <g transform="translate(34,2)">
        <rect width="18" height="13" rx="2" fill="#FFD500" />
        <rect width="18" height="6.5" rx="2" fill="#0057B7" />
      </g>
    </svg>
  );
}

/** Rounded "gift box" icon with a small Romania flag badge — block B (Romania expansion). */
export function GiftRoIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <rect x="8" y="20" width="40" height="28" rx="2" fill="#5B8DEF" />
      <rect x="8" y="20" width="40" height="9" fill="#3E6FD9" />
      <rect x="25" y="20" width="6" height="28" fill="#3E6FD9" />
      <path d="M28 20 C20 20 16 12 22 9 C26 7 28 14 28 20 Z" fill="#5B8DEF" />
      <path d="M28 20 C36 20 40 12 34 9 C30 7 28 14 28 20 Z" fill="#5B8DEF" />
      <g transform="translate(34,2)">
        <rect width="6" height="13" fill="#002B7F" />
        <rect x="6" width="6" height="13" fill="#FCD116" />
        <rect x="12" width="6" height="13" fill="#CE1126" />
      </g>
    </svg>
  );
}

/** Standalone Ukraine flag badge — block C (Ukrainian share of assortment). */
export function UaFlagIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <rect x="4" y="14" width="48" height="28" rx="4" fill="#FFD500" />
      <path d="M4 18a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v10H4Z" fill="#0057B7" />
    </svg>
  );
}

/** Person silhouette — block D (employees). */
export function PersonIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <circle cx="28" cy="18" r="11" fill="#3E8EF7" />
      <path d="M8 50c0-12 9-19 20-19s20 7 20 19" fill="#3E8EF7" />
    </svg>
  );
}

/** Red wallet over a white bubble (same bubble device as the logo) — charity headline stats. */
export function WalletIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <circle cx="22" cy="32" r="18" fill="#FFFFFF" />
      <rect x="14" y="16" width="32" height="24" rx="4" fill="#FF0000" />
      <path d="M14 24h28a4 4 0 0 1 4 4v2H14Z" fill="#FF0000" />
      <circle cx="38" cy="32" r="3" fill="#FFFFFF" />
    </svg>
  );
}

/** Storefront — key figures (store count). */
export function StoreIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <path d="M8 14h40l4 12a6 6 0 0 1-10 4 6 6 0 0 1-10 4 6 6 0 0 1-10-4 6 6 0 0 1-10-4Z" fill="#FFD500" stroke="#A9743F" strokeWidth="1.5" />
      <rect x="10" y="26" width="36" height="22" fill="#E8B989" />
      <rect x="22" y="32" width="12" height="16" fill="#A9743F" />
    </svg>
  );
}

/** Calendar with a star — key figures (years on market). */
export function CalendarIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <rect x="8" y="10" width="40" height="38" rx="4" fill="#5B8DEF" />
      <rect x="8" y="10" width="40" height="11" rx="4" fill="#3E6FD9" />
      <rect x="16" y="6" width="4" height="10" rx="2" fill="#3E6FD9" />
      <rect x="36" y="6" width="4" height="10" rx="2" fill="#3E6FD9" />
      <path d="M28 27 L31 33 L37 34 L32.5 38.5 L33.5 45 L28 42 L22.5 45 L23.5 38.5 L19 34 L25 33 Z" fill="#FFD500" />
    </svg>
  );
}

/** Price tag — key figures (SKU / assortment count). */
export function TagIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <path d="M8 8h20l20 20-20 20L8 28Z" fill="#FF0000" />
      <circle cx="18" cy="18" r="4" fill="#FFFFFF" />
    </svg>
  );
}

/** Two overlapping people — key figures (customers), distinct from the single-person employees icon. */
export function PeopleIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <circle cx="20" cy="18" r="9" fill="#5B8DEF" />
      <path d="M4 48c0-10 7-16 16-16s16 6 16 16" fill="#5B8DEF" />
      <circle cx="36" cy="18" r="9" fill="#3E8EF7" />
      <path d="M20 48c0-10 7-16 16-16s16 6 16 16" fill="#3E8EF7" />
    </svg>
  );
}

/** Stack of coins — financial (revenue). */
export function CoinsIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <ellipse cx="28" cy="40" rx="20" ry="8" fill="#FFD500" stroke="#A9743F" strokeWidth="1.5" />
      <ellipse cx="28" cy="32" rx="20" ry="8" fill="#FFE657" stroke="#A9743F" strokeWidth="1.5" />
      <ellipse cx="28" cy="24" rx="20" ry="8" fill="#FFD500" stroke="#A9743F" strokeWidth="1.5" />
      <ellipse cx="28" cy="16" rx="20" ry="8" fill="#FFE657" stroke="#A9743F" strokeWidth="1.5" />
    </svg>
  );
}

/** Upward bar chart — financial (net profit). */
export function ChartUpIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <rect x="8" y="32" width="9" height="16" fill="#3E8EF7" />
      <rect x="23" y="22" width="9" height="26" fill="#5B8DEF" />
      <rect x="38" y="10" width="9" height="38" fill="#FF0000" />
      <path d="M8 26 L20 14 L30 20 L46 6" fill="none" stroke="#000000" strokeWidth="2.5" />
      <path d="M40 6 L46 6 L46 12" fill="none" stroke="#000000" strokeWidth="2.5" />
    </svg>
  );
}

/** Bank / classical building — financial (taxes paid). */
export function BankIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <path d="M28 6 L50 18 H6 Z" fill="#5B8DEF" />
      <rect x="10" y="20" width="6" height="22" fill="#3E6FD9" />
      <rect x="22" y="20" width="6" height="22" fill="#3E6FD9" />
      <rect x="34" y="20" width="6" height="22" fill="#3E6FD9" />
      <rect x="6" y="44" width="44" height="6" fill="#5B8DEF" />
    </svg>
  );
}

/** Target with an arrow — financial (investment). */
export function TargetIcon({ size = 56, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className={className}>
      <circle cx="26" cy="30" r="18" fill="#FF0000" />
      <circle cx="26" cy="30" r="12" fill="#FFFFFF" />
      <circle cx="26" cy="30" r="6" fill="#FF0000" />
      <path d="M36 8 L50 8 L50 22 L42 22 L30 34 L24 28 Z" fill="#000000" />
    </svg>
  );
}
