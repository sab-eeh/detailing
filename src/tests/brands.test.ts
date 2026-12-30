import { existsSync } from "node:fs";
import { nissi } from "@/lib/brands/nissi";
import { radiant } from "@/lib/brands/radiant";
import { refine } from "@/lib/brands/refine";

describe.each([radiant, refine, nissi])("$id brand", (b) => {
  it("ships every media file it references", () => {
    const img = (n: string) => (n.startsWith("/") ? n : `/images/${n}`);
    const files = [
      b.logo.sprite,
      b.favicon,
      b.instagram.avatar,
      b.seo.image,
      ...Object.values(b.hero.video),
      ...Object.values(b.hero.poster),
      ...(b.foam
        ? [
            b.foam.hand,
            ...[b.foam.clean, b.foam.foamed].flatMap((n) => [`${n}.webp`, `${n}-1200.webp`]),
          ]
        : []),
      ...b.reels.flatMap((r) => Object.values(b.reelFiles).map((p) => p.replace("<id>", r.id))),
      ...[...b.serviceImages.map(([, n]) => n), b.serviceImageFallback].flatMap((n) => [
        `${img(n)}.webp`,
        `${img(n)}-800.webp`,
      ]),
    ];
    expect(files.filter((f) => !existsSync(`public${f}`))).toEqual([]);
  });

  it("does not mention another brand", () => {
    for (const other of ["radiant", "refine", "nissi"].filter((id) => id !== b.id))
      expect(JSON.stringify(b).toLowerCase()).not.toContain(other);
  });
});
