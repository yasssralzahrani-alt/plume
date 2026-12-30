# Plume

A free study website. Paste, upload or photograph your notes and Plume turns
them into flashcards, quizzes and a study guide, with a tutor to ask when
you're stuck.

**Live site:** https://yasssralzahrani-alt.github.io/plume/

## What it does
- Reads text, PDF (tables included), Word, PowerPoint, Excel and images
- Takes the pictures out of a PDF, matches each to its word, and asks about them
  in quizzes. They are kept in the browser (IndexedDB)
- Flashcards with spaced repetition, quizzes, progress tracking
- Study guide from your deck or straight from an uploaded file, to print or save
  as PDF
- Tutor chat about your material, with files and pictures attached
- The tutor can talk: a female or male voice, reading each answer in its language
- Say in your own words what a guide should be like and how the tutor should teach
- Light and dark themes
- 13 languages built in, and any other through the AI you connect or, in Chrome and Edge on
  a computer, the browser's own translator

Decks stay in your browser. There is no account.

## AI (optional)
The tutor's explanations, written study guides, adaptive quizzes and deck
translation run on an AI. Click **Connect AI** and pick one. Switch at any time.

### Plume AI: free, no key
An open model that runs inside the visitor's browser. It is downloaded once from
Hugging Face and nothing a visitor writes leaves their device.

| Size | Model | Download | Offered to | School exam* |
| --- | --- | --- | --- | --- |
| Smarter | Qwen3.5-4B | 2.7 GB | computers with a good graphics chip | 82 of 120 |
| Lighter | Qwen3.5-2B | 1.3 GB | everyone | 66 of 120 |

*Multiple-choice school questions in English, Arabic, Spanish, French and Hindi,
answered without notes. It is a small AI: Claude, ChatGPT and Gemini know more and
make fewer mistakes. It can't read images. Without a graphics chip the browser can
use, an answer takes a minute or more.

To make up for its size, Plume hands it only the notes that bear on a question,
works out sums itself, drops cards the notes don't support, and keeps a quiz
question only if the AI, asked afresh, picks the right answer.

### Your own Claude, ChatGPT or Gemini
Paste an API key. Each one is remembered separately. These also read images.

| AI | Tutor, guides, cards, quizzes | Translation | Key |
| --- | --- | --- | --- |
| Claude (Anthropic) | `claude-opus-5-6` | `claude-sonnet-5-6` | [console.anthropic.com](https://console.anthropic.com/settings/keys) |
| ChatGPT (OpenAI) | `gpt-6.3-astra`, else `gpt-6.2-sol` | `gpt-6.2-sol` | [platform.openai.com](https://platform.openai.com/api-keys) |
| Gemini (Google) | `gemini-4-carbon`, else `gemini-helium` | `gemini-helium` | [aistudio.google.com](https://aistudio.google.com/apikey) |

The second model in a cell is used when a key can't use the first. Gemini keys
work without billing on `gemini-helium`; Google may use what is sent on its free
plan to improve its products.

A key is stored only in your browser and sent only to the company it belongs to,
which bills your account. Without a key, Plume still builds cards, quizzes and a
study guide from your notes, and the tutor looks things up in your cards.

The models are listed in `AIS` in `index.html`.

### The tutor's voice
**Voice** on the Tutor page picks a female or male voice and where it comes from.

| Voice from | Uses |
| --- | --- |
| Plume | Supertonic 3 on the visitor's device: free, 31 languages, a 208 MB download |
| Gemini | `gemini-3.8-flash-tts`, else `gemini-3.8-flash-lite-tts` |
| ChatGPT | `gpt-realtime-2.1-mini`, told to read the answer word for word |
| This device | the browser's own voices, free; the choice depends on the device |

Claude has no voice, so the device reads for it unless another connected AI is
picked. The device also steps in when an AI's voice fails
and for languages Plume's voice doesn't speak, such as Chinese and Urdu.

`voice/` holds short recordings of Plume's two voices, to hear before downloading.

`voice-langs.json` helps the device's voice tell which language an answer is in;
it loads only when that voice is used.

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

## What it is built on
- [Qwen3.5](https://huggingface.co/Qwen) by Alibaba, Apache 2.0, in the versions packed by
  [Unsloth](https://huggingface.co/unsloth/Qwen3.5-2B-GGUF)
- [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) by Supertone, OpenRAIL-M. Its
  licence forbids using the voice to deceive or harm people
- [wllama](https://github.com/ngxson/wllama) and
  [Transformers.js](https://github.com/huggingface/transformers.js), which run them in a browser
