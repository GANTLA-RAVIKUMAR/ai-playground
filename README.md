# AI Playground

## Research

### Platforms Reviewed

- **ChatGPT** — used as the primary conversational AI reference for prompt-driven interactions and assistant-style responses.
- **Claude** — informed the lightweight prompt editor experience and natural-language instruction handling.
- **OpenAI Playground** — inspired the parameter controls, model selection, and prompt template workflow.
- **Hugging Face Spaces** — guided the component-first UI layout and interactive demo style.
- **Microsoft Copilot** — influenced the productivity-friendly structure and quick option toggles.

### Chosen Features

- Model selector with multiple AI choices.
- Prompt editor with template shortcuts.
- Parameter panel for temperature and token settings.
- Response preview with copy and download actions.
- Mock API endpoints to simulate model/template data.
- Component documentation with Storybook.

## Design

### Mockup

![App Mockup](assets/figma-mockup.png)

A simple wireframe was created in Figma to define layout, spacing and component hierarchy.

### Tailwind Mapping

- `grid-cols-1 lg:grid-cols-2` for responsive multi-column layout.
- `space-y-6 lg:space-y-0 lg:gap-6` to preserve spacing across breakpoints.
- `bg-slate-100 dark:bg-slate-950` and `text-slate-900 dark:text-slate-100` for theme-safe palettes.
- `rounded-3xl`, `shadow-xl`, and `ring-1 ring-slate-200/80` for elevated cards.

### Code Translation

- `src/app/page.tsx` implements the main responsive page and composes all sections.
- `src/components/ModelSelector.tsx` fetches `/api/models` and handles loading/error states.
- `src/components/PromptEditor.tsx` provides prompt input and template selection.
- `src/components/ParameterPanel.tsx` exposes temperature and max token sliders.
- `src/components/ChatArea.tsx` renders AI-style responses and supports copy/download actions.
- `src/components/ThemeToggle.tsx` switches themes and remembers the selection.
- `src/app/api/models/route.ts` and `src/app/api/templates/route.ts` provide mocked data.
- Storybook entries under `src/stories` show reusable components in isolation.

## Development

### Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Storybook
- Playwright (used for screenshot generation)

### Implemented Features

- Responsive AI playground interface.
- Light/dark theme toggle with persistence.
- Client-side fetch from mock API endpoints.
- Loading and error states for model/template loading.
- Copy to clipboard and JSON download for generated output.
- Storybook-based component documentation.
- Accessible controls and semantic markup.

### Architecture

The application follows a component-based architecture with independent reusable UI sections. Mock API routes provide model and template data while client components consume these endpoints with loading and error handling. Theme state is persisted via `localStorage` and Storybook is used for component documentation.

### Known Limitations

- Response generation is simulated and does not call a real LLM backend.
- The interface is a single-step prompt flow rather than a full chat history.
- Storybook coverage is limited to the main UI components included in this project.
- Templates are not persisted to a database.
- Chat history is not maintained between sessions.
- Mock APIs return static JSON data.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Storybook

```bash
npm run storybook
```

Available stories:
- `Button`
- `Slider`
- `Modal`
- `ChatBubble`

## Project Files

- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/providers.tsx`
- `src/components/ModelSelector.tsx`
- `src/components/PromptEditor.tsx`
- `src/components/ParameterPanel.tsx`
- `src/components/ChatArea.tsx`
- `src/components/ThemeToggle.tsx`
- `src/app/api/models/route.ts`
- `src/app/api/templates/route.ts`
- `src/stories/Button.stories.tsx`
- `src/stories/Slider.stories.tsx`
- `src/stories/Modal.stories.tsx`
- `src/stories/ChatBubble.stories.tsx`
- `assets/figma-mockup.png`

## Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
npm run storybook
npm run build-storybook
```

## Environment Variables

No environment variables are required for the current app setup.

Built by Ravi
