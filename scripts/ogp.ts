import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getDeckFromArgs, slidev } from "./lib.ts";

// 1枚目をPNGで書き出し、public/og-image.png として置く(コミットする前提)。
// seoMeta.ogImage: auto はog:imageが相対パスになりSNSのクローラーが読めないため使わない
const deck = getDeckFromArgs("pnpm ogp <slug>");
const tmp = mkdtempSync(join(tmpdir(), "slides-ogp-"));
try {
  slidev(["export", deck.entry, "--format", "png", "--range", "1", "--per-slide", "--output", tmp]);
  const png = readdirSync(tmp).find((file) => file.endsWith(".png"));
  if (!png) throw new Error("PNGが書き出されませんでした");
  const publicDir = join(deck.entry, "../public");
  mkdirSync(publicDir, { recursive: true });
  copyFileSync(join(tmp, png), join(publicDir, "og-image.png"));
  console.log(`✔ slides/${deck.slug}/public/og-image.png を生成しました`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
