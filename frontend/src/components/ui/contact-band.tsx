import { site } from "@/config/site";
import { ActionLink, WhatsAppButton } from "@/components/ui/actions";

/**
 * Closing conversion band — same look as `CtaBand` (forest-deep, centred, gold
 * booking button + WhatsApp), with a configurable heading level.
 */
export function ContactBand({
  as: Heading = "h2",
  title,
  body,
  whatsappMessage,
  context,
}: {
  as?: "h2" | "h3" | undefined;
  title: string;
  body: string;
  whatsappMessage: string;
  context: string;
}) {
  return (
    <section className="section-y bg-forest-deep text-primary-foreground">
      <div className="shell text-center">
        <Heading className="display-xl mx-auto max-w-3xl text-balance">{title}</Heading>
        <p className="mx-auto mt-6 max-w-xl text-[0.98rem] leading-relaxed text-primary-foreground/75">
          {body}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <h6 className="m-0 font-sans">
            <ActionLink to="/booking" variant="gold">
              Book your stay
            </ActionLink>
          </h6>
          <h6 className="m-0 font-sans">
            <WhatsAppButton variant="ghostLight" message={whatsappMessage} context={context} />
          </h6>
        </div>
        <div className="mt-8 space-y-1 text-sm text-primary-foreground/75">
          {(
            [
              ["Location", `${site.location.village}, ${site.location.city}, ${site.location.state}`],
              ["Phone", site.contact.phoneDisplay],
              ["Email", site.contact.email],
            ] as [string, string][]
          ).map(([label, value]) => (
            <h6 key={label} className="m-0 font-sans text-sm font-normal normal-case tracking-normal">
              <span className="font-semibold text-primary-foreground">{label}:</span> {value}
            </h6>
          ))}
        </div>
      </div>
    </section>
  );
}
