# 02 · Typed content and honest UI

[Library](../README.md) · [Previous: Your first component](01-first-component.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · browser and a text editor.** Goal: model portfolio content as typed data, render lists with React, and handle missing information without fake UI.

## The problem

The portfolio needs to show projects, experience, and skills. We could hard-code every `<li>` by hand, but repeated content gets messy and error-prone. We also have a real constraint: some projects do not have a demo link or a finished source page yet.

The UI should be honest:
- show a source link only when there is a real URL;
- do not show a fake "Live demo" button;
- do not invent dates or claims.

## Model the data with TypeScript

In `src/App.tsx`, we describe a project shape:

```ts
type Project = {
  name: string;
  status: string;
  sourceUrl?: string;
  highlights: string[];
};
```

`sourceUrl?: string` means the property is optional. A project can exist without a source URL.

Then we create real data:

```ts
const projects: Project[] = [
  {
    name: 'Resume Builder',
    status: 'In progress',
    sourceUrl: 'https://github.com/sagarchandpa/resume-builder',
    highlights: [
      'Built a browser-based resume builder...',
    ],
  },
];
```

TypeScript checks that each object matches the `Project` type.

## Render lists

React can render arrays with `map()`:

```tsx
{projects.map((project) => (
  <article className="project-card" key={project.name}>
    <h3>{project.name}</h3>
  </article>
))}
```

The `key` helps React track list items. For static content, a stable unique value like the project name is fine. Do not use array indexes as keys when list order can change.

## Conditional rendering for missing links

The source link is optional, so we only render it when it exists:

```tsx
{project.sourceUrl ? (
  <p className="project-links">
    <a href={project.sourceUrl} target="_blank" rel="noreferrer noopener">
      Source (GitHub)
    </a>
  </p>
) : null}
```

This is better than rendering a broken placeholder link. A missing link should be absent, not fake.

## Why this matters

- **Type safety:** TypeScript catches missing required fields or wrong field types.
- **Maintainability:** adding a project means adding data, not copying a whole block of JSX.
- **Honesty:** the UI reflects what is actually true.

## Try it

1. Run `npm run dev`.
2. Add a second project object in `projects` without `sourceUrl`.
3. Confirm the card renders but no source link appears.
4. Run `npm run typecheck`.

Undo the test project after the experiment.

## Checkpoint

- [ ] I can explain what `sourceUrl?: string` means.
- [ ] I can explain why a missing demo/source link should be omitted.
- [ ] I can render a list with `map()`.
- [ ] I can point to where content data lives in `App.tsx`.

[React: Rendering Lists](https://react.dev/learn/rendering-lists) · [React: Conditional Rendering](https://react.dev/learn/conditional-rendering) · [TypeScript: Optional Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#optional-properties)
