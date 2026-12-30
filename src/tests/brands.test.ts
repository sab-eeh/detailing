import { existsSync } from "node:fs";
import { radiant } from "@/lib/brands/radiant";
import { refine } from "@/lib/brands/refine";

describe.each([radiant, refine])("$id brand", (b) => {
  it("ships every media file it references", () => {
    const img = (n: string) => (n.startsWith("/") ? n : `/images/${n}`);
    const files = [
      b.logo.sprite,
      b.favicon,
      b.instagram.avatar,
      b.seo.image,
      ...Object.values(b.hero.video),
      ...Object.values(b.hero.poster),
      ...b.reels.flatMap((r) => Object.values(b.reelFiles).map((p) => p.replace("<id>", r.id))),
      ...[...b.serviceImages.map(([, n]) => n), b.serviceImageFallback].flatMap((n) => [
        `${img(n)}.webp`,
        `${img(n)}-800.webp`,
      ]),
    ];
    expect(files.filter((f) => !existsSync(`public${f}`))).toEqual([]);
  });

  it("does not mention another brand", () => {
    const other = b.id === "radiant" ? /refine/i : /radiant/i;
    expect(JSON.stringify(b)).not.toMatch(other);
  });
});
