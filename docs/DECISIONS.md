# Engineering decisions

[Home](../README.md) · [Architecture](ARCHITECTURE.md)

Accepted means agreed direction, not necessarily implemented. Preserve prior reasoning when replacing a decision: mark it superseded and link its replacement.

## 001 · Build with React, TypeScript and Vite

**Accepted for implementation after M0.1.** Plain HTML would be sufficient for much of the initial page. React and TypeScript are deliberate learning goals, and project cards provide a concrete reason to practice reusable interfaces and typed data. Vite provides development and production tooling. The cost is a build step and additional JavaScript; avoid adding runtime libraries without a problem to solve.

## 002 · Start with native section navigation

**Accepted.** A recruiter should be able to scan the whole profile without changing pages. Fragment links work with browser navigation and avoid client routing complexity. A dedicated case study will trigger a separate decision on page generation and direct URLs.

## 003 · Publish static assets on GitHub Pages

**Accepted as a hosting target.** Static hosting suits the initial content and existing repository. It does not supply a message-processing backend. Begin with direct email and optional clipboard assistance rather than a form service. Revisit if communication requirements change.

## 004 · Use a dark, motion-free presentation first

**Accepted.** Typography, spacing and contrast should carry the design without a portrait or decorative transitions. Use the Sagar wordmark. Keep color roles distinguishable so a future light palette can be evaluated without promising it today.

## 005 · Maintain public-safe lessons beside the project

**Accepted.** A lesson explains how to reason about a change; project documentation records what was decided. Keeping both in Git makes them reviewable together. Link across the two instead of duplicating instructions. Keep private reflections, personal assessments and contact details out of lessons.
