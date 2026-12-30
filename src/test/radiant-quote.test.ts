import { describe, expect, it } from "vitest";
import {
  checkPhotos,
  EMPTY_QUOTE,
  firstIncompleteStep,
  MAX_PHOTOS,
  quoteMessage,
  smsHref,
  validateStep,
  type QuoteRequest,
} from "@/components/site/radiant/quote/request";

const now = new Date("2026-12-30T12:00:00Z");
const full: QuoteRequest = {
  year: "2021",
  make: "Honda",
  model: " Accord ",
  type: "Car",
  services: ["interior", "ceramic"],
  zip: "75038",
  location: "Come to me",
  days: [],
  notes: "",
  name: " Ana ",
};
const file = (name: string, type: string, size = 10) => {
  const f = new File(["x"], name, { type });
  Object.defineProperty(f, "size", { value: size });
  return f;
};

describe("Radiant Rides quote message", () => {
  it("lists every answer and omits empty optional ones", () => {
    const m = quoteMessage(full);
    expect(m).toContain("Name: Ana\n");
    expect(m).toContain("Vehicle: 2021 Honda Accord (Car)");
    expect(m).toContain("Service: Interior detail, Ceramic coating");
    expect(m).toContain("ZIP: 75038");
    expect(m).toContain("Where: Come to me");
    expect(m).not.toMatch(/Notes:|Preferred days:/);
    expect(m).toContain("I can send photos if you need them.");
  });

  it("mentions days, notes and the number of photos when given", () => {
    const m = quoteMessage({ ...full, days: ["Sat", "Sun"], notes: "Dog hair" }, 2);
    expect(m).toContain("Preferred days: Sat, Sun");
    expect(m).toContain("Notes: Dog hair");
    expect(m).toContain("I'm adding 2 photos");
  });

  it("escapes characters that would cut the message short", () => {
    const href = smsHref(quoteMessage({ ...full, notes: "dog hair & mud #2" }));
    expect(href.startsWith("sms:+14696554407?&body=")).toBe(true);
    expect(href.split("body=")[1]).not.toMatch(/[&#\s]/);
    expect(decodeURIComponent(href.split("body=")[1])).toContain("dog hair & mud #2");
  });
});

describe("Radiant Rides quote validation", () => {
  it("finds the first step that still needs an answer", () => {
    expect(firstIncompleteStep(EMPTY_QUOTE, now)).toBe(0);
    expect(firstIncompleteStep({ ...full, services: [] }, now)).toBe(1);
    expect(firstIncompleteStep({ ...full, zip: "750" }, now)).toBe(2);
    expect(firstIncompleteStep({ ...full, name: " " }, now)).toBe(4);
    expect(firstIncompleteStep(full, now)).toBe(-1);
  });

  it("accepts next year's models but not later ones", () => {
    expect(validateStep(0, { ...full, year: "2027" }, now)).toEqual({});
    expect(validateStep(0, { ...full, year: "2028" }, now).year).toContain("2027");
    expect(validateStep(0, { ...full, year: "21" }, now).year).toBeDefined();
  });

  it("keeps photos and explains every rejected file", () => {
    const r = checkPhotos(
      [
        file("a.jpg", "image/jpeg"),
        file("IMG_1.HEIC", ""),
        file("cv.pdf", "application/pdf"),
        file("big.png", "image/png", 16 * 1024 * 1024),
      ],
      0,
    );
    expect(r.accepted.map((f) => f.name)).toEqual(["a.jpg", "IMG_1.HEIC"]);
    expect(r.problems).toEqual(["cv.pdf isn't a photo.", "big.png is larger than 15 MB."]);
    expect(checkPhotos([file("a.jpg", "image/jpeg")], MAX_PHOTOS).accepted).toEqual([]);
  });
});
