# vujadinovic.github.io

Lični sajt: spisak tekstova (writings) na početnoj strani i stranica „about“. Pravljen je u Astru, a objavljuje se na GitHub Pages na adresi https://vujadinovic.github.io.

Sav tekst je u `src/content/`. Za izmenu teksta ili novi post menjaš jedan Markdown ili YAML fajl, nikad komponentu.

| šta | gde |
|---|---|
| ime, mejl, linkovi, `show_talks` | `src/content/site.yaml` |
| stranica „about“ (`/about/`) | `src/content/about.md` |
| opis početne strane (`subtitle`) i poruka kad nema postova (`empty`) | `src/content/pages/blog.md` |
| projekti i istraživanje | `src/content/projects/*.md` |
| postovi | `src/content/blog/*.md` |
| ilustracije | `src/assets/illustrations/*.svg` |
| CV i fotografija | `public/cv.pdf`, `src/assets/stefan.jpg` |

## Pokretanje dev servera

Treba ti Node 22.23.4 ili noviji (na Fedori: `sudo dnf install nodejs24 nodejs24-npm`).

```bash
npm install        # samo prvi put i posle promene zavisnosti
npm run dev        # sajt je na http://localhost:4321
npx astro dev stop # gasi dev server
```

Dev server prikazuje i postove sa `draft: true`. Produkcijski sajt ih ne prikazuje.

Da vidiš tačno ono što ide na internet:

```bash
npm run build      # mora da prođe bez grešaka i upozorenja
npm run preview
```

## Novi post

Napravi fajl `src/content/blog/<slug>.md`. Ime fajla postaje adresa: `/blog/<slug>/`.

```markdown
---
title: Naslov posta
description: Jedna rečenica za karticu na blogu, RSS i pretragu.
lead: Jedna ili dve rečenice kojima post počinje.
category: statistics
tags: [bayes, PyMC]
date: 2027-01-15
draft: true
featured: false
cover: ab-densities.svg
code: https://github.com/vujadinovic/repo
---

## Prvi naslov

Tekst posta.
```

- `cover` nije obavezan. To je ime fajla iz `src/assets/illustrations/`. Najnoviji post ga prikazuje na početnoj strani, sa potpisom „VIEW A · …“.
- `description` je kratak opis ispod naslova najnovijeg posta, u RSS-u i u pretrazi. `lead` je prvi pasus posta.
- `code` nije obavezan. Ako postoji, ispod metapodataka se pojavljuje link na kod.
- `featured` se više ne koristi u dizajnu. Na vrhu početne strane je uvek najnoviji post.
- Naslovi `##` se sami numerišu („1 THE PROBLEM“).
- Matematika: `$x$` u tekstu, a `$$ ... $$` u posebnom redu (formule se same numerišu).
- Fusnote: `tekst[^1]` u tekstu i `[^1]: objašnjenje` na kraju fajla. Na kraju posta se pojavljuje odeljak „Notes“.
- Dodatna polja, sva opciona:

  ```yaml
  topic: statistics          # ako ga nema, koristi se category
  reading_time: 12           # u minutima; ako ga nema, računa se iz teksta
  cover_caption: E[N] = t · exp(xβ)   # potpis ispod cover slike
  revision: B                # ako ga nema: poslednji iz revisions, inače A
  revisions:                 # tabela revizija na kraju posta; bez ovoga je nema
    - rev: A
      description: First issue
      date: 2026-11-01
  ```
- Kod sa imenom fajla u zaglavlju:

  ````markdown
  ```python title="deepar/train.py"
  print("zdravo")
  ```
  ````

- Slika sa potpisom: `![opis slike](ime.svg "fig. 1: potpis ispod slike")`. Ako je `ime.svg` u `src/assets/illustrations/`, slika se ubacuje u tekst u tankom okviru.

## Objavljivanje drafta

1. U postu promeni `draft: true` u `draft: false` i proveri `date`.
2. Proveri lokalno: `npm run build`.
3. Pošalji izmenu:

   ```bash
   git add src/content/blog/<slug>.md
   git commit -m "Publish <naslov>"
   git push
   ```

GitHub Actions za par minuta objavi sajt. Post se tada pojavljuje na početnoj strani, u RSS-u i u sitemap-u.

## Novi projekat

Stranica „projects & research“ trenutno nije deo sajta: fajl je `src/pages/projects/_index.astro`, a Astro preskače fajlove čije ime počinje sa `_`. Sadržaj u `src/content/projects/` je sačuvan. Da je vratiš, preimenuj fajl u `index.astro`, ali tada joj treba i nov izgled.

Napravi fajl `src/content/projects/<ime>.md`:

```markdown
---
title: Naziv projekta
group: projects
order: 4
cover: extra-qq-plot.svg
hidden: false
metadata:
  type: personal project
  date: "2027"
  status: in progress
  stack: [Python, PyTorch]
links:
  - label: vujadinovic/repo
    url: https://github.com/vujadinovic/repo
---

Kratak opis projekta.
```

- `group` je `research` ili `projects`. Na stranici prvo ide „research“, pa „projects“.
- `order` određuje redosled unutar grupe (manji broj ide prvi).
- `metadata` prima bilo koje ključeve, redom kojim su napisani. Lista (`[a, b]`) postaje tagovi. `status: finished` dobija pun kružić, a svaki drugi status prazan.
- `links` se prikazuju kao linkovi. Ako su svi na GitHub-u, red se zove `code:`, inače `links:`.
- `hidden: true` sklanja projekat sa sajta, a fajl ostaje.
- Datume piši pod navodnicima (`"2027"`), da ih YAML ne pretvori u broj.

## Prikaz sekcije „talks“

U `src/content/site.yaml` stavi `show_talks: true`. Tada se:

- na stranici „about“ pojavljuje „/ talks and writing“ sa stavkama iz `talks` u `about.md`;
- na stranici „projects“ pojavljuju stavke sa `talk: true`, ali samo ako nemaju `hidden: true`.

## Nova ilustracija za naslovnu sliku

Pitaj Claude Code, na primer:

> Napravi novu cover ilustraciju za post „Bayesian A/B testing“: dve beta raspodele posteriora koje se preklapaju, sa istaknutom razlikom. Prati pravila za ilustracije iz CLAUDE.md i postojeće fajlove u src/assets/illustrations/. Sačuvaj kao src/assets/illustrations/bayes-ab-posteriors.svg i stavi je u cover posta.

Pravila iz CLAUDE.md važe za svaku ilustraciju: providna pozadina, tanke linije u boji `#EDEDEF`, tačno jedan istaknut element u boji `#64A8FF` i bez reči u slici. Sajt te boje sam pretvara u crnu i crvenu. Pre objave pogledaj ilustraciju u `npm run dev`.

Ako izmeniš ilustraciju koja je ubačena u tekst posta, a dev server i dalje prikazuje staru, ugasi ga, obriši keš (`rm -rf .astro node_modules/.astro`) i pokreni ponovo. Na GitHub-u se sajt uvek gradi bez keša.

## Placeholder-i koje treba popuniti

- `[LINKEDIN_URL]` u `src/content/site.yaml`. Dok je placeholder, na „about“ u redu „Elsewhere“ stoji `[TODO: LinkedIn]`. Kad upišeš pravi URL, tu se pojavljuje link.
- `[YEAR]` u `src/content/projects/deepar.md` (`metadata.date`).
- `[ABSTRACT_PDF_URL]` u `src/content/projects/interpretable-ml-review-abstract.md` (stavka je trenutno skrivena).
- `[...]` u postovima iz `src/content/blog/` (`description`, `lead` i tekst).
