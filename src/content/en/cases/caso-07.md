---
slug: case-07-design-system
type: product
status: published
order: 1
featured: true
title: "An installable design system for two product lines"
seo:
  title: "B2B and B2C design system | Case study"
  description: "A library with tokens, specs, and Storybook for B2B and B2C screens, from one source for the control, the name, and the keyboard."
summary:
  product: "An installable library with tokens, specs, and Storybook, for B2B and B2C screens from one source: which control to use, how to name it, and which keys it must answer."
  role: "Product Designer"
  team: "Product design"
  duration: "Through version 0.9.4"
  keyResult: "13 of 60 planned components are in version 0.9.4, with Storybook published and four guides."
  indexLine: "13 of 60 components, with Storybook and four guides."
  cardTitle: "B2B and B2C design system"
  cardLine: "Spec Kit, three-layer tokens, and 13 components in a public Storybook."
  cardTags:
    - Design system
    - Storybook
    - Accessibility
  productType: "Design system"
  sector: "Design system"
  tags:
    - Spec-Driven Development
  kind: "Spec, components, and living docs"
  screenUrl: "https://ximenaflorez.github.io/DesignSystem/"
  screenLabel: "View Storybook"
  specUrl: "https://github.com/Ximenaflorez/DesignSystem"
---

## 1. Initial problem

_Tension: why did it matter?_

This is not an app. It is the source of a library. The template the project started from is not the brand: the brand is Ximena Alvarez.

The four guides come first, the governing base: brand, voice, accessibility, and patterns. Foundations come next, the base of color, type, and shape. The component comes last and does not invent a color that base does not have.

Two products do not mix on the same screen. B2B is the default and uses teal. B2C uses violet. Each has a light version and a dark version. Gray, error, and success stay the same in both. What changes is the action color and the focus color.

The problem was to build that from zero. There was no product missing a system: the experiment is the repository. Storybook is where it is seen. The spec is what gets approved before each piece is built. Without that order, the first component would have been written straight into code, with no guide, no color base, and no way to say it was ready.

## 2. Research

_What Storybook shows when it opens_

- **13** components built
- **47** still in the inventory
- **4** guides every spec declares

The order when Storybook opens is the order of the system.

- **Guides.** Docs publishes four pages with the same text as the guide: brand, voice, accessibility, and patterns.
- **Foundations.** Color, type, and shape come next, read live. A component does not invent a color that base does not have. The scale is one of those pages: the raw value and the role that uses it.
- **Components by use.** The menu does not sort them by size. It groups them by the task: Layout, Actions, Forms, Feedback, Navigation, Overlays, and Content.

![Storybook table of the scale: the primitive, the semantic role, the rem and px value, and a sample.](/casos/caso-07-escala.png "Scale in Foundations. Storybook reads it live. It does not copy it.")

## 3. Solution architecture

_Decision: what did you choose and what did you set aside?_

### How the spec operates

It operates through the spec. The constitution already set the rules, and the four guides govern that spec. The path of each piece is different: it is seen first, the spec is approved next, and only then come the plan, the tasks, and the build. Without Approved it is not implemented: it does not enter the package, it has no story, and it does not appear in the changelog.

1. **Preview.** The component is seen outside Storybook and adjusted there. The spec is not approved without that view.
2. **Approved spec.** The contract declares brand, voice, accessibility, and patterns. If a guide still has an open decision, the guide is corrected.
3. **Plan and tasks.** They come after approval. The plan says how it is built. The tasks break that down. Implementing before the approved spec is not allowed.
4. **The system builds.** It lives in its folder, with stories, it ships in the installable package, and it is recorded in the changelog.
5. **Tests.** Keyboard, contrast, types, and build. The accessibility review stays pending until a real run.

### The spec does not start if the four guides do not fit

- **Brand.** What is recognized as belonging to this system. Color lives in one place. The spec does not invent a logo or a new color.
- **Voice.** The label, the accessible name, and the error are written in the spec. An error says what happened and what the person can do.
- **Accessibility.** The control the browser already has comes first. An extra role only when that control does not exist. Saying "zero errors" is not enough if nobody ran the review.
- **Patterns.** Variants and sizes are a closed list. Space is named: column, row, or group. A loose measurement is not a pattern.

### It is built as pieces, and Storybook shows it by function

The system is built in an atomic way: each control is a piece and the pieces compose. Storybook does not teach them as atom, molecule, or organism. To find one, the menu exposes it by the function it serves.

::par

These are the menu functions. Each one is a Storybook group, not a layer of the code.

- **Layout.** Place the pieces: column, row, group.
- **Actions.** Do something on the screen: save, send, open.
- **Forms.** Type or choose a value: field, checkbox, Select.
- **Feedback.** Report what happened: alert, badge, loading.
- **Navigation.** Move between views or sections.
- **Overlays.** Something that appears over the screen: dialog, menu.
- **Content.** Show information: icon, title, text.

### The inventory is the backlog

Storybook does not have a list written by hand. Each time it opens, it reads the repository and marks what is built. To add or move a component, that table is edited, not the page.

Of 60 planned, 13 are built. The inventory orders them in four phases so what the rest will use is built first.

::fases

### The button, as it ended up in the spec

::boton

### The switch, as it ended up in the spec

::interruptor

**Key decisions:** The spec is approved before anything is built: it is seen first, then marked Approved with the four guides, and only then come the plan, the tasks, and the package. Storybook groups by the task, not by atom or molecule. The inventory builds the base first, because the rest of the pieces rest on it.

## 4. Results and learnings

_Impact and reflection_

The four governing guides were necessary: brand, voice, accessibility, and patterns. Without them, each spec could close a decision the guide still had open, or invent a rule the guide did not have. That is why a spec is not approved unless it declares the four, and Storybook has to show the same text.

A pause was also necessary, to look at three things. First, whether a person who does not use a mouse can use the control. Second, the accessibility review: it was written as done, but it had not been run. Third, the extra names that are added only when the browser does not provide that control, as with the switch. The checkbox does not need them, because the browser already knows what it is.
