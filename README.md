**English** | [Tiếng Việt](README-vi.md)

# MindX Teaching Report Assistant

An AI tool that helps MindX teachers and mentors turn short per-student notes into professional end-of-lesson reports in seconds — formatted for **Zalo** group chats or the web, using **Google Gemini**.

<!-- TODO: add demo screenshot/GIF here (class setup → generated report, Zalo output) -->

## Features

- **AI report writing (Gemini 3 Flash)** — expands brief teacher notes into a polished personal comment weaving in 7 assessment criteria: attitude, communication, problem-solving, computer skills, algorithmic thinking, lesson knowledge, creativity
- **Zalo-optimized output** — strips Markdown that renders badly on Zalo; uses emoji, uppercase headings and divider lines that read well on phones. A Web/Markdown mode is also available
- **Built-in MindX curriculum** — Web (JSB/JSA/JSI), Python, Computer Science, GameMaker and Scratch tracks; lesson content auto-fills by session number
- **Smart class management** — course auto-detected from the class name (e.g. `NCT-JSA52` → Advanced Web), quick-import student lists pasted from Excel/Zalo, absent marking, homework scores (0–10), class rosters persisted in browser local storage

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 6 |
| Styling | Tailwind CSS, Lucide icons |
| AI | Google Generative AI SDK (`@google/genai`), `gemini-3-flash-preview` |

## Architecture

```
App.tsx ──▶ services/ (Gemini report generation)
   ├──────▶ curriculum.ts (MindX tracks & lesson content)
   └──────▶ localStorage (class rosters between sessions)
```

Single-page app, no backend: the browser calls Gemini directly with your API key.

## Getting Started

Prerequisites: Node.js and a Google Gemini API key.

```bash
git clone https://github.com/thang1834/Mindx-Teaching-Report-Assistant.git
cd Mindx-Teaching-Report-Assistant
npm install
# provide your Gemini key as the API_KEY environment variable
npm run dev
```

Then: enter the class name (course auto-detects), pick level + session, paste the student list, add homework scores and quick notes, choose **Zalo** or **Web** output, generate, copy, and paste into the class group.

```bash
npm run build    # production build
npm run preview  # preview the build
```

## License


MITNC-1.0 (source-available, not OSI-approved; earlier releases keep old license) - see LICENSE.
