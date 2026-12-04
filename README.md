# Chenxu Zhang · Academic Homepage

Personal academic homepage: https://tasselszcx.github.io/

A responsive static site with biography, selected publications, education, research experience, and open-source contributions.

## Editing

- `index.html`: profile, biography, education, and experience.
- `site.js`: publication entries, author order, links, citations, and a keyboard-accessible overview viewer.
- `style.css`: layout and responsive styles. Typography follows the Trebuchet MS/Helvetica academic style of the reference homepage, with a consistent 16px body scale, 1.5 line spacing, a 1280px page width, and larger overview figures. Mobile figures span the content width.
- `assets/`: profile image and paper figures.

Preview locally with `python3 -m http.server 8765` and open http://127.0.0.1:8765.

GitHub Pages publishes the root of the `main` branch. No build step is required.

Layout inspired by https://rosy0912.github.io/. Paper figures are credited through links to their original papers. SkillLens and HEART-Bench thumbnails use the original paper overview figures. The profile avatar was supplied by Chenxu Zhang.

The Recursive Harness Self-Improvement overview is the original Figure 1 from https://arxiv.org/abs/2610.03548v1 (CC BY-SA 4.0).
