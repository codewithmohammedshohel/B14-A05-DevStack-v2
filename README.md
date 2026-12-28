# Dev Stack Builder

**Live Site:** https://codewithmohammedshohel.github.io/B14-A05-DevStack-v2/  
**GitHub Repository:** https://github.com/codewithmohammedshohel/B14-A05-DevStack-v2

## Project Name

**Dev Stack Builder**

## Description

Dev Stack Builder is a responsive React web app where developers can explore popular technologies and build their own ideal development stack. It displays technology cards from a local JSON file and lets users add or remove technologies in a "Your Stack" sidebar with instant feedback.

## Technologies Used

- React.js
- Vite
- Tailwind CSS
- React-Toastify
- JavaScript (ES6+)
- JSON (local data)

## Features

1. **Explore technologies easily** — Loads 15 technologies from `public/technologies.json` and shows them in responsive cards with icon, badge, category, difficulty, rating, and an "Add to Stack" button.
2. **Build and manage your stack** — Adds selected technologies to the "Your Stack" sidebar, prevents duplicates with a warning toast, disables already-added cards, and supports removing one item or clearing all items.
3. **Clean responsive UI with feedback** — Includes a sticky navbar with mobile hamburger menu, a two-tone hero section, a shared orange-pink-violet gradient theme, a loading state while data is fetched, and toast notifications for stack actions.

## Screenshots

| Full UI | Mobile Navbar |
| --- | --- |
| ![Full UI](./ui/full.png) | ![Mobile Navbar](./ui/hamburger.png) |

| Your Stack (Empty) | Your Stack (With Items) |
| --- | --- |
| ![Your Stack Empty](./ui/YourStack-without.png) | ![Your Stack With Items](./ui/YourStack-with.png) |

## React Questions & Answers

**1. What is JSX, and why is it used in React?**  
JSX is a syntax that lets us write HTML-like code inside JavaScript. It is used in React because it makes the UI structure easy to read and write, and React converts it into JavaScript that creates the interface.

**2. What is the difference between props and state?**  
Props are data passed from a parent component to a child component, and the child should not change them. State is data managed inside a component that can change over time, and when state changes the component re-renders.

**3. What does the `useState` hook do, and where did you use it in this project?**  
`useState` creates a state variable and a function to update it. In this project, I used it in `App.jsx` for `technologies`, `loading`, and `stack`, and in `Navbar.jsx` for the mobile menu `open` state.

**4. What does the `useEffect` hook do, and why did you need it to load the JSON data?**  
`useEffect` runs side-effect code after rendering. I used it to fetch `technologies.json` once when the app loads, then store the data in state so the technology cards can be displayed.

**5. Why does every item in a `.map()` list need a unique `key` prop?**  
A unique `key` helps React identify which list item is which when the list changes. This makes updates more accurate and efficient when items are added, removed, or reordered.

**6. What is conditional rendering? Show one place you used it.**  
Conditional rendering means showing different UI based on a condition. In `YourStack.jsx`, I used it to show an empty message when no technology is selected:

```jsx
{count === 0 ? (
  <div className="...">Your stack is empty.</div>
) : (
  <ul>...</ul>
)}
```

**7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?**  
A parent passes data to a child through props. A child sends something back by calling a function that the parent passed as a prop. For example, `App.jsx` passes `tech` and `onAdd` to `TechCard.jsx`, and when the button is clicked the card calls `onAdd(tech)` so the parent can update the stack.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
