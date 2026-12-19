import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";

export const ROOT = resolve(import.meta.dirname, "..");
export const SLIDES_DIR = join(ROOT, "slides");
export const SITE_URL = "https://slides.whyk.dev";

export type Deck = {
  slug: string;
  /** slides.md の絶対パス */
  entry: string;
  title: string;
  info?: string;
  /** 登壇日。headmatterの独自フィールド(YYYY-MM-DD) */
  date?: string;
  /** 登壇したイベント名。headmatterの独自フィールド */
  event?: string;
};

/** slides.md 先頭のheadmatterだけをYAMLとして読む */
const readHeadmatter = (entry: string): Record<string, unknown> => {
  const match = readFileSync(entry, "utf-8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? (parse(match[1]) ?? {}) : {};
};

const optionalString = (value: unknown) =>
  // YAMLの日付は Date になるので YYYY-MM-DD に戻す
  value instanceof Date
    ? value.toISOString().slice(0, 10)
    : value == null
      ? undefined
      : String(value).trim();

/** slides/<slug>/slides.md を持つディレクトリをデッキとして列挙する */
export const getDecks = (): Deck[] =>
  readdirSync(SLIDES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => join(SLIDES_DIR, dirent.name, "slides.md"))
    .filter((entry) => existsSync(entry))
    .map((entry) => {
      const slug = entry.split("/").at(-2)!;
      const headmatter = readHeadmatter(entry);
      return {
        slug,
        entry,
        title: optionalString(headmatter.title) ?? slug,
        info: optionalString(headmatter.info),
        date: optionalString(headmatter.date),
        event: optionalString(headmatter.event),
      };
    });

/** 引数のslugに対応するデッキを返す。無ければ候補を表示して終了する */
export const getDeckFromArgs = (usage: string): Deck => {
  const slug = process.argv[2];
  const decks = getDecks();
  const deck = decks.find((deck) => deck.slug === slug);
  if (!deck) {
    console.error(`使い方: ${usage}\n\nデッキ一覧:`);
    for (const { slug } of decks) console.error(`  ${slug}`);
    process.exit(1);
  }
  return deck;
};

/** ローカルにインストールされたslidevを実行する。失敗したら終了コードを引き継いで終了する */
export const slidev = (args: string[]) => {
  const result = spawnSync(join(ROOT, "node_modules/.bin/slidev"), args, {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};
