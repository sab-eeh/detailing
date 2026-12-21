import { BookFlow } from "../booking/BookFlow";
import { FadeUp, TextReveal } from "../anim";

/** Full booking flow inline, so visitors can book without leaving the home page. */
export function BookSection() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="scroll-mt-24 px-3 py-24 sm:px-6 sm:py-32"
    >
      <header className="mx-auto max-w-4xl px-2 text-center">
        <FadeUp>
          <p className="s-eyebrow">Online booking</p>
        </FadeUp>
        <div id="booking-title">
          <TextReveal
            text="Book your detail in under 2 minutes."
            className="display mt-5 text-[clamp(1.6rem,3vw,2.6rem)]"
          />
        </div>
        <FadeUp delay={0.15}>
          <p className="mt-5 text-base text-s-muted sm:text-lg">
            Pick your vehicle, services and a time. No payment needed to book.
          </p>
        </FadeUp>
      </header>
      <FadeUp delay={0.2} className="mx-auto mt-10 max-w-7xl sm:mt-12">
        <BookFlow embedded />
      </FadeUp>
    </section>
  );
}
