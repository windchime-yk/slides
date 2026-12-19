import { type Deck, SITE_URL } from "./lib.ts";

const SITE_TITLE = "WhyK Slides";
const SITE_DESCRIPTION =
  "WhyKが登壇などに利用したスライドを掲載しています。スライドはすべてSlidevで制作されています。";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** 登壇日の新しい順。日付の無いデッキは末尾にslug順で並べる */
const byDateDesc = (a: Deck, b: Deck) =>
  (b.date ?? "").localeCompare(a.date ?? "") || a.slug.localeCompare(b.slug);

const renderDeck = (deck: Deck) => {
  const meta = [deck.date, deck.event].filter(Boolean).map((v) => escapeHtml(v!));
  return `<li>
          <a href="./${deck.slug}/">${escapeHtml(deck.title)}</a>${
            meta.length ? `<br /><small>${meta.join(" / ")}</small>` : ""
          }
        </li>`;
};

export const renderIndexPage = (decks: Deck[]) => `<!DOCTYPE html>
<html lang="ja">
  <head>
    <meta charset="utf-8" />
    <title>${SITE_TITLE}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${SITE_DESCRIPTION}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE_TITLE}" />
    <meta property="og:title" content="${SITE_TITLE}" />
    <meta property="og:description" content="${SITE_DESCRIPTION}" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta name="twitter:card" content="summary" />
    <link rel="stylesheet" href="https://fonts.xz.style/serve/inter.css" />
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/@exampledev/new.css@1.1.2/new.min.css"
    />
  </head>
  <!-- min-heightはnew.cssのpadding分ザックリ抜いた -->
  <body style="min-height: 93vh; display: grid; grid-template-rows: auto 1fr auto">
    <header>${SITE_TITLE}</header>
    <main>
      <p>
        このサイトはWhyKが登壇などに利用したスライドを掲載しています。<br />スライドはすべてSlidevで制作されています。
      </p>
      <section>
        <h2>掲載されているスライド</h2>
        <ul>
        ${decks.toSorted(byDateDesc).map(renderDeck).join("\n        ")}
        </ul>
      </section>
    </main>
    <footer>
      <small>&copy; 2024-${new Date().getFullYear()} WhyK</small>
    </footer>
  </body>
</html>
`;
