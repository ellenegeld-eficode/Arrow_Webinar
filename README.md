# Arrow Webinar Calculator

A simple web calculator built with HTML, CSS, and JavaScript.

This project includes:
- A calculator UI with number and operator buttons
- Basic arithmetic operations (`+`, `-`, `*`, `/`)
- A black and yellow visual theme
- End-to-end tests using Playwright

## Features

- Add, subtract, multiply, and divide
- Clear input with `C`
- Show result with `=`
- User-friendly button layout
- Dark themed styling based on project style instructions

## Project Structure

- `calculator.html`: Main calculator app (UI + logic)
- `STYLING_INSTRUCTIONS.md`: Black and yellow styling guide
- `tests/calculator.spec.js`: Playwright end-to-end tests
- `playwright.config.js`: Playwright configuration
- `package.json`: npm scripts and dependencies

## Requirements

- Node.js 18+ (LTS recommended)
- npm

## Setup

1. Clone the repository.
2. Install dependencies:

```powershell
npm install
```

3. Install Playwright browsers (first time only):

```powershell
npx playwright install
```

## Run the App

This project is a static HTML app.
Open `calculator.html` in a browser, or serve the folder locally.

Example local server command:

```powershell
npx http-server . -p 4173 -c-1
```

Then open:
- `http://127.0.0.1:4173/calculator.html`

## Run Tests

Run all end-to-end tests:

```powershell
npm run test:e2e
```

Open Playwright UI mode:

```powershell
npm run test:e2e:ui
```

Run tests in headed browser mode:

```powershell
npm run test:e2e:headed
```

Open the latest Playwright HTML report:

```powershell
npm run test:e2e:report
```

## Notes

- Current calculator logic uses `eval()` for expression evaluation.
- This is acceptable for a beginner demo, but a safer parser is recommended for production use.

## License

ISC
