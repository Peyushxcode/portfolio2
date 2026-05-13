# 🚀 Peyush Sharma — Space Portfolio

A cinematic, fully responsive developer portfolio with a deep-space / astronaut theme.
Built with **React.js**, **Tailwind CSS**, and vanilla CSS animations.

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html
│   └── Peyush_Sharma_Resume.pdf   ← DROP YOUR RESUME HERE
│
├── src/
│   ├── data/
│   │   └── config.js              ← ALL CONTENT LIVES HERE — edit this file only
│   │
│   ├── context/
│   │   └── ThemeContext.js        ← Dark / Light theme state
│   │
│   ├── hooks/
│   │   └── index.js               ← useScrolled, useInView, useTypewriter, useMouseGlow
│   │
│   ├── styles/
│   │   └── globals.css            ← Tailwind + all custom keyframes + utility classes
│   │
│   ├── components/
│   │   ├── UI/
│   │   │   ├── StarCanvas.js      ← Animated star field + shooting stars (canvas)
│   │   │   ├── CustomCursor.js    ← Custom dot + ring cursor
│   │   │   ├── ScrollProgress.js  ← Top progress bar
│   │   │   ├── LoadingScreen.js   ← Rocket launch loader
│   │   │   ├── SectionReveal.js   ← Fade-up on scroll wrapper
│   │   │   └── SectionHeading.js  ← Reusable section title
│   │   │
│   │   ├── Navbar/Navbar.js       ← Glassmorphic sticky nav + theme toggle + resume btn
│   │   ├── Hero/Hero.js           ← Astronaut, typewriter, CTA buttons, floating planets
│   │   ├── About/About.js         ← Mission profile, bio, feature cards
│   │   ├── Skills/Skills.js       ← Animated skill cards with progress bars
│   │   ├── Projects/Projects.js   ← Hover-tilt project cards with GitHub + demo links
│   │   ├── Achievements/          ← Badge cards + competitive stats banner
│   │   ├── Timeline/Timeline.js   ← Vertical mission timeline
│   │   ├── Contact/Contact.js     ← Radar decoration, form, copy-email, social links
│   │   └── Footer/Footer.js       ← Links, copyright, back-to-top
│   │
│   ├── App.js                     ← Root — LoadingScreen gate + ThemeProvider + layout
│   └── index.js                   ← React DOM entry
│
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start
```

App runs at **http://localhost:3000**

---

## 🎨 Customisation

Everything — name, bio, skills, projects, links, resume path — lives in one file:

```
src/data/config.js
```

Just edit that file. No other file needs to change for content updates.

### Add your resume PDF

Drop your resume into:
```
public/Peyush_Sharma_Resume.pdf
```

The `PERSONAL.resumeFile` key in `config.js` already points there.

---

## 🌗 Theme

- **Dark Space Mode** (default) — deep navy `#020817` background
- **Light Cosmic Mode** — soft `#f0f8ff` background

Toggle is in the Navbar. Preference is saved to `localStorage`.

---

## 🌐 Deployment — Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo to vercel.com for auto-deploys on push
```

No extra config needed — Vercel auto-detects Create React App.

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| react, react-dom | Core framework |
| react-scripts | CRA build tooling |
| tailwindcss | Utility CSS |
| postcss, autoprefixer | CSS processing |

All animations are native CSS + requestAnimationFrame — no heavy animation libraries required.

---

## ✨ Features

- 🚀 Rocket launch loading screen
- 🌌 Animated star field + shooting stars (canvas)
- 👨‍🚀 Floating astronaut with parallax feel
- ⌨️ Typewriter cycling taglines
- 🌗 Dark / Light theme with smooth transition
- 🪐 Floating decorative planets
- 📡 Radar animation in contact section
- 🖱️ Custom dot + ring cursor (desktop)
- 📊 Scroll progress indicator
- 🎯 Scroll-triggered fade-up animations
- 📱 Fully responsive (mobile hamburger menu)
- ⬇️ Resume download button in Navbar + Hero
- 📋 Copy-to-clipboard email button
- ✅ Contact form with success state
- 🔗 All social links configurable from config.js
