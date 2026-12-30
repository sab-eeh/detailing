import { ArrowLeft, Check, MessageSquare } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading, WRAP } from "../ui";
import { fieldId } from "./fields";
import {
  firstIncompleteStep,
  LAST_STEP,
  QUOTE_STEPS,
  quoteMessage,
  smsHref,
  validateStep,
  type QuoteErrors,
  type QuoteRequest,
} from "./request";
import { ReviewStep, SendHelp } from "./ReviewStep";
import { LocationStep, PhotosStep, ServicesStep, VehicleStep } from "./steps";
import { Summary } from "./Summary";
import type { Quote } from "./useQuote";

export function QuoteFlow({ quote }: { quote: Quote }) {
  const { request, photos } = quote;
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [opened, setOpened] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const update = (patch: Partial<QuoteRequest>) => {
    quote.update(patch);
    setErrors((e) => {
      const next = { ...e };
      for (const k of Object.keys(patch)) delete next[k as keyof QuoteRequest];
      return next;
    });
  };

  const goTo = (to: number) => {
    moved.current = true;
    setErrors({});
    setOpened(false);
    setStep(to);
  };

  const showErrors = (at: number, found: QuoteErrors) => {
    if (at !== step) goTo(at);
    setErrors(found);
    const first = Object.keys(found)[0];
    // Wait for the step (and its fields) to be on screen.
    setTimeout(() => document.getElementById(fieldId(first))?.focus(), at === step ? 0 : 350);
  };

  const openMessages = () => {
    window.location.href = smsHref(quoteMessage(request, photos.length));
  };

  const next = (e: FormEvent) => {
    e.preventDefault();
    if (step < LAST_STEP) {
      const found = validateStep(step, request);
      return Object.keys(found).length ? showErrors(step, found) : goTo(step + 1);
    }
    const missing = firstIncompleteStep(request);
    if (missing >= 0) return showErrors(missing, validateStep(missing, request));
    moved.current = true;
    setOpened(true);
    openMessages();
  };

  const stepProps = { request, errors, update };
  const current = QUOTE_STEPS[step];

  return (
    <section id="quote" className="bg-s-card-2 py-20 sm:py-24 lg:py-32">
      {/* Older links pointed at #book. */}
      <span id="book" className="block scroll-mt-20" />
      <MotionConfig reducedMotion="user">
        <div className={WRAP}>
          <SectionHeading lead="Five short steps, about two minutes. We'll text you back with a price for your vehicle.">
            Get your quote
          </SectionHeading>
          <div
            ref={panel}
            className="mt-10 grid scroll-mt-24 grid-cols-[minmax(0,1fr)] overflow-clip rounded-xl bg-s-bg max-sm:-mx-5 max-sm:rounded-none lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"
          >
            <form
              onSubmit={next}
              noValidate
              aria-label="Quote request"
              className="flex min-w-0 flex-col p-5 sm:p-9 lg:min-h-[41rem] lg:p-11"
            >
              <Progress step={step} request={request} onGo={goTo} />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={opened ? "sent" : current.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.18 }}
                  className="mt-8 grow"
                >
                  <StepTitle panel={panel} moved={moved}>
                    {opened ? "Now press send in Messages" : current.title}
                  </StepTitle>
                  {opened ? (
                    <SendHelp request={request} photos={photos} onResend={openMessages} />
                  ) : (
                    <>
                      {current.id === "vehicle" && <VehicleStep {...stepProps} />}
                      {current.id === "services" && <ServicesStep {...stepProps} />}
                      {current.id === "location" && <LocationStep {...stepProps} />}
                      {current.id === "photos" && <PhotosStep {...stepProps} quote={quote} />}
                      {current.id === "review" && (
                        <ReviewStep {...stepProps} photos={photos} onEdit={goTo} />
                      )}
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
              <div
                className={cn(
                  "mt-9 flex items-center justify-between gap-3",
                  // The last button is long: give each its own row on phones.
                  step === LAST_STEP && "max-sm:flex-col-reverse max-sm:items-stretch",
                )}
              >
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => goTo(opened ? step : step - 1)}
                    className="s-btn s-btn-line !px-5"
                  >
                    <ArrowLeft aria-hidden /> {opened ? "Edit request" : "Previous"}
                  </button>
                ) : (
                  <span className="text-base text-s-muted">
                    <span className="text-[#b3261e]" aria-hidden>
                      *
                    </span>{" "}
                    Required
                  </span>
                )}
                {!opened && (
                  <button type="submit" className="s-btn s-btn-brand !px-5 sm:!px-8">
                    {step === LAST_STEP && <MessageSquare aria-hidden />}
                    {step === LAST_STEP ? "Send quote request" : "Continue"}
                  </button>
                )}
              </div>
            </form>
            <aside aria-label="Your request" className="radiant-dark hidden p-9 lg:block">
              <h3 className="mb-6 text-2xl">Your request</h3>
              <Summary request={request} photos={photos} />
            </aside>
            {step > 0 && step < LAST_STEP && (
              <details className="radiant-dark group px-5 sm:px-9 lg:hidden">
                <summary className="flex min-h-14 cursor-pointer items-center font-semibold">
                  <span className="group-open:hidden">Show your request so far</span>
                  <span className="hidden group-open:inline">Hide your request</span>
                </summary>
                <div className="pb-6">
                  <Summary request={request} photos={photos} />
                </div>
              </details>
            )}
          </div>
        </div>
      </MotionConfig>
    </section>
  );
}

