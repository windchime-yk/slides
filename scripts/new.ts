import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, SLIDES_DIR } from "./lib.ts";

const [slug, title] = process.argv.slice(2);
if (!slug || !title) {
  console.error('使い方: pnpm new <slug> "<スライドタイトル>"');
  process.exit(1);
}
if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error("slugはURLになるため、英小文字・数字・ハイフンのみにしてください");
  process.exit(1);
}
const deckDir = join(SLIDES_DIR, slug);
if (existsSync(deckDir)) {
  console.error(`slides/${slug} は既に存在します`);
  process.exit(1);
}

// titleは二重引用符スカラー内に入るので、YAMLとして壊れないよう " と \ をエスケープする
const yamlTitle = title.replaceAll("\\", "\\\\").replaceAll('"', '\\"');
// toISOString()はUTCなので日本時間の午前中に前日になる。sv-SEロケールはローカル日付をYYYY-MM-DDで返す
const today = new Date().toLocaleDateString("sv-SE");
const markdown = readFileSync(join(ROOT, "templates/slides.md"), "utf-8")
  .replaceAll('"{{title}}"', `"${yamlTitle}"`)
  .replaceAll("{{title}}", title)
  .replaceAll("{{slug}}", slug)
  .replaceAll("{{date}}", today);

mkdirSync(join(deckDir, "public"), { recursive: true });
writeFileSync(join(deckDir, "slides.md"), markdown, "utf-8");

console.log(`✔ slides/${slug}/slides.md を作成しました

次にやること:
  pnpm dev ${slug}     # 編集。headmatterの date / event も埋める
  pnpm ogp ${slug}     # 1枚目ができたらOGP画像を生成してコミット`);
