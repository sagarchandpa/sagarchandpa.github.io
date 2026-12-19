# 15 · A dark/light theme switcher

[Library](../README.md) · [Previous: Copy email with useful feedback](03-copy-email.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · browser and a text editor.** Goal: use React state to switch a CSS theme, keep one source of truth for the current choice, and check contrast and keyboard use in both modes.

## Start from a clear default

This portfolio starts in dark mode every time the page loads. The choice is intentionally temporary: this version does not save a preference to `localStorage` or read the operating system theme.

The app state is initialized with a literal default:

```ts
const [theme, setTheme] = useState<Theme>('dark');
```

A button requests the other mode. Its accessible label describes the action it will take: “Switch to light mode” or “Switch to dark mode.” The sun or moon icon indicates the target mode. It remains a real button, so it works with keyboard activation and assistive technology.

## State updates the document theme

When React state changes, an effect sets a data attribute on the document element:

```ts
useEffect(() => {
  document.documentElement.dataset.theme = theme;
}, [theme]);
```

This makes one theme value available to the whole page. It resets to dark on a full reload because the initial React state is dark and there is no persistence code.

## CSS custom properties define the palette

The dark colors are the defaults in `:root`. Light mode overrides the same custom properties when the root has `data-theme="light"`:

```css
:root {
  color-scheme: dark;
  --bg: #111111;
  --text: #f5f5f5;
}

:root[data-theme='light'] {
  color-scheme: light;
  --bg: #f5f5f2;
  --text: #1a1a1a;
}
```

Components use `var(--bg)`, `var(--text)`, `var(--muted)`, and other tokens instead of hard-coding colors in every rule. That keeps sections, cards, links, buttons, focus rings, and the skip link coherent when the palette changes. `color-scheme` also tells the browser which native UI palette to use.

## Try it

1. Run `npm run dev` and confirm the first view is dark.
2. Activate the theme button with a mouse and then with the keyboard. Confirm the page colors and button label change together.
3. Use Tab and Shift+Tab in both themes. Check that focus is visible and has enough contrast.
4. Inspect the work card, links, contact button, social icons, and skip link in light mode—not only the page background.
5. Refresh the page. It should return to dark mode; this is intentional because this feature does not persist the selection.
6. Run `npm run typecheck` and `npm run build`.

## Checkpoint

- [ ] I can explain why the theme is React state instead of a direct one-off style change.
- [ ] I can trace the state value to the root `data-theme` attribute and CSS variables.
- [ ] I can explain why a reload returns to dark mode.
- [ ] I have checked links, controls, focus rings, and muted text in both palettes.

[React: `useState`](https://react.dev/reference/react/useState) · [React: `useEffect`](https://react.dev/reference/react/useEffect) · [MDN: Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
