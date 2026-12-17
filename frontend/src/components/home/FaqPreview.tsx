import { SectionHeader } from "@/components/ui/section";
import { WhatsAppButton } from "@/components/ui/actions";
import { whatsappMessages } from "@/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Homepage FAQ — copy from the digital-marketing brief (ShriGrandFarmStay.pdf).
 * Each question is an H3 with its answer visible, as specified there.
 *
 * Exported so index.tsx's head() builds the FAQPage schema from the exact same
 * list this component renders — keep them in sync.
 */
export const homeFaqItems = [
  {
    id: "location",
    question: "Where is Shri Grand Farm Stay located?",
    answer:
      "Shri Grand Farm Stay is located in Vempally, Mancherial, Telangana, near the Vempally Municipality Office.",
  },
  {
    id: "private-property",
    question: "Is Shri Grand Farm Stay a private property?",
    answer:
      "Yes. Your confirmed booking is for your group, without unrelated bookings sharing the property.",
  },
  {
    id: "facilities",
    question: "What facilities are available at the farmhouse?",
    answer:
      "The property features a swimming pool, open lawn, air-conditioned bedrooms, party hall, garden, dining area and campfire space.",
  },
  {
    id: "celebrations",
    question: "Can I book the property for birthdays and wedding functions?",
    answer:
      "Yes. You can enquire about birthdays, wedding functions, pre-wedding events and other private celebrations.",
  },
  {
    id: "pricing",
    question: "Are package prices available online?",
    answer: "Prices are shared on request based on your dates, group size and occasion.",
  },
  {
    id: "advance",
    question: "How much advance payment is required?",
    answer: "A 25% advance is required to confirm your booking. Payment can be made online or offline.",
  },
];

export function FaqPreview() {
  return (
    <section className="section-y">
      <div className="shell max-w-3xl">
        <SectionHeader title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mt-10">
          {homeFaqItems.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger headingLevel={5} className="py-5 text-[1.15rem] leading-snug sm:text-[1.25rem]">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-[1.02rem] leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10">
          <WhatsAppButton
            label="Have another question? Chat on WhatsApp"
            message={whatsappMessages.general}
            context="home_faq"
          />
        </div>
      </div>
    </section>
  );
}
