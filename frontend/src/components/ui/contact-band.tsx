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
          <ActionLink to="/booking" variant="gold">
            Book your stay
          </ActionLink>
          <WhatsAppButton variant="ghostLight" message={whatsappMessage} context={context} />
        </div>
      </div>
    </section>
  );
}
