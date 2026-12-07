# Traffic Light Challenge

An interactive traffic light built with **React** and pure **CSS** as part of the *Frontend Development Track – Learn by Practice* series.

## Live Demo

[View Live Application](  https://traffic-light-challenge.ibrahemwm2006.workers.dev)

## Features

- **Three-Light Signal:** Red, yellow, and green lights inside a dark housing, with only one light active at a time.
- **Status Indicator:** Displays the current traffic state in Arabic (`قف`, `استعد`, `انطلق`).
- **Manual & Automatic Switching:** Cycles through `Red → Yellow → Green → Red` automatically every 3 seconds, or manually via the **التالي** button (which resets the timer).
- **Auto-Switch Toggle:** Pause and resume the automatic 3-second cycle at any time.
- **Side Countdown Badge:** A live countdown timer attached to the side of the signal that matches the active light's color and displays `--` when paused.
- **Clean Architecture:** Modular component and style separation using only React (`useState`, `useEffect`) and pure CSS variables—no external UI libraries.

## Tech Stack

- React 19 (Vite)
- Pure CSS (CSS Variables & Flexbox/Grid)
- Google Fonts (`Cairo` & `Chakra Petch`)

## Project Structure

```text
src/
├── assets/
│   └── styles/
│       ├── fonts.css
│       ├── global.css
│       └── index.css
├── component/
│   ├── light/
│   │   ├── index.jsx
│   │   └── styles.css
│   └── timer-badge/
│       ├── index.jsx
│       └── styles.css
├── pages/
│   └── traffic-light/
│       ├── index.jsx
│       └── styles.css
├── App.jsx
└── main.jsx
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone [https://github.com/Ibrahimm6/traffic-light-challenge.git](https://github.com/Ibrahimm6/traffic-light-challenge.git)
   cd traffic-light-challenge
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — Start the local development server
- `npm run lint` — Run ESLint checks
- `npm run build` — Build the production bundle

## Author

**Ibrahim Mayhoub** — [GitHub](https://github.com/Ibrahimm6)