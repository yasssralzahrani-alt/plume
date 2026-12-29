# Plume

A free study website. Paste, upload or photograph your notes and Plume turns
them into flashcards, quizzes and a study guide, with a tutor to ask when
you're stuck.

**Live site:** https://yasssralzahrani-alt.github.io/plume/

## What it does
- Reads text, PDF (tables included), Word, PowerPoint, Excel and images
- Flashcards with spaced repetition, quizzes, progress tracking
- Study guide from your deck or straight from an uploaded file, to print or save
  as PDF
- Tutor chat about your material, with files and pictures attached
- Say in your own words what a guide should be like and how the tutor should teach
- Light and dark themes
- 13 languages built in, and any other through Claude or, in Chrome and Edge on
  a computer, the browser's own translator

Decks stay in your browser. There is no account.

## Claude (optional)
The tutor's explanations, written study guides, adaptive quizzes, image reading
and deck translation use Claude. Click **Connect Claude** and paste your own
Anthropic API key. It is stored only in your browser and sent only to
api.anthropic.com. Without a key, Plume still builds cards, quizzes and a study
guide from your notes, and the tutor looks things up in your cards.

## Updating
Push to `main` and GitHub Pages publishes it. Open copies of the site notice the
new version and reload themselves when nobody is in the middle of something.

## Development
One `index.html`, no build step. Serve the folder over HTTP so the language
files load:

    python3 -m http.server

Text is keyed by its English wording. After changing any wording, update the
files in `i18n/` and check them:

    node tools/i18n.js          # report missing or unused strings
    node tools/i18n.js --list   # print every string
