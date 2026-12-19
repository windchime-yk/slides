# Slides
WhyKが登壇資料として利用するスライドです。

## 使い方

```sh
pnpm new <slug> "<スライドタイトル>"  # slides/<slug>/slides.md をテンプレートから作成
pnpm dev <slug>                      # 編集
pnpm ogp <slug>                      # 1枚目から public/og-image.png を生成(コミットする)
pnpm build                           # 全デッキと一覧ページを dist/ に出力
pnpm preview                         # dist/ をwranglerで配信
pnpm slidev export slides/<slug>/slides.md  # PDFなどの書き出し
```

デッキの情報はすべて `slides/<slug>/slides.md` のheadmatterに書く。
一覧ページは `title` と、独自フィールドの `date`(登壇日)・`event`(イベント名)を使う。

## 開発環境

- Node.jsのバージョンは `.node-version`、pnpmは `package.json` の `packageManager` で固定(protoとCloudflare Workers Buildsの両方が読む)
- `pnpm fmt` / `pnpm fmt:check`(oxfmt)、`pnpm lint`(oxlint)。スライド本文のMarkdownは整形対象外
