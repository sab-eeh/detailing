import { Check, Copy, MessageSquare, Phone, Share } from "lucide-react";
import { useEffect, useState } from "react";
import { CLIENT } from "@/lib/brand";
import { TEL } from "../ui";
import { TextField } from "./fields";
import { quoteMessage, type QuoteErrors, type QuoteRequest } from "./request";
import { summaryRows } from "./Summary";
import type { QuotePhoto } from "./useQuote";

export function ReviewStep({
  request,
  photos,
  errors,
  update,
  onEdit,
}: {
  request: QuoteRequest;
  photos: QuotePhoto[];
  errors: QuoteErrors;
  update: (patch: Partial<QuoteRequest>) => void;
  onEdit: (step: number) => void;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <TextField
        name="name"
        label="Your name"
        value={request.name}
        onChange={(name) => update({ name })}
        error={errors.name}
        autoComplete="name"
        maxLength={60}
      />
      <dl className="border-b border-s-line">
        {summaryRows(request, photos.length).map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 border-t border-s-line py-3"
          >
            <dt className="text-base text-s-muted">{r.label}</dt>
            <dd className="row-start-2 font-medium break-words">{r.value || "None"}</dd>
            <dd className="col-start-2 row-span-2 row-start-1">
              <button
                type="button"
                onClick={() => onEdit(r.step)}
                className="r-link min-h-11 px-1 font-semibold"
              >
                Edit<span className="sr-only"> {r.label.toLowerCase()}</span>
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-base text-s-muted">
        This opens a text to {CLIENT.phone} with everything above. Your request is sent when you
        press send there.
        {photos.length > 0 &&
          " Browsers can't attach photos to a text for you, so add them in the message before sending."}
      </p>
    </div>
  );
}

/** Shown after the texting app was asked to open. It never claims the request arrived. */
export function SendHelp({
  request,
  photos,
  onResend,
}: {
  request: QuoteRequest;
  photos: QuotePhoto[];
  onResend: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const text = quoteMessage(request, photos.length);
  const files = photos.map((p) => p.file);

  useEffect(() => {
    setCanShare(files.length > 0 && Boolean(navigator.canShare?.({ files })));
    // The photo list can't change while this panel is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const share = () => navigator.share({ files, text }).catch(() => undefined);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <p>
        Your text should be open and filled in.{" "}
        {photos.length > 0 &&
          `Add your ${photos.length === 1 ? "photo" : `${photos.length} photos`} to it, then press send. `}
        We only get your request once you send it, and we'll reply by text with a quote.
      </p>
      <div className="rounded-[0.625rem] bg-s-card-2 p-5">
        <h4 className="text-lg font-semibold">Messages didn't open?</h4>
        <p className="mt-1 text-base text-s-muted">
          On a computer it often won't. Copy the message and text it to {CLIENT.phone}, or call us.
        </p>
        <pre
          tabIndex={0}
          aria-label="Your message"
          className="mt-4 max-h-60 overflow-auto rounded-md border border-s-line bg-white p-4 font-[inherit] text-base whitespace-pre-wrap"
        >
          {text}
        </pre>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="s-btn s-btn-solid max-sm:w-full">
            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            {copied ? "Message copied" : "Copy message"}
          </button>
          <button type="button" onClick={onResend} className="s-btn s-btn-line max-sm:w-full">
            <MessageSquare aria-hidden /> Open Messages again
          </button>
          {canShare && (
            <button type="button" onClick={share} className="s-btn s-btn-line max-sm:w-full">
              <Share aria-hidden /> Share with photos
            </button>
          )}
          <a href={TEL} className="s-btn s-btn-line max-sm:w-full">
            <Phone aria-hidden /> Call
          </a>
        </div>
        {canShare && (
          <p className="mt-3 text-base text-s-muted">
            To share with photos, pick your messaging app and enter {CLIENT.phone}.
          </p>
        )}
        <span role="status" className="sr-only">
          {copied && "Message copied"}
        </span>
      </div>
    </div>
  );
}
