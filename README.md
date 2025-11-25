# **NULL VAULT — README**

A responsive, hacker‑themed React + Vite web platform designed to help learners quickly revise the toughest C programming concepts and practice debugging through an interactive coding challenge game.

---

# **📌 Project Overview**

**NULL VAULT** is a minimal, fast, and structured C-learning platform built for students preparing for technical interviews. It combines:

* A **Concept Learning Dashboard** with clean, concise explanations of C’s hardest topics.
* A **Coding Challenge Game** where users debug broken C programs under time pressure.

The goal is simple: **help learners brush up C concepts quickly without reading long chapters.**

---

# **🎯 Core Features**

## **1. Landing Page**

* Dark-green hacker theme with neon text.
* Clean brand identity: **NULL VAULT**.
* Two main actions:

  * **Concept Learning**
  * **Coding Challenge Game**
* Buttons animate/pop on hover.
* Fully responsive.

## **2. Concept Learning Dashboard**

Vertical collapsible menu covering 5 notoriously difficult C concepts:

* Pointer-to-Pointer
* Function Pointers
* Array–Pointer Equivalence
* Structs with Pointers / Nested Structs
* Const Correctness

Each section includes:

* Crisp explanations
* Real code examples
* Common mistakes
* Space for diagrams

## **3. Coding Challenge Game**

A lightweight debugging simulator:

* 5 broken C code challenges
* Difficulty indicators (Easy/Medium/Hard)
* Countdown timer
* Submit + Hint buttons
* Local scoring system
* End screen with **Try Again** / **Exit**

## **4. Static Header + Footer**

* Header: Home | About | Info (with pop-out hover)
* Footer: © 2025 NULL VAULT. All rights reserved.

## **5. Additional Pages**

### **About**

Explains platform purpose + feature flashcards.

### **Info**

Team member flashcards:

* Thushar Suvarna — NNM24CS273
* Yashwanth K Acharya — NNM24CS296
* Tilva Fenil — NNM24CS275
* Vansh Shetty — NNM24CS286

---

# **🛠️ Tech Stack**

* **React + Vite** (Fast dev + build)
* **React Router** (Navigation)
* **CSS Modules / Tailwind** (Styling)
* **Local JSON** (Challenge storage)
* Deployable on **Vercel** or **Netlify**

---

# **📂 Folder Structure (Recommended)**

```
null-vault/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── FlashCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Info.jsx
│   │   ├── ConceptDashboard.jsx
│   │   └── GameDashboard.jsx
│   ├── data/
│   │   └── challenges.json
│   ├── styles/
│   │   ├── global.css
│   │   └── theme.css
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
└── vite.config.js
```

---

# **🚀 Running the Project**

## **Install dependencies**

```
npm install
```

## **Start local development**

```
npm run dev
```

## **Build for deployment**

```
npm run build
```

---

# **📌 Future Scalability**

NULL VAULT is designed to grow with:

* More advanced C topics
* Adaptive learning mode
* Advanced debugging simulator (gdb-like)
* "Explain My Code" AI assistant
* Backend expansion (cloud user profiles, leaderboards, analytics)

---

# **📢 Contribution Guidelines**

1. Keep UI clean and readable.
2. Maintain the hacker-themed consistency.
3. Ensure all content stays minimal and interview-focused.
4. Code examples must be correct and tested.
5. Follow modular folder structure.

---

# **📄 License**

MIT License — Open for educational and development use.

---

# **💬 Contact / Team**

For updates or collaboration:

* Thushar Suvarna (NNM24CS273)
* Yashwanth K Acharya (NNM24CS296)
* Tilva Fenil (NNM24CS275)
* Vansh Shetty (NNM24CS286)

---

# **🔥 Summary**

NULL VAULT is a fast, minimal, and practical C-learning tool built around the needs of interview‑focused learners. It balances structured concept revision with a simple yet effective debugging game — all wrapped in an immersive hacker-style UI.

Perfect for brushing up before coding rounds or tech interviews.
