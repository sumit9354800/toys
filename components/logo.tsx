import Image from "next/image";

/** Full logo without its background, for the header. `className` sets the height. */
export function LogoWide({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo-wide.webp"
      alt="Toy Land Delhi"
      width={720}
      height={542}
      preload
      sizes="(min-width: 768px) 110px, 80px"
      className={`w-auto shrink-0 ${className}`}
    />
  );
}

/** Original square logo as a round badge. */
export function LogoBadge({ size }: { size: number }) {
  return <Image src="/logo.jpg" alt="" width={size} height={size} className="shrink-0 rounded-full" />;
}

/** Plane only. Stays readable at small sizes where the lettering would not. */
export function LogoMark({ size }: { size: number }) {
  return <Image src="/logo-mark.png" alt="" width={size} height={size} className="shrink-0 rounded-full" />;
}
