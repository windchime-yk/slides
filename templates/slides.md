---
theme: default
title: "{{title}}"
info: |
  {{title}}
# 一覧ページ用の独自フィールド。登壇日の新しい順に並び、イベント名と一緒に表示される
date: {{date}}
event: ""
class: text-center
drawings:
  persist: false
transition: slide-left
mdc: true
# タイトルに " - Slidev" が付かないようにする
titleTemplate: '%s'
# /<slug>/2 のようなパスは静的アセットに存在せず404になるため、ハッシュルーター(/<slug>/#/2)で常にindex.htmlへ着地させる
routerMode: hash
# og:titleはSlidevがtitleから埋める。twitter:*はXがog:*で代替する。
# og:descriptionはinfoからも埋まるが、Slidev 52.20時点ではJSON.stringifyした値(引用符や\n入り)を出力するため明示している
# og-image.pngは`pnpm ogp {{slug}}`で1枚目から生成し、public/に置いてコミットしている
seoMeta:
  ogDescription: "{{title}}"
  ogImage: https://slides.whyk.dev/{{slug}}/og-image.png
  ogUrl: https://slides.whyk.dev/{{slug}}/
  twitterCard: summary_large_image
---

# {{title}}

イベント名 / {{date}}

---

# アジェンダ

- 
