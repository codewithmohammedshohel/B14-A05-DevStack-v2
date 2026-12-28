# Dev Stack Builder

A clean, responsive web app for exploring popular development technologies and building your own ideal stack. Browse technologies across frontend, backend, database, language, styling, DevOps, and tools — then add your favorites to a personal "Your Stack" sidebar.

**Live Site:** https://codewithmohammedshohel.github.io/B14-A05-DevStack-v2/  
**GitHub Repository:** https://github.com/codewithmohammedshohel/B14-A05-DevStack-v2

## Technologies Used

- React.js
- Vite
- Tailwind CSS
- React-Toastify
- JavaScript (ES6+)
- JSON (local data)

## Features

1. **Explore technologies in a responsive card grid** — 15 technologies are loaded from a local JSON file and displayed as cards with icon, badge, category, difficulty, rating, and an "Add to Stack" action.
2. **Build your own stack with smart controls** — Add technologies to the "Your Stack" sidebar, prevent duplicates with a warning toast, disable added cards, and remove items individually or clear the whole stack at once.
3. **Polished, responsive UI with feedback** — Sticky navbar with mobile hamburger menu, two-tone hero section, a shared orange-pink-violet brand gradient, loading state while data is fetched, and React-Toastify notifications for every stack action.

## Project Highlights

- Data is fetched from `public/technologies.json` using `useEffect` (not hardcoded in components).
- The brand gradient is defined once in `src/index.css` as `--brand-gradient`, so the whole theme can be updated from a single place.
- Responsive layout: 1-column cards on mobile, 2 on tablet, 3 on desktop, with the stack panel beside the grid on large screens.

## React Questions & Answers

**1. What is JSX, and why is it used in React?**  
JSX is a syntax that lets us write HTML-like code inside JavaScript. It is used in React because it makes UI structure easy to read and write, and React turns it into JavaScript that creates the interface.

**2. What is the difference between props and state?**  
Props are data passed from a parent component to a child component, and the child should not change them. State is data managed inside a component that can change over time, and when state changes the component re-renders.

**3. What does the `useState` hook do, and where did you use it in this project?**  
`useState` creates a state variable and a function to update it. In this project I used it in `App.jsx` for `technologies`, `loading`, and `stack`, and in `Navbar.jsx` for the mobile menu `open` state.

**4. What does the `useEffect` hook do, and why did you need it to load the JSON data?**  
`useEffect` runs side-effect code after rendering. I used it to fetch `technologies.json` once when the app loads, then save the data into state so the cards can be displayed.

**5. Why does every item in a `.map()` list need a unique `key` prop?**  
A unique `key` helps React track which list item is which when the list changes. This makes updates more accurate and efficient, especially when items are added, removed, or reordered.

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
