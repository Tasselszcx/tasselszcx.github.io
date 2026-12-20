# Chenxu Zhang · Academic Homepage

[Visit the homepage](https://tasselszcx.github.io/)

A static academic homepage with recent news, selected papers, research experience, education and open-source work. GitHub Pages serves the repository root on the main branch.

## Languages

The header switches between English and Simplified Chinese. English is the default. A visitor’s explicit choice is saved in their browser. Share [the Chinese version](https://tasselszcx.github.io/?lang=zh) or [the English version](https://tasselszcx.github.io/?lang=en) to override the saved choice. Section anchors work in either language.

## Editing

- Edit the profile, news, roles, education and projects in `index.html`. Add news at the top of `#news-list` in reverse chronological order. The six newest items appear by default, and the archive count is automatic.
- Add a publication to the start of the `papers` array in `site.js`. The page groups records with a `venue` above preprints while keeping the order within each group. Use author order from the published manuscript and mark equal contributors with a trailing asterisk. The figure viewer, compact list and BibTeX are generated from these records. Research interests in the introduction link to article IDs derived from each paper’s key.
- The `projects` array renders between peer-reviewed entries and preprints. Each title opens the project page. Use `corresponding` for 1-based corresponding-author positions (†). Keep the project key and links unchanged when adding a verified public arXiv `id` to enable the Paper link.
- For accepted papers, set `venue` and `forum` to the conference record and the OpenReview forum ID. Keep `id` for the optional arXiv identifier. Preserve the original `key` for existing page links and use `citeKey` if the conference citation key differs.
- For published journal articles such as CodeOCR, provide the DOI and the journal fields in `venue`. The title links to the publisher and the PDF links to the open manuscript.
- In each paper’s `affiliations` object, list institutions in source order and give the **1-based** author positions for each. Authors may appear more than once. Keep the byline and contribution markers independent of these indices. Use the title page of the linked paper, or the available OpenReview affiliations for CreativeBench2.0 and EGAS. Leave unlisted affiliations out. Set `affiliationSource: 'OpenReview'` for the latter to include the source link.
- Define bilingual names in `institutions` and register companies in `industryPartners`. The summary and expanded list show featured industry affiliations first, followed by the remaining institutions in source order. TravelSky stays last on EGAS. The `meituan` key uses the Meituan LongCat name and logo. Use `institutionMarks` for shared logos and `assets/logos/affiliations/` for other marks. Sources are in `assets/logos/README.md`.
- Pair English text in `index.html` with `data-zh`. In translated sentences, `{0}`, `{1}` and subsequent numbers refer to the element’s direct children in English order, including links and icons. Include each once. Use `data-zh-label` and `data-zh-alt` for accessible text. News dates come from the `datetime` attribute.
- For each paper in `site.js`, include `descriptionZh` and `altZh`. Titles, author names and BibTeX stay in the original language.
- Update the corresponding version strings in the HTML when changing CSS or JavaScript.
- Preview locally with `python3 -m http.server 8765`. No build step is required.

## Credits

The academic layout draws inspiration from [Rosy Cheng](https://rosy0912.github.io/) and [Guanting Dong](https://dongguanting.github.io/). The landscape drawing and monogram are local SVG assets. Source Serif 4 is self-hosted under the [SIL Open Font License](assets/fonts/OFL.txt). See [logo sources](assets/logos/README.md).

The project overviews come from the authors’ public sites.

- [RSI-Kernel](https://tasselszcx.github.io/RSI-Kernel/), [Figure 2](https://tasselszcx.github.io/RSI-Kernel/assets/01_fig02_overview.png)
- [MemDelta](https://tasselszcx.github.io/MemDelta/), [Figure 1](https://tasselszcx.github.io/MemDelta/assets/memdelta_overview.png)

The publication figures come from the respective authors’ original papers, as linked on the site.

- [CreativeBench2.0](https://openreview.net/forum?id=l9Zt4H8wXT), Zihan Wang et al., overview rendered from the authors’ PDF
- [EGAS](https://openreview.net/forum?id=yyYMYQ71BC), Jiaxin Guo et al., Figure 1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cropped to the figure
- [Seeing Is Coding (CodeOCR)](https://doi.org/10.1145/3832167), Yuling Shi et al., [Figure 3](https://arxiv.org/html/2602.01785v3/Overview.png), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unmodified
- [MinCPSD](https://arxiv.org/html/2612.17933v1), Jiahui Li et al., [Figure 1 from the project repository](https://github.com/jimmylihui/MinCPSD/blob/main/assets/trace_landscape.png) and Figure 3
- [TeachRSI²](https://arxiv.org/html/2611.38690v1), Ke He et al., Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unmodified
- [SkillLifeBench](https://arxiv.org/html/2610.35215v1), Chenxu Zhang et al., Figure 1
- [MCGPO](https://arxiv.org/html/2610.13755v1), Chenxu Zhang et al., Figure 2
- [SkillLens](https://arxiv.org/html/2608.10775v2), Zhou Liu et al., visual skill card overview
- [HEART-Bench](https://arxiv.org/html/2605.30058v2), Weihan Peng et al., Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unmodified
