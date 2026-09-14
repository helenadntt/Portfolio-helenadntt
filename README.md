<div align="center">

# helenadntt.

### a digital diary of code, ideas, experiments & things I'm building.

<br />

[![Portfolio](https://img.shields.io/badge/Portfolio-6E0718?style=for-the-badge\&logo=vercel\&logoColor=F7F0E3)](https://helenadntt.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-24191A?style=for-the-badge\&logo=github\&logoColor=F7F0E3)](https://github.com/lenadntt)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-9E2635?style=for-the-badge\&logo=linkedin\&logoColor=F7F0E3)](https://www.linkedin.com/in/helenadntt)

<br />

`status: writing...`
`version: 0.1`
`last entry: 2026`

</div>

---

# 📖 About the project

**helenadntt.** is my personal portfolio — but I didn't want to build another portfolio.

I wanted to build a **digital diary**.

Instead of simply displaying projects as finished products, the idea is to document the process behind them:

```text
idea
 ↓
research
 ↓
attempt
 ↓
bug
 ↓
"why isn't this working?"
 ↓
another attempt
 ↓
solution
 ↓
what I learned
 ↓
final result
```

The portfolio is designed to be a living record of my journey through Computer Science.

It brings together:

* 💻 projects
* 🧠 experiments
* 🤖 Artificial Intelligence
* 📊 Data
* ⚙️ Backend development
* 🎓 university life
* ✦ personal notes
* 📝 technical decisions
* 🐛 bugs and mistakes
* 🚧 things that are still being built

The goal isn't to make the journey look perfect.

**The goal is to show the journey.**

---

## ✦ Why a diary?

Most portfolios answer:

> "What can you do?"

I wanted mine to also answer:

> "How do you think?"

> "How do you learn?"

> "What happens when something doesn't work?"

> "What did you build because you were curious?"

That's why the visual identity follows a **scrapbook / diary / editorial** concept.

The interface mixes:

* paper textures
* handwritten-style notes
* asymmetrical layouts
* diary entries
* technical references
* subtle animations
* personal photographs
* code-inspired details

The result is intentionally different from a traditional developer portfolio.

---

# 🗂️ Portfolio structure

The portfolio is organized as a digital diary.

```text
helenadntt.
│
├── 🏠 Home
│   ├── Introduction
│   ├── Project Archive
│   ├── About Me
│   ├── University
│   ├── Diary.AI
│   └── Contact
│
├── 💻 Projects
│   └── Individual project entries
│
├── 🎓 University
│   ├── Academic journey
│   ├── Subjects
│   ├── Technologies
│   ├── Experiences
│   └── Academic progress
│
└── 🤖 Diary.AI
    └── AI-powered portfolio assistant
```

---

# 🏠 Home

The homepage is designed as the first page of the diary.

It introduces who I am, what I'm interested in and what I'm currently building.

## ✦ Project Archive

A collection of projects and experiments.

Each project is intended to become more than a simple card.

The long-term goal is to turn each one into a complete case study documenting:

```text
Context
Problem
Idea
Research
Architecture
Implementation
Bugs
Technical decisions
Lessons learned
Final result
```

---

## ♡ About Me

A personal introduction to the person behind the code.

This section intentionally avoids turning the portfolio into a résumé.

It's about:

* curiosity
* learning
* problem solving
* technology
* interests
* the person behind the projects

---

# 🎓 University

A dedicated academic archive documenting my journey through Computer Science.

It includes information about:

* academic trajectory
* subjects
* technologies learned
* academic experiences
* progress
* projects
* university life

---

# 🤖 Diary.AI

One of the main experiments planned for the portfolio.

**Diary.AI** is an AI interface designed to understand and navigate the content of the portfolio.

The idea is simple:

> If this is a digital diary, why shouldn't the diary be able to talk back?

Possible questions:

```text
"What projects has Helena built?"

"What technologies does she use?"

"Tell me about her university experience."

"Which project involved AI?"

"What is she currently learning?"
```

The goal is to turn the portfolio from a static website into an **interactive experience**.

### Status

```text
🤖 Diary.AI
[████░░░░░░] loading...
```

---

# 🧰 Tech Stack

The portfolio is being built with modern web technologies.

| Technology      | Purpose                         |
| --------------- | ------------------------------- |
| ⚛️ React        | Component-based UI              |
| ▲ Next.js       | Application framework           |
| 🔷 TypeScript   | Type safety and maintainability |
| 🎨 Tailwind CSS | Styling and responsive layouts  |
| 🖼️ Next/Image  | Image optimization              |

### Core technologies

* React
* Next.js
* TypeScript
* Tailwind CSS

---

# 🤖 AI

The portfolio is also being designed around Artificial Intelligence.

## Diary.AI

The planned AI layer will allow visitors to interact with the portfolio through natural language.

The system is intended to answer questions about:

* projects
* technologies
* academic experiences
* current studies
* experiments
* technical decisions

The objective is not to add AI just for the sake of having AI.

**It should have a purpose.**

---

# 📁 Project architecture

The current project follows a modular Next.js structure.

```text
helenadntt/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   │
│   ├── university/
│   │   └── page.tsx
│   │
│   └── projects/
│       └── [slug]/
│           └── page.tsx
│
├── components/
│   ├── Navbar.tsx
│   ├── DiaryHero.tsx
│   ├── ProjectCard.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   │
│   └── university/
│       ├── UniversityHero.tsx
│       ├── AcademicStory.tsx
│       ├── AcademicRoadmap.tsx
│       ├── AcademicChecklist.tsx
│       ├── TechStack.tsx
│       ├── AcademicExperiences.tsx
│       ├── AcademicRecord.tsx
│       ├── DegreeStatus.tsx
│       └── UniversityPreview.tsx
│
├── data/
│   └── projects.ts
│
├── public/
│   ├── uniesp-logo.png
│   └── helena-about.png
│
├── package.json
├── tsconfig.json
└── README.md
```

The architecture is intentionally component-based so new diary sections and projects can be added without turning the codebase into one giant page.

---

# 🚀 Running locally

Want to open the diary locally?

### 1. Clone the repository

```bash
git clone https://github.com/lenadntt/helenadntt.git
```

### 2. Enter the project

```bash
cd helenadntt
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

---

# 🧪 Development workflow

The portfolio is being developed incrementally.

My current workflow is:

```text
Idea
 ↓
Design
 ↓
Code
 ↓
Test
 ↓
Break something
 ↓
Debug
 ↓
Learn
 ↓
Commit
 ↓
Deploy
```

Git is used to track the evolution of the project.

Example:

```bash
git add .
git commit -m "feat: add university archive"
git push
```

The project is connected to deployment so new versions can be published as development continues.

---

# 🎨 Design system

The visual identity is based on an **old diary / scrapbook** aesthetic.

## Main colors

| Name        | Hex       |
| ----------- | --------- |
| Paper       | `#E8D8B8` |
| Light Paper | `#F7F0E3` |
| Dark Paper  | `#C7B18F` |
| Burgundy    | `#6E0718` |
| Dark Wine   | `#4A0612` |
| Warm Red    | `#9E2635` |
| Ink         | `#24191A` |

## Visual language

```text
📖 diary
✎ handwritten notes
📎 scrapbook elements
♡ personal details
💻 technical references
🤖 AI experiments
🧪 laboratory feeling
```

The design is intentionally imperfect.

Cards can rotate.

Notes can look handwritten.

Sections don't always follow symmetrical layouts.

The interface is supposed to feel **collected, not manufactured**.

---

# 📱 Responsive design

The portfolio is being designed to work across different screen sizes.

Target experiences:

* 🖥️ Desktop
* 💻 Laptop
* 📱 Mobile

Responsive layouts are implemented using Tailwind CSS breakpoints.

---

# 📌 Current status

## Version 0.1

The first version of the diary is currently being built.

### ✅ Implemented

* Next.js project structure
* Homepage
* Diary-inspired visual identity
* Navigation
* Hero section
* Project archive
* About Me
* Personal photo
* University page
* Academic sections
* Contact section
* Responsive layouts
* GitHub repository
* Initial deployment

### 🚧 In development

* Complete project case studies
* Project screenshots
* Technical decision documentation
* More university content
* Accessibility improvements
* Advanced animations
* Diary.AI
* Interactive experiments
* Easter eggs
* Data visualizations

---

# 📖 More diary entries

```text
[██████░░░░] loading...
```

More projects will be documented as case studies.

---

# 🤖 Diary.AI

```text
[████░░░░░░] loading...
```

AI-powered navigation and interaction with the portfolio.

---

# 🧪 Interactive experiments

```text
[███░░░░░░░] loading...
```

Small interactive experiences, experiments and technical Easter eggs.

---

# 🎮 Hidden things

```text
[██░░░░░░░░] loading...
```

There may or may not be things hidden around the diary.

**You'll have to look.**

---

# 📊 Data projects

```text
[████░░░░░░] loading...
```

Data analysis, visualization and AI-related experiments.

---

# ⚙️ Backend projects

```text
[████░░░░░░] loading...
```

APIs, databases, architecture and backend experiments.

---

# ✦ More case studies

```text
[██████░░░░] loading...
```

Projects will gradually receive deeper documentation.

---

# 🗺️ Roadmap

The roadmap will change as the project evolves.

## PHASE 01 — THE FIRST PAGE

```text
[x] Create the project
[x] Build the visual identity
[x] Build homepage
[x] Build About section
[x] Build University archive
[x] Create contact section
[x] Publish first version
```

## PHASE 02 — FILLING THE DIARY

```text
[ ] Add complete project case studies
[ ] Add project screenshots
[ ] Document technical decisions
[ ] Add more university content
[ ] Improve accessibility
[ ] Improve animations
```

## PHASE 03 — MAKE IT TALK

```text
[ ] Build Diary.AI
[ ] Connect AI to portfolio content
[ ] Add conversational interface
[ ] Create contextual project answers
```

## PHASE 04 — EXPERIMENT

```text
[ ] Interactive playgrounds
[ ] Easter eggs
[ ] Small games
[ ] Experimental UI
[ ] Data visualizations
[ ] More AI experiments
```

## PHASE 05 — KEEP WRITING

```text
[ ] New projects
[ ] New technologies
[ ] New experiments
[ ] New lessons
[ ] New versions
```

```text
[∞] Keep learning
```

---

# 📚 What I'm learning through this project

This portfolio is also a learning environment.

While building it, I'm practicing:

## Development

* React
* Next.js
* TypeScript
* Tailwind CSS
* Component architecture
* Responsive design
* Routing

## Engineering

* Git
* GitHub
* Deployment
* Project structure
* Code organization
* Debugging
* Version control

## Product & Design

* UX
* UI
* Visual identity
* Information architecture
* Interaction design
* Storytelling

## AI

* AI interfaces
* Prompt design
* AI-assisted experiences
* Portfolio knowledge systems

---

# 🧠 What I want this project to demonstrate

More than a list of technologies, I want this project to demonstrate **how I approach problems**.

### Curiosity

I like understanding how things work.

### Problem solving

I don't expect the first attempt to work.

### Learning by building

I understand things better when I build them.

### Documentation

A finished result is useful.

Understanding the process that produced it is even more useful.

### Experimentation

Not every idea needs to become a product.

Some ideas exist simply because they're interesting enough to try.

---

# 📸 Screenshots

Screenshots will be added as the interface evolves.

```text
┌─────────────────────────────────────┐
│                                     │
│       portfolio screenshot          │
│             loading...              │
│                                     │
└─────────────────────────────────────┘
```

---

# 🌱 Project philosophy

This portfolio is intentionally unfinished.

Not because it lacks direction.

Because the person building it is still learning.

The technologies will change.

The projects will change.

The design will change.

The ideas will change.

And hopefully, the code will get better too.

So this repository isn't just the source code for a website.

**It's a record of that evolution.**

---

# ✎ A note from the author

The portfolio is never really finished.

It's just the latest version of what I'm learning.

— Helena

---

<div align="center">

made with curiosity, monster & questionable debugging decisions.

<br />

**helenadntt © 2026**

</div>
