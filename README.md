# amber-ho.github.io

以 Jekyll 和 al-folio 建置的個人網站。首頁在 `_pages/about.md`，專案在 `_projects/`，論文在 `_bibliography/papers.bib`。

## 本機預覽

使用 Ruby 3.3.5、Bundler、Node.js 和 ImageMagick，在專案根目錄執行以下指令。

```sh
bundle install
bundle exec jekyll serve
```

開啟 <http://localhost:4000/>。

## GitHub Pages

推送到 `main` 後，部署工作流程會建置網站並直接發布。GitHub Pages 的發布來源應設為 `GitHub Actions`。
