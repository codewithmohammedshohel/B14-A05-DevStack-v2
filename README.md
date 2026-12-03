# 🌍 Live Site: https://codewithmohammedshohel.github.io/B14-A05-DevStack-v2/

# 🧱 A-5 Dev Stack Builder Website

## 📅 Deadlines
- **60 Marks:** 13th September, 2026 (11:59 PM ⏱️)
- **50 Marks:** No deadline for 50 marks.
- **30 Marks:** Any time after the 60 marks window.

---

## 🚫 Key Rules
- Don't ask about mark distribution in the group. We don't provide it.
- Don't post assignment feedback after you receive it. If you face any problem or have any complaints, join a support session and discuss it.
- **Don't use any lorem ipsum text, rather use relevant and meaningful text content.**
- You can change the color if you want, but remember that it should not be a gobindo color.
- Use at least 8 git commits with meaningful messages.

---

## 🧩 Features & Requirements (50 Marks)

### 🧭 Navbar
- Navbar designed according to the UI.
- Left: brand logo + "Dev Stack" name.
- Center: nav links — Home, Technologies, Projects, About, Contact.
- Right: "Sign In" (text button) and "Sign Up" (filled pill button).
- Navbar stays sticky at the top while scrolling.

---

### 🍔 Mobile Navbar
- On small devices the navbar has three parts:
  - Left: hamburger menu icon
  - Center: brand logo
  - Right: Sign In and Sign Up buttons

![Hamburger menu](./ui/hamburger.png)

---

### 🎯 Banner / Hero
- Banner section includes:
  - Heading (two-tone: plain text + gradient text)
  - Description text
  - Two buttons — "Explore Technologies" (gradient) and "Learn More" (outlined)
  - Banner image

---

### 📦 JSON Data
Create 10-15 technology data with:
- id
- name
- category (Frontend / Backend / Database / Language / Styling / DevOps / Tools)
- description
- icon (image URL)
- rating (example: 4.8)
- difficulty (Beginner-Friendly / Intermediate / Advanced)
- badge (example: Popular, Fast, Essential, Containers)

**Example:**

```json
[
  {
    "id": "react",
    "name": "React",
    "category": "Frontend",
    "description": "A declarative, component-based JavaScript library for building modern user interfaces.",
    "icon": "https://icon.icepanel.io/Technology/svg/React.svg",
    "rating": 4.9,
    "difficulty": "Beginner-Friendly",
    "badge": "Popular"
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "category": "Database",
    "description": "A powerful, open-source object-relational database system with proven reliability.",
    "icon": "https://icon.icepanel.io/Technology/svg/PostgresSQL.svg",
    "rating": 4.9,
    "difficulty": "Intermediate",
    "badge": "Top SQL"
  }
]
```

🚩 You can take help of AI Systems for generating the JSON Data.

🚩 **Load the data from the JSON file — do not hardcode the array inside the component.**

---

### 🃏 Technology Cards
- Display all technologies in a 3-column layout (responsive: 1 column on mobile, 2 on tablet).
- Each card includes:
  - Icon
  - Badge
  - Name
  - Description
  - Category chip
  - Difficulty
  - Rating with a star
  - "Add to Stack" button

---

### 🧰 Your Stack Section (Sidebar)
- A "Your Stack" panel sits beside the technology grid.
- Shows a heading and the selected count — example: "2 Technology Selected".
- By default the panel shows an empty message.

| Empty state | With selected items |
| --- | --- |
| ![Your Stack empty](./ui/YourStack-without.png) | ![Your Stack with items](./ui/YourStack-with.png) |

---

### ➕ Add to Stack Functionality
- Clicking "Add to Stack" adds that technology to the "Your Stack" panel.
- Each stack item shows: icon, name, category, and a remove (✕) button.
- Stack layout: 1 column.
- **The same technology cannot be added twice.** Trying again shows a warning alert.

- Once added, that card's button becomes disabled and reads "✓ Added to Stack".

---

### ❌ Remove Functionality
- Clicking the ✕ button on a stack item removes only that item from the stack.
- "Remove All" button clears the whole stack at once.

---

### 🦶 Footer
- Footer designed based on the UI.
- Brand block: logo, name, short description, social links (GitHub, Twitter, LinkedIn).
- Three link groups: Product, Company, Legal.
- Bottom bar: copyright text + Privacy and Terms links.

