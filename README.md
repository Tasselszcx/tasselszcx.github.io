# Chenxu Zhang · Academic Homepage

[Visit the homepage](https://tasselszcx.github.io/)

A static academic homepage with recent news, selected papers, research experience, education and open-source work. GitHub Pages serves the repository root on the main branch.

## Editing

- Edit the profile, news, roles, education and projects in `index.html`. Add news at the top of `#news-list` in reverse chronological order. The six newest items appear by default, and the archive count is automatic.
- Add selected publications to the start of the `papers` array in `site.js`. Use author order from the published manuscript and mark equal contributors with a trailing asterisk. The figure viewer, compact list and BibTeX are generated from these records. Research interests in the introduction link to article IDs derived from each paper’s key.
- Update the corresponding version strings in the HTML when changing CSS or JavaScript.
- Preview locally with `python3 -m http.server 8765`. No build step is required.

## Credits

The academic layout draws inspiration from [Rosy Cheng](https://rosy0912.github.io/) and [Guanting Dong](https://dongguanting.github.io/). The landscape drawing and monogram are local SVG assets. Source Serif 4 is self-hosted under the [SIL Open Font License](assets/fonts/OFL.txt). See [logo sources](assets/logos/README.md).

The overview figures come from the respective authors’ original papers, as linked on the site.

- [MinCPSD](https://arxiv.org/html/2612.17933v1), Jiahui Li et al., Figure 3
- [TeachRSI²](https://arxiv.org/html/2611.38690v1), Ke He et al., Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unmodified
- [SkillLifeBench](https://arxiv.org/html/2610.35215v1), Chenxu Zhang et al., Figure 1
- [MCGPO](https://arxiv.org/html/2610.13755v1), Chenxu Zhang et al., Figure 2
- [SkillLens](https://arxiv.org/html/2608.10775v2), Zhou Liu et al., visual skill card overview
- [HEART-Bench](https://arxiv.org/html/2605.30058v2), Weihan Peng et al., Figure 2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), unmodified
