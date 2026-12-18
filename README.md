# 💼 Jainish Devpura | Developer Portfolio

### Full Stack & AI Developer Portfolio built with Next.js 16, React 19 and Tailwind CSS

🔗 **Live Site:** [portfolio-theta-ruddy-65.vercel.app](https://portfolio-theta-ruddy-65.vercel.app/)

A responsive, single-page portfolio that presents my projects, experience, skills and certifications. The site is built with the Next.js App Router and styled with Tailwind CSS v4 and Framer Motion, and all of its content comes from one typed data file, so updating the portfolio never means touching the components.

---

## 📸 Preview

<img width="1917" height="903" alt="image" src="https://github.com/user-attachments/assets/d3c74cc0-223a-4fe6-825a-45386013d3c7" />


---

## 📌 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Sections](#-sections)
- [Project Structure](#-project-structure)
- [Getting Started](#️-getting-started)
- [Customizing the Content](#️-customizing-the-content)
- [Deployment](#-deployment)
- [Author](#-author)

---

## ✨ Features

- 🧭 **Single-page layout** with a sticky navbar and smooth section navigation
- ⌨️ **Command palette** (`Ctrl + K` / `Cmd + K`) to jump to any section or project
- 🔎 **Searchable, filterable projects** with category filters (AI, Full Stack, Backend, APIs, Hackathon)
- 📖 **Expandable case studies** for each project: problem, solution, architecture, challenges and roadmap
- 🎞️ **Smooth animations** with Framer Motion, including a scroll progress bar and rotating role titles
- ⏳ **Loading screen** shown on first visit
- 🖱️ **Custom cursor** on desktop
- 🟩 **GitHub section** with a live contribution graph and links to every project repository
- 💻 **Terminal-style 404 page** with commands such as `help`, `about`, `projects` and `home`
- 📄 **Resume download** button
- 🔍 **SEO ready** with page metadata, Open Graph tags, `sitemap.xml` and `robots.txt`
- 📱 **Fully responsive** from mobile to desktop
- 🗂️ **Data-driven content** managed from a single file

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Geist and Geist Mono (`next/font`) |
| Linting | ESLint |
| Deployment | Vercel |

---

## 🧩 Sections

| Section | What it shows |
|---|---|
| **Hero** | Name, rotating role titles, tagline, resume and social links |
| **About** | Professional summary, strengths and quick stats |
| **Skills** | Languages, frontend, backend, databases, AI and developer tools |
| **Experience** | Internship experience with responsibilities and tech used |
| **Projects** | Featured projects with live and GitHub links and case studies |
| **GitHub** | Contribution graph and repository links |
| **Education & Certifications** | Degree, schooling and certifications |
| **Contact** | Email, phone and social links |

---

## 📂 Project Structure

```
Main-Portfolio/
│
├── public/
│   ├── Jainish_Devpura_Resume.pdf   # Resume served by the Resume button
│   ├── profile.png
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Metadata, fonts and global layout
│   │   ├── page.tsx                 # Home page that assembles all sections
│   │   ├── not-found.tsx            # Terminal-style 404 page
│   │   ├── sitemap.ts               # Sitemap generation
│   │   └── globals.css              # Tailwind and theme styles
│   │
│   ├── components/
│   │   ├── sections/                # About, Skills, Experience, Projects, ...
│   │   └── ui/                      # Navbar, Footer, CommandPalette, LoadingScreen, ...
│   │
│   └── data/
│       └── portfolioData.ts         # All portfolio content lives here
│
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

**Prerequisite:** Node.js 20 or later

**1. Clone the repository**

```bash
git clone https://github.com/Jainishd24/Main-Portfolio.git
```

**2. Move into the project**

```bash
cd Main-Portfolio
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open** [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

---

## ✏️ Customizing the Content

Almost everything shown on the site is defined in **`src/data/portfolioData.ts`**:

- `profile`: name, titles, tagline, contact links and summary
- `skills`: skill categories and items
- `experience`: roles, dates and highlights
- `projects`: project details, links, tech stack and case studies
- `education` and `certifications`
- `navLinks`: navigation items

**To update the resume**, replace `public/Jainish_Devpura_Resume.pdf` and keep the same file name, so the Resume button keeps working.

**To update SEO details**, edit the `metadata` object in `src/app/layout.tsx` and the URL in `src/app/sitemap.ts`.

---

## 🚀 Deployment

The site is deployed on **Vercel** and connected to this repository, so every push to the main branch triggers a new deployment automatically.

To deploy your own copy:

1. Fork or clone this repository.
2. Import it on [vercel.com/new](https://vercel.com/new).
3. Keep the default Next.js settings and click **Deploy**.

No environment variables are required.

---

## 👨‍💻 Author

**Jainish Devpura**

Final-year B.Tech Computer Science student at NMIMS MPSTME, Shirpur.

- GitHub: [Jainishd24](https://github.com/Jainishd24)
- LinkedIn: [jainish-devpura](https://www.linkedin.com/in/jainish-devpura/)
- Email: jainishdevpura24@gmail.com

---

⭐ If you like this portfolio, consider giving the repository a star
