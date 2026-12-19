import { defineConfig } from "cf/config";

// 静的アセットだけで完結するのでWorkerのentrypointは持たない。
// アセットのディレクトリはここに書けないため、`cf deploy ./dist` のように引数で渡す
export default defineConfig({
  worker: {
    name: "slides",
    compatibilityDate: "2026-07-31",
    // 各デッキはハッシュルーター(routerMode: hash)でビルドしているため、サーバーに届くのは`/<slug>/`だけ
    assets: {
      // `/<slug>`を`/<slug>/index.html`として解決する。既定値だが移行の肝なので明示している
      htmlHandling: "auto-trailing-slash",
      // 最も近い404.htmlを404で返す。slidevが`dist/<slug>/404.html`を吐くのでPagesと同じ挙動になる。
      // `single-page-application`はルートの/index.htmlを200で返す仕様でデッキのサブディレクトリを見ないため使えない
      notFoundHandling: "404-page",
    },
  },
});
