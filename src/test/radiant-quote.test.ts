import { describe, expect, it } from "vitest";
import { quoteMessage, smsHref } from "@/components/site/radiant/quote";

const base = {
  name: " Ana ",
  vehicle: "2021 Honda Accord",
  zip: "75038",
  service: "Interior detail",
  location: "Come to me",
  notes: "",
};

describe("Radiant Rides quote text", () => {
  it("includes what the business asks for and omits empty notes", () => {
    const m = quoteMessage(base);
    expect(m).toContain("Name: Ana\n");
    expect(m).toContain("Vehicle: 2021 Honda Accord");
    expect(m).toContain("ZIP: 75038");
    expect(m).not.toContain("Notes:");
  });

  it("escapes characters that would cut the message short", () => {
    const href = smsHref(quoteMessage({ ...base, notes: "dog hair & mud #2" }));
    expect(href.startsWith("sms:+14696554407?&body=")).toBe(true);
    expect(href.split("body=")[1]).not.toMatch(/[&#\s]/);
    expect(decodeURIComponent(href.split("body=")[1])).toContain("dog hair & mud #2");
  });
});
