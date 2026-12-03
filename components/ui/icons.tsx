import { useId, type SVGProps } from "react";

const RAIOS =
  "M30.75 15.05L32 2L33.25 15.05Z M37.56 15.94L41.18 9.83L39.43 16.71Z M43.11 19.13L53.21 10.79L44.87 20.89Z M47.29 24.57L54.17 22.82L48.06 26.44Z M48.95 30.75L62 32L48.95 33.25Z M48.06 37.56L54.17 41.18L47.29 39.43Z M44.87 43.11L53.21 53.21L43.11 44.87Z M39.43 47.29L41.18 54.17L37.56 48.06Z M33.25 48.95L32 62L30.75 48.95Z M26.44 48.06L22.82 54.17L24.57 47.29Z M20.89 44.87L10.79 53.21L19.13 43.11Z M16.71 39.43L9.83 41.18L15.94 37.56Z M15.05 33.25L2 32L15.05 30.75Z M15.94 26.44L9.83 22.82L16.71 24.57Z M19.13 20.89L10.79 10.79L20.89 19.13Z M24.57 16.71L22.82 9.83L26.44 15.94Z";

/** O sol da logo, em SVG com gradiente metálico. */
export function SunMark({
  monochrome,
  ...props
}: SVGProps<SVGSVGElement> & { monochrome?: string }) {
  const id = useId().replace(/:/g, "");
  const fillRaios = monochrome ?? `url(#g-${id})`;
  const fillBola = monochrome ?? `url(#b-${id})`;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" {...props}>
      {!monochrome && (
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9C7A2E" />
            <stop offset=".35" stopColor="#E8CC7A" />
            <stop offset=".55" stopColor="#C9A24B" />
            <stop offset=".75" stopColor="#F5E3A8" />
            <stop offset="1" stopColor="#9C7A2E" />
          </linearGradient>
          <radialGradient id={`b-${id}`} cx=".38" cy=".34" r=".7">
            <stop offset="0" stopColor="#FFF3C4" />
            <stop offset=".45" stopColor="#E8CC7A" />
            <stop offset="1" stopColor="#9C7A2E" />
          </radialGradient>
        </defs>
      )}
      <path fill={fillRaios} d={RAIOS} />
      <circle cx="32" cy="32" r="12.5" fill={fillBola} />
    </svg>
  );
}

/** Coruja em traço fino — selo do Corujão. */
export function OwlIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6 4.5 8.2 6.6a6.4 6.4 0 0 1 7.6 0L18 4.5v8.2c0 4-2.7 7.3-6 7.3s-6-3.3-6-7.3Z" />
      <circle cx="9.4" cy="10.4" r="1.9" />
      <circle cx="14.6" cy="10.4" r="1.9" />
      <path d="m11.2 12.9.8 1.1.8-1.1" />
      <path d="M9 17.2c1.8 1 4.2 1 6 0" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42a9.36 9.36 0 0 1 6.66 2.76 9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.43 9.42m8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.71 12.08c0 2 .52 3.95 1.52 5.66L.62 23.62l6.01-1.58a11.32 11.32 0 0 0 5.42 1.38h.01c6.25 0 11.33-5.08 11.34-11.33a11.27 11.27 0 0 0-3.33-8.02" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </svg>
  );
}

/** Selo de verificado em traço fino. */
export function VerifiedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2.8 14.1 4.4l2.6-.2.9 2.5 2.3 1.3-.6 2.6 1.3 2.3-1.8 1.9-.1 2.6-2.6.6-1.4 2.2-2.5-.8-2.5.8-1.4-2.2-2.6-.6-.1-2.6-1.8-1.9 1.3-2.3-.6-2.6 2.3-1.3.9-2.5 2.6.2Z" />
      <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
    </svg>
  );
}
