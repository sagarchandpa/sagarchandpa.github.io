# 01 · Your first component

[Library](../README.md) · [Previous: React setup](../02-development-tools/08-react-setup.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · browser and a text editor.** Goal: understand how a React component uses typed props to render real content, and how to trace that content from source to the screen.

## What M2 changes

M1.4 proved React was running with a placeholder. M2 replaces that placeholder with the first real portfolio content: the **Sagar** wordmark and introduction.

The code now has two parts:

- `Intro` — a component that receives props and returns UI.
- `App` — the top-level component that renders `Intro` with real values.

## The component

```tsx
type IntroProps = {
  wordmark: string;
  title: string;
  summary: string;
};

function Intro({ wordmark, title, summary }: IntroProps) {
  return (
    <header>
      <p>{wordmark}</p>
      <h1>{title}</h1>
      <p>{summary}</p>
    </header>
  );
}
```

### What this means

- `IntroProps` is a TypeScript type. It describes the inputs `Intro` expects.
- `function Intro({ wordmark, title, summary }: IntroProps)` is a React function component.
- The `{ ... }` in the function parameter is JavaScript destructuring.
- The `{wordmark}`, `{title}`, and `{summary}` inside JSX insert values into the UI.

If you forget a required prop or pass the wrong type, TypeScript can catch it during `npm run typecheck`.

## Props are inputs

In `App`, we pass props like attributes:

```tsx
<Intro
  wordmark="Sagar"
  title="Sagar Chandpa — Frontend Developer"
  summary="I build practical web interfaces with clear structure, reliable behavior, and maintainable code."
/>
```

Props flow **down** from parent to child (`App` → `Intro`). The child should treat them as read-only inputs.

## Trace the render

```text
index.html (#root)
  -> src/main.tsx (createRoot + render <App />)
    -> src/App.tsx (App renders <Intro ... />)
      -> Intro returns JSX
        -> React updates the DOM
          -> browser displays the content
```

This is the same "source to browser" idea from Lesson 01, now with React components in the middle.

## Try it (local)

Run:

```powershell
npm run dev
```

Open the local URL. You should see the wordmark, title, and summary.

### Experiment: change a prop

In `src/App.tsx`, change the summary text and save. The browser should update.

Then try a type mistake on purpose (for example pass `wordmark={123}`) and run:

```powershell
npm run typecheck
```

TypeScript should report the mismatch. Undo the change.

## Why semantic HTML still matters

React renders UI, but it does not replace HTML meaning. We used:

- `<main>` for the main page content
- `<header>` for the intro/header area
- `<h1>` for the primary page heading

Good semantics help accessibility, structure, and clarity.

## Checkpoint

- [ ] I can explain what a component is.
- [ ] I can explain what props are.
- [ ] I can explain how `IntroProps` helps catch mistakes.
- [ ] I can trace the content from `App.tsx` to the browser.
- [ ] I understand this is still unstyled (styling comes later).

## Interview rehearsal

**“What happens when you change a prop?”** Answer: the parent passes a different value, React re-renders the component with the new props, and the resulting UI changes. In TypeScript, the prop type also constrains what values are allowed.

[React: Your First Component](https://react.dev/learn/your-first-component) · [React: Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component) · [TypeScript: Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)

**Next:** build the page structure and native navigation (M3).
