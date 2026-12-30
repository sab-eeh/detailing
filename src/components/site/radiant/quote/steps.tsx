import { Home, MapPin } from "lucide-react";
import { SERVICES } from "../content";
import { Choice, ChoiceGroup, fieldId, Label, TextField } from "./fields";
import { PhotoPicker } from "./PhotoPicker";
import { DAYS, LOCATIONS, VEHICLE_TYPES, type QuoteErrors, type QuoteRequest } from "./request";
import type { Quote } from "./useQuote";

interface StepProps {
  request: QuoteRequest;
  errors: QuoteErrors;
  update: (patch: Partial<QuoteRequest>) => void;
}

const toggle = <T,>(list: T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

const MAKES =
  "Acura Audi BMW Buick Cadillac Chevrolet Chrysler Dodge Ford Genesis GMC Honda Hyundai Infiniti Jeep Kia Lexus Lincoln Mazda Mercedes-Benz Mitsubishi Nissan Porsche Ram Subaru Tesla Toyota Volkswagen Volvo".split(
    " ",
  );

export function VehicleStep({ request: q, errors, update }: StepProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-[minmax(0,8rem)_repeat(2,minmax(0,1fr))] sm:gap-4">
        <TextField
          name="year"
          label="Year"
          value={q.year}
          onChange={(v) => update({ year: v.replace(/\D/g, "") })}
          error={errors.year}
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          placeholder="2021"
        />
        <TextField
          name="make"
          label="Make"
          value={q.make}
          onChange={(make) => update({ make })}
          error={errors.make}
          list="quote-makes"
          autoComplete="off"
          maxLength={40}
          placeholder="Honda"
        />
        <datalist id="quote-makes">
          {MAKES.map((m) => (
            <option key={m} value={m} />
          ))}
        </datalist>
        <TextField
          name="model"
          label="Model"
          value={q.model}
          onChange={(model) => update({ model })}
          error={errors.model}
          autoComplete="off"
          maxLength={60}
          placeholder="Accord"
        />
      </div>
      <ChoiceGroup
        name="type"
        legend="Type"
        optional
        className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 sm:grid-cols-[repeat(4,minmax(0,1fr))]"
      >
        {VEHICLE_TYPES.map((t) => (
          <Choice
            key={t}
            compact
            type="radio"
            name="type"
            title={t}
            checked={q.type === t}
            onChange={() => update({ type: t })}
          />
        ))}
      </ChoiceGroup>
    </div>
  );
}

export function ServicesStep({ request: q, errors, update }: StepProps) {
  return (
    <ChoiceGroup
      name="services"
      legend="Choose one or more"
      error={errors.services}
      className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))]"
    >
      {SERVICES.map((s, i) => (
        <Choice
          key={s.id}
          id={i === 0 ? fieldId("services") : undefined}
          type="checkbox"
          name="services"
          title={s.name}
          text={s.text}
          checked={q.services.includes(s.id)}
          onChange={() =>
            update({
              services: toggle(
                q.services.filter((x) => x !== "unsure"),
                s.id,
              ),
            })
          }
        />
      ))}
      <Choice
        type="checkbox"
        name="services"
        title="Not sure yet"
        text="Send photos and we'll recommend what it needs."
        checked={q.services.includes("unsure")}
        onChange={() => update({ services: q.services.includes("unsure") ? [] : ["unsure"] })}
      />
    </ChoiceGroup>
  );
}

const WHERE = {
  "Come to me": { text: "Home, work or apartment.", Icon: Home },
  "I'll drop it off": { text: "We'll text you where to bring it.", Icon: MapPin },
} as const;

export function LocationStep({ request: q, errors, update }: StepProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-7">
      <TextField
        name="zip"
        label="ZIP code"
        value={q.zip}
        onChange={(v) => update({ zip: v.replace(/\D/g, "") })}
        error={errors.zip}
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={5}
        placeholder="75038"
        className="max-w-[12rem]"
      />
      <ChoiceGroup
        name="location"
        legend="Where should we do the work?"
        error={errors.location}
        className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))]"
      >
        {LOCATIONS.map((l, i) => {
          const { text, Icon } = WHERE[l];
          return (
            <Choice
              key={l}
              id={i === 0 ? fieldId("location") : undefined}
              type="radio"
              name="location"
              title={l}
              text={text}
              icon={<Icon className="order-last ml-auto size-5 text-s-muted" aria-hidden />}
              checked={q.location === l}
              onChange={() => update({ location: l })}
            />
          );
        })}
      </ChoiceGroup>
    </div>
  );
}

export function PhotosStep({ request: q, update, quote }: StepProps & { quote: Quote }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-7">
      <PhotoPicker quote={quote} />
      <ChoiceGroup
        name="days"
        legend="Days that suit you"
        optional
        className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-2 sm:grid-cols-[repeat(7,minmax(0,1fr))]"
      >
        {DAYS.map((d) => (
          <Choice
            key={d}
            compact
            type="checkbox"
            name="days"
            title={d}
            checked={q.days.includes(d)}
            onChange={() =>
              update({ days: DAYS.filter((x) => toggle(q.days, d as string).includes(x)) })
            }
          />
        ))}
      </ChoiceGroup>
      <div>
        <label htmlFor={fieldId("notes")} className="mb-2 block">
          <Label optional>Anything we should know?</Label>
        </label>
        <textarea
          id={fieldId("notes")}
          name="notes"
          rows={3}
          maxLength={400}
          value={q.notes}
          onChange={(e) => update({ notes: e.target.value })}
          placeholder="Pet hair, stains, scratches, gate code..."
          className="radiant-field block resize-y"
        />
      </div>
    </div>
  );
}
