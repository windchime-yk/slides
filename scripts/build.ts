import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderIndexPage } from "./index-page.ts";
import { getDecks, ROOT, slidev } from "./lib.ts";

const DIST = join(ROOT, "dist");

rmSync(DIST, { recursive: true, force: true });

const decks = getDecks();
// デッキごとに--baseが違うため`slidev build a.md b.md`でまとめられず、1つずつビルドする
for (const deck of decks) {
  console.log(`\n▶ ${deck.slug}`);
  if (!existsSync(join(deck.entry, "../public/og-image.png"))) {
    console.warn(
      `⚠ slides/${deck.slug}/public/og-image.png がありません。\`pnpm ogp ${deck.slug}\` で生成してください`,
    );
  }
  // --outはデッキのディレクトリ基準で解決されるので絶対パスで渡す
  slidev(["build", deck.entry, "--base", `/${deck.slug}/`, "--out", join(DIST, deck.slug)]);
}

mkdirSync(DIST, { recursive: true });
writeFileSync(join(DIST, "index.html"), renderIndexPage(decks), "utf-8");
console.log(`\n✔ ${decks.length}件のデッキと一覧ページを dist/ に出力しました`);