/**
 * Mounts once the previous step has animated away, so this is the moment to bring the
 * new step into view and hand focus to it.
 */
function StepTitle({
  panel,
  moved,
  children,
}: {
  panel: RefObject<HTMLDivElement | null>;
  moved: RefObject<boolean>;
  children: ReactNode;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!moved.current) return;
    ref.current?.focus({ preventScroll: true });
    const top = panel.current?.getBoundingClientRect().top ?? 0;
    if (top < 80 || top > window.innerHeight * 0.5)
      panel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [panel, moved]);
  return (
    <h3 ref={ref} tabIndex={-1} className="r-display mb-6 text-[clamp(1.5rem,2.6vw,2.1rem)]">
      {children}
    </h3>
  );
}

function Progress({
  step,
  request,
  onGo,
}: {
  step: number;
  request: QuoteRequest;
  onGo: (step: number) => void;
}) {
  const incomplete = firstIncompleteStep(request);
  // Any step is reachable once everything before it is answered.
  const reachable = incomplete < 0 ? LAST_STEP : incomplete;
  return (
    <nav aria-label="Quote steps">
      <p className="mb-3 font-medium sm:hidden">
        Step {step + 1} of {QUOTE_STEPS.length}
        <span className="text-s-muted">, {QUOTE_STEPS[step].label.toLowerCase()}</span>
      </p>
      <ol className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-1.5 sm:gap-2.5">
        {QUOTE_STEPS.map((s, i) => {
          const done = i < step;
          return (
            <li key={s.id}>
              <button
                type="button"
                disabled={i > reachable && i !== step}
                aria-current={i === step ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.label}${done ? ", done" : ""}`}
                onClick={() => i !== step && onGo(i)}
                className={cn(
                  "block w-full border-t-4 py-3 text-left transition-colors duration-300 disabled:cursor-default sm:pb-1",
                  i <= step ? "border-s-brand" : "border-[rgb(11_13_16/0.14)]",
                  i === step ? "text-s-ink" : "text-s-muted enabled:hover:text-s-ink",
                )}
              >
                <span className="flex items-center gap-1.5 text-[0.95rem] font-semibold max-sm:sr-only">
                  {s.label}
                  {done && <Check className="size-4" aria-hidden />}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