---

### 📱 Responsive Design
- Fully responsive across mobile, tablet, and desktop.
- Follow standard responsive practices.

---

## 🚀 Challenges Part (10 Marks)

### 🔔 Use a NPM Package React-Toastify
- Use react-toastify to show alerts for: add to stack, duplicate add attempt, remove, and remove all.

---

### ⏳ Loading State
- Show a loading message/spinner while the JSON data is being fetched.
- Note: since the JSON is a local file, the loading state may only be visible for a few milliseconds and can be hard to catch on screen. That is completely fine — the requirement is that the loading state exists and works, not that it stays visible for long.

---

### 🎨 Gradient Brand Theme
- Use one shared gradient (orange → pink → violet) for the brand name, hero heading highlight, and primary buttons.
- Define the gradient in one place so the whole UI can be re-themed by changing a single value.

---

## 📂 GitHub Repository
- Create a beautiful GitHub Readme with the following description:
  - Name of your project
  - A little description
  - Technology that you use
  - 3 features about your project

- Also answer these React questions at the end of your Readme (write the answers in your own words, short and simple):
  1. What is JSX, and why is it used in React?
  2. What is the difference between props and state?
  3. What does the `useState` hook do, and where did you use it in this project?
  4. What does the `useEffect` hook do, and why did you need it to load the JSON data?
  5. Why does every item in a `.map()` list need a unique `key` prop?
  6. What is conditional rendering? Show one place you used it (example: the empty stack message).
  7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

---

## ⚙️ Technology You Can Use
- React.js
- Tailwind CSS, DaisyUI
- TypeScript / JavaScript (ES6+)
- React-Toastify (NPM Package)
- JSON (for technology data)
- Vite (build tool)

---

## ❓ Common FAQ

**1. Where can we deploy the site?** 
Anywhere you like — Netlify, Vercel, Cloudflare Pages, or any other host. There is no fixed platform.

**2. Do we have to use TypeScript?** 
No. You can use TypeScript or JavaScript. If you want to build the whole project in plain JavaScript, that is completely fine.

**3. Can we change the title, logo, and colors?** 
Yes. The project title, logo, and color scheme are all yours to change — just keep them relevant to the project. Don't use random or gobindo colors and don't put an unrelated title/logo.

**4. Where do we get the technology logos/icons?** 
You can use image URLs from Google or from anywhere you like. A good source with clean, ready-to-use tech logos is <https://techicons.dev/> — copy the icon URL from there and put it in your JSON data.

---

## 📤 What to submit:
- GitHub Repository Link:
- Live Site Link:

---

## 📌 About This Project

**Dev Stack Builder** is a React-based web app that lets developers explore modern technologies across frontend, backend, database, language, styling, DevOps, and tools, then assemble their own ideal development stack.

### 🛠️ Technologies Used
- React.js
- Vite
- Tailwind CSS
- React-Toastify
- JavaScript (ES6+)

### ✨ Key Features
1. Browse 15+ technologies in a responsive card grid with ratings, difficulty, and badges.
2. Add technologies to "Your Stack" sidebar with duplicate prevention and toast notifications.
3. Remove individual items or clear the whole stack at once.

### 📚 React Questions & Answers

**1. What is JSX, and why is it used in React?**
JSX is a syntax extension that lets you write HTML-like code inside JavaScript. React uses it to describe the UI structure in a readable way, which then gets compiled to `React.createElement` calls.

**2. What is the difference between props and state?**
Props are read-only data passed from a parent component to a child. State is data managed inside a component that can change over time and triggers re-renders when updated.

**3. What does the `useState` hook do, and where did you use it in this project?**
`useState` lets a functional component hold and update local state. I used it in `App.jsx` for `technologies`, `loading`, and `stack`, and in `Navbar.jsx` for the mobile menu open state.

**4. What does the `useEffect` hook do, and why did you need it to load the JSON data?**
`useEffect` runs side effects after render. I used it to fetch `/technologies.json` once on mount and store the result in state, so the component re-renders with the loaded data.

**5. Why does every item in a `.map()` list need a unique `key` prop?**
Keys help React identify which items changed, were added, or removed, so it can update the DOM efficiently and correctly instead of re-rendering everything.

