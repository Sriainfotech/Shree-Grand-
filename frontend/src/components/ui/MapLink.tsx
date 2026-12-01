import { site } from "@/config/site";

/** Opens the farm's exact Google Maps listing in a new tab. */
export function MapLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string | undefined;
}) {
  return (
    <a href={site.location.mapUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
