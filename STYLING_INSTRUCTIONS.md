# Styling Instructions

This project uses a black and yellow theme.

## Theme Goal
- Keep the interface bold, high-contrast, and easy to read.
- Use black as the base color and yellow as the accent color.
- Avoid adding extra accent colors unless necessary.

## Color Tokens
Use these CSS variables in your styles:

```css
:root {
  --bg-primary: #0a0a0a;
  --bg-secondary: #141414;
  --surface: #1c1c1c;
  --text-primary: #f5f5f5;
  --text-muted: #bdbdbd;
  --accent: #ffd400;
  --accent-hover: #ffea66;
  --accent-strong: #ffc300;
  --border: #2e2e2e;
  --danger: #ff4d4f;
}
```

## Base Styling Rules
- Page background should use `--bg-primary`.
- Cards and containers should use `--surface`.
- Main text should use `--text-primary`.
- Secondary text should use `--text-muted`.
- Primary actions and highlights should use `--accent`.
- Hover states should use `--accent-hover`.

## Button Guidelines
- Primary button background: `--accent`
- Primary button text: `#111111`
- Primary button hover: `--accent-hover`
- Secondary button background: transparent
- Secondary button border: `1px solid var(--accent)`
- Secondary button text: `--accent`

## Input and Display Guidelines
- Input background: `--bg-secondary`
- Input text: `--text-primary`
- Input border: `1px solid var(--border)`
- Focus ring: `0 0 0 2px rgba(255, 212, 0, 0.35)`

## Layout and Spacing
- Use 8px spacing increments when possible: 8, 16, 24, 32.
- Keep corner radii consistent, for example 8px to 12px.
- Use subtle shadows for depth, not heavy blur.

## Accessibility Rules
- Maintain readable contrast between text and background.
- Do not use yellow text on white backgrounds.
- Ensure button labels are always clear and high contrast.

## Example Application Snippet

```css
body {
  background: radial-gradient(circle at top, #1a1a1a 0%, #0a0a0a 55%);
  color: var(--text-primary);
}

.calculator {
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

.button {
  background-color: var(--accent);
  color: #111111;
  font-weight: 700;
}

.button:hover {
  background-color: var(--accent-hover);
}
```

## Do and Do Not
- Do keep yellow for important interactive states.
- Do keep backgrounds in the black/charcoal range.
- Do not introduce bright blue, purple, or red as primary accents.
- Do not use pure black text on yellow unless font size and weight remain readable.
