# Petr Zapletal – osobní akademický web

Statický web pro GitHub Pages (Jekyll). Anglická verze je v kořeni, česká ve složce `cs/`.
GitHub web po každé změně sám znovu sestaví, takže většinu úprav jde dělat přímo v prohlížeči
na github.com (ikona tužky u souboru → „Commit changes“). Změna se na webu objeví asi za minutu.

## Kde co upravit

| Co | Soubor |
| --- | --- |
| Publikace (články, sborníky, recenze) | `_data/publications.yml` |
| Rozpracované texty a kvalifikační práce | `_data/works.yml` |
| Přednášky | `_data/talks.yml` |
| Životopis: vzdělání, projekty, výuka, stipendia, jazyky | `_data/cv.yml` |
| E-mail, adresa, odkazy na profily | `_data/profile.yml` |
| Položky menu | `_data/nav.yml` |
| Popisky rozhraní v obou jazycích | `_data/i18n.yml` |
| Texty stránek | `about.html`, `cs/o-mne.html`, `index.html`, `cs/index.html` atd. |
| Datum „Naposledy upraveno“ | `updated:` v `_config.yml` |

Přednáška, jejíž datum (`date`, případně `date_end`) ještě nenastalo, se sama ukáže mezi
nadcházejícími na stránce přednášek i na úvodní stránce. Abstrakty jsou v polích
`abstract_en` a `abstract_cs` (odstavce oddělené prázdným řádkem); každá jazyková verze webu
ukáže abstrakt ve svém jazyce, a když chybí, ten druhý s poznámkou o jazyce.

Seznamy jsou řazené od nejnovějšího. Novou položku zkopírujte z existující položky stejného typu
a změňte hodnoty; odsazení mezerami musí zůstat stejné.

## Nový příspěvek na blog

Nejpohodlnější je editor Pages CMS: na https://app.pagescms.org se přihlaste přes GitHub,
otevřete repozitář `maximalinterpretation/web` a vyberte „Blog (česky)“ nebo „Blog (English)“.
Nastavení editoru je v souboru `.pages.yml`; obrázky se ukládají do `assets/img/blog/`.

Příspěvek jde napsat i ručně: anglický patří do `_posts/`, český do `cs/_posts/`. Název souboru začíná datem,
např. `_posts/2027-01-20-nazev.md`. Začátek souboru:

```
---
title: Název příspěvku
lang: en
ref: post-nazev
summary: Jedna nebo dvě věty do přehledu příspěvků.
---
Text příspěvku v Markdownu.
```

Česká verze má `lang: cs` a stejné `ref`; podle něj přepínač jazyků najde druhou verzi.
Příspěvek nemusí mít překlad.

## Náhled na vlastním počítači (nepovinné)

```
bundle install
bundle exec jekyll serve
```

Pak otevřete http://localhost:4000.

## Licence

Texty a fotografie © Petr Zapletal, fotografie Patrik Uhlíř. Písma Cormorant Garamond
a Source Serif 4 jsou pod licencí SIL Open Font License (viz `assets/fonts/`).
