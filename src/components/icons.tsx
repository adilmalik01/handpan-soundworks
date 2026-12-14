type IconName =
  | "music"
  | "layers"
  | "target"
  | "shield"
  | "shieldCheck"
  | "bag"
  | "globe"
  | "search"
  | "user"
  | "users"
  | "cart"
  | "check"
  | "close"
  | "menu"
  | "arrow"
  | "factory"
  | "handshake";

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "music") {
    return (
      <svg {...common}>
        <path d="M9 18V6l10-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
      </svg>
    );
  }
  if (name === "layers") {
    return (
      <svg {...common}>
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 16 9 5 9-5" />
      </svg>
    );
  }
  if (name === "target") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6l-7-3Z" />
      </svg>
    );
  }
  if (name === "shieldCheck") {
    return (
      <svg {...common}>
        <path d="M12 3 5 6v6c0 4.2 2.8 7.2 7 9 4.2-1.8 7-4.8 7-9V6l-7-3Z" />
        <path d="m9 12 2.1 2.1L15.4 10" />
      </svg>
    );
  }
  if (name === "users") {
    return (
      <svg {...common}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 18.5c1.1-2.4 3-3.5 5.5-3.5s4.4 1.1 5.5 3.5" />
        <circle cx="16.5" cy="8.5" r="2.4" />
        <path d="M14.2 15.2c1.1-.6 2.4-.8 3.8-.5 1.5.4 2.6 1.4 3.3 2.8" />
      </svg>
    );
  }
  if (name === "factory") {
    return (
      <svg {...common}>
        <path d="M3 20V10l5 3V10l5 3V6h3v2h2v12H3Z" />
        <path d="M6 20v-3M10 20v-3M14 20v-3M18 20v-3" />
      </svg>
    );
  }
  if (name === "handshake") {
    return (
      <svg {...common}>
        <path d="M8 12.5 5.5 10l-2 2 4 4 2.5-2.5" />
        <path d="m11 15 2.8 2.8c.8.8 2.1.8 2.9 0l3.8-3.8c.6-.6.6-1.5 0-2.1l-1.5-1.5" />
        <path d="m10.5 10.5 2.2-2.2c.7-.7 1.8-.7 2.5 0L17 10l-3.2 3.2" />
        <path d="M4 8.5 7.5 5l2 2" />
        <path d="m18.5 10.5 1.8-1.8L18 6.4" />
      </svg>
    );
  }
  if (name === "bag") {
    return (
      <svg {...common}>
        <path d="M6 8h12l-1 12H7L6 8Z" />
        <path d="M9 8V7a3 3 0 0 1 6 0v1" />
      </svg>
    );
  }
  if (name === "globe") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9S14.5 18.2 12 21c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3Z" />
      </svg>
    );
  }
  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    );
  }
  if (name === "user") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 19.2c1.4-3 3.8-4.4 7-4.4s5.6 1.4 7 4.4" />
      </svg>
    );
  }
  if (name === "cart") {
    return (
      <svg {...common}>
        <path d="M6 7h15l-1.6 8.2H8.2L6 7Z" />
        <path d="M6 7 5 4H2" />
        <circle cx="9" cy="19" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="17" cy="19" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...common}>
        <path d="m5 12 5 5 9-10" />
      </svg>
    );
  }
  if (name === "close") {
    return (
      <svg {...common}>
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    );
  }
  if (name === "menu") {
    return (
      <svg {...common}>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
