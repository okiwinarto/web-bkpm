import type { SVGProps } from "react";

interface EmblemProps extends SVGProps<SVGSVGElement> {
  tone?: "olive" | "light";
}

/**
 * Emblem kompas-respirasi BKPM terinspirasi kompas 8-arah BWB,
 * memadukan geometri presisi dan aliran napas simetris.
 */
export function BkpmEmblem({
  tone = "olive",
  className = "h-12 w-12",
  ...props
}: EmblemProps) {
  const strokeColor = tone === "light" ? "#FFFFFF" : "#485542";
  const accentColor = tone === "light" ? "#DCE2D9" : "#B88A44";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <circle cx="60" cy="60" r="44" stroke={strokeColor} strokeWidth="1.1" />
      <path
        d="M60 12V32M60 88V108M12 60H32M88 60H108"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="square"
      />
      <path
        d="M26 26L41 41M79 79L94 94M94 26L79 41M41 79L26 94"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Simbol siluet paru-kompas berimbang */}
      <path
        d="M57 38V53C57 53 45 55 41 65C38 72 41 79 48 79C53 79 56 75 56 68V54"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M63 38V53C63 53 75 55 79 65C82 72 79 79 72 79C67 79 64 75 64 68V54"
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="36" r="2.2" fill={accentColor} />
    </svg>
  );
}

/**
 * Ilustrasi line-art botani paru untuk section Visi.
 */
export function BreathBotanicalIcon({
  className = "h-20 w-20",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M48 14V58"
        stroke="#485542"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M48 34C39 34 26 42 22 57C19 68 25 78 35 78C42 78 46 72 46 62"
        stroke="#485542"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M48 34C57 34 70 42 74 57C77 68 71 78 61 78C54 78 50 72 50 62"
        stroke="#485542"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M32 52C36 53 39 57 39 62M64 52C60 53 57 57 57 62"
        stroke="#485542"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M48 22C42 18 37 19 35 23C40 26 44 25 48 22ZM48 22C54 18 59 19 61 23C56 26 52 25 48 22Z"
        stroke="#B88A44"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Ilustrasi line-art stetoskop minimalis untuk section Budaya / Misi.
 */
export function StethoscopeLineIcon({
  className = "h-16 w-16",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M24 14V30C24 41 31 48 40 48C49 48 56 41 56 30V14"
        stroke="#485542"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path d="M20 14H28M52 14H60" stroke="#485542" strokeWidth="1.15" />
      <path
        d="M40 48V58C40 64 45 68 51 68C57 68 62 63 62 56V46"
        stroke="#485542"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="62" cy="40" r="6" stroke="#485542" strokeWidth="1.15" />
      <circle cx="62" cy="40" r="2" fill="#B88A44" />
    </svg>
  );
}

/**
 * Ilustrasi line-art daun-pena untuk blok Nilai Klinik (#485542).
 */
export function LeafQuillIcon({
  className = "h-16 w-16",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M16 64C22 44 38 22 64 14C60 36 46 54 24 58"
        stroke="#FFFFFF"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 66L54 24"
        stroke="#DCE2D9"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M36 42H48M44 34H54M29 50H41"
        stroke="#FFFFFF"
        strokeWidth="0.95"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