**6. What is conditional rendering? Show one place you used it.**
Conditional rendering shows UI based on a condition. Example: in `YourStack.jsx`, when `count === 0` it shows "Your stack is empty." instead of the item list.

**7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?**
Data flows down via props. A child sends data back by calling a callback function passed from the parent as a prop (e.g., `onAdd`, `onRemove`).

---

## 📦 Technologies Used (Project)
- React.js
- Vite
- Tailwind CSS
- React-Toastify
- JavaScript (ES6+)

## ✨ Key Features (Summary)
1. **Browse technologies** — 15+ tech cards in a responsive 3-column grid with ratings, difficulty badges, and "Add to Stack" buttons. Data loaded from `public/technologies.json` via `useEffect`.
2. **Your Stack sidebar** — Add technologies with duplicate prevention, remove individual items or clear all at once. Toastify notifications for add, duplicate, remove, and remove-all actions. Empty state when no items selected.
3. **Beautiful UI** — Sticky gradient-brand navbar, two-tone hero heading, cohesive orange→pink→violet gradient throughout, responsive design across mobile/tablet/desktop, footer with social links.

---

## 📂 Project Structure
```
B14-A05-DevStack/
├── public/
│   ├── technologies.json   # 15 technology entries
│   └── ...
├── src/
│   ├── main.jsx           # Entry point
│   ├── App.jsx           # Main app with state & fetch
│   ├── index.css         # Tailwind + brand gradient variable
│   ├── components/
│   │   ├── Navbar.jsx    # Sticky navbar + mobile hamburger
│   │   ├── Hero.jsx      # Hero with gradient heading & buttons
│   │   ├── TechCard.jsx  # Card UI + Add to Stack
│   │   ├── YourStack.jsx # Sidebar with empty/with items
│   │   └── Footer.jsx    # Footer
│   └── ...
├── ui/                   # Reference screenshots
├── ui/full.png
├── ui/hamburger.png
├── ui/YourStack-with.png
├── ui/YourStack-without.png
├── assets/
├── .gitignore
├ package.json
├ vite.config.js
└── README.md

---

## 🎨 Brand Gradient
Shared gradient defined once in `src/index.css`:
```css
--brand-gradient: oklch(70% 0.2 340) oklch(80% 0.15 300) oklch(75% 0.2 270);
.brand-gradient { background: var(--brand-gradient); }
.brand-gradient-text { background: var(--brand-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
```

Gradient colors: Orange → Pink → Violet (beautiful across light/dark modes).

---

## 📸 Screenshots (Reference)
| Screenshot | Description |
| --- | --- |
| ![Full UI](./ui/full.png) | Complete UI reference |
| ![Hamburger menu](./ui/hamburger.png) | Mobile navbar state |
| ![Your Stack empty](./ui/YourStack-without.png) | Sidebar empty state |
| ![Your Stack with items](./ui/YourStack-with.png) | Sidebar with selected techs |

---

## 📦 Available Scripts
In the project directory, you can run:

| Script | Description |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

---

## 🐛 Known & Expected Notes
- Loading state: JSON is local, so the spinner may flash for only a few ms — the `useEffect` + `loading` state is still required per the spec.
- The gradient is defined as a CSS variable `--brand-gradient` in `src/index.css` so one change re-thems the entire UI.
- Technologies use `cdn.simpleicons.org` icon URLs for fast, reliable icon loading.
- React-Toastify handles all user feedback: add, duplicate attempt, remove, remove all.
- Duplicate prevention: same tech cannot be in the stack twice; button becomes "✓ Added" after adding.
- Remove All clears the entire stack at once.
- 11 meaningful git commits made (exceeds the ≥8 requirement).

---

## 🚀 Deployment Options
- **Vercel:** `vercel deploy` or connect repo auto-deploy
- **Netlify:** drag `dist/` folder or connect GitHub repo
- **Cloudflare Pages:** deploy Worker + Assets
- Any host that serves static SPAs works fine.

---

## 📌 About Me / Author
This project was built as Assignment A-5 for Programming Hero Batch-14. It demonstrates mastery of React fundamentals (JSX, useState, useEffect, props, conditional rendering, keys), Tailwind CSS styling, responsive design, local JSON data loading, and user-state management with Toastify.

Created with ❤️ using React + Vite + Tailwind CSS.