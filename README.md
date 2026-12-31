# Practical Physiology

A bilingual (Persian/English) study portal for the practical physiology laboratory: microscopy and blood work, muscle and frog-heart experiments, blood pressure, ECG, and spirometry. It follows the lectures of **Dr. Roghayeh Pakdel**, Department of Physiology, School of Medicine, Semnan University of Medical Sciences (SEMUMS).

**Live site:** https://shayanzahmatkesh.github.io/physiology-practical/

**Offline copy:** grab the ZIP from the repository's [Releases](../../releases) page, unzip it, and open `index.html` — or serve the folder locally (below). Flashcards, games, and the PDFs work without a connection; YouTube videos need one.

## What's inside

1. Lab Safety, Light Microscopy, Blood Smear & Differential Leukocyte Count
2. Red & White Blood Cell Count (Hemocytometry)
3. Hematocrit, Hemoglobin, RBC Indices, Bleeding Time & Clotting Time
4. Excitability & Contraction of Frog Skeletal Muscle
5. Mechanocardiography & Effects of Drugs and Temperature on Frog Heart
6. Arterial Blood Pressure Measurement
7. Electrocardiography & ECG Interpretation
8. Pulmonary Function Tests & Spirometry (PFTs)

Across the 8 modules: **44 sections, 177 numbered figures, and 200 questions** with descriptive answer keys, an exam-eve summary at the end of every module, 13 curated YouTube videos (`videos.html`), spaced-repetition flashcards (SM-2) built from every question and summary (`flashcards.html`), a small games room, and a module/section mindmap (`mindmap.html`).

## Print editions

In `exports/`:

- `physiology_practical_complete_guide_fa.pdf` — the full Persian guide with questions and answer keys (111 pp.)
- `physiology_practical_handout_fa.pdf` — lessons and summaries only (76 pp.)
- `physiology_practical_questions_fa.pdf` — question bank with answer keys (52 pp.)
- `physiology_practical-ch01.pdf` … `physiology_practical-ch08.pdf` — one PDF per module, with its questions (20/19/16/17/14/16/16/13 pp.)

The PDFs are typeset with the SEMUMS design studio: A4, clickable table of contents and bookmarks, studio cover, session covers, header, and footer.

## Running it locally

```bash
git clone https://github.com/shayanzahmatkesh/physiology-practical.git
cd physiology-practical
python -m http.server 8000
```

Then open `http://localhost:8000`. It is plain HTML, CSS, and JavaScript — no build step.

## Credits

- **Instructor:** Dr. Roghayeh Pakdel
- **Authors:** Shayan Zahmatkesh
- **Course notes channel:** [@semums_med59jozve](https://t.me/semums_med59jozve)

For educational use. Please credit the authors and instructor if you reuse any part of it.
