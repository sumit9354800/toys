type IconProps = { "aria-hidden"?: boolean | "true"; size?: number; className?: string };

/** Speech bubble with a phone handset, used beside WhatsApp actions. */
export function WhatsAppIcon({ size = 20, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3.6 20.4l1.2-4.1A8.7 8.7 0 1 1 8 19.3l-4.4 1.1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 7.6c.4-.3.8-.2 1 .2l.7 1.5c.1.3.1.6-.1.8l-.6.7c.5 1.1 1.5 2 2.7 2.6l.8-.7c.2-.2.5-.2.8-.1l1.4.7c.4.2.5.6.3 1-.5 1-1.5 1.4-2.6 1.1-2.7-.7-4.8-2.7-5.5-5.3-.2-.9.3-2 1.1-2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
