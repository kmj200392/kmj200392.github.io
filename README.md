# Minjae Kim — Academic Homepage

Personal academic homepage based on [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io), customized as a lightweight Jekyll website.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://127.0.0.1:4000`.

## Notes

- Home content: `_pages/about.md`
- Header navigation: `_data/navigation.yml` and `_includes/header.html`
- Publications: `_data/publications.yml` supplies both the Home list and `_pages/publication.html`. Add a paper once here, including its figure and alternative text.
- Add a Markdown file to `_projects/` for each software project. Its filename determines the URL. The front matter supplies the project order, category and cover on `_pages/projects.html`, and `_layouts/project.html` renders the full write-up. Store screenshots under `assets/images/projects/` as WebP files and use `_includes/project-shot.html` for captions and alt text. See `_projects/doomyeon.md` for an example.
- Activities: `_pages/etc.html`. Teaching & Mentoring and Student Council link to their respective websites.
- Profile/site metadata: `_config.yml`
- Styling: `assets/css/main-v2.css`
- Based on AcadHomepage (MIT License).

## Publication figures

- `assets/images/publications/memrefine.png`: Figure 1 from [MemRefine](https://arxiv.org/html/2606.13177v1), the original `concept_fig.png`.
- `assets/images/publications/rag-graph-rag.png`: Figure 2 (system architecture), extracted from page 4 of the existing `pdfs/HCLT_논문.pdf`.
- The figures link to their full-size image. Authors, titles, and venues are shared with the Home publication list.
