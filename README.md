# Paing Lin Hein — Developer Portfolio

Personal portfolio website for **Paing Lin Hein**, a Web & WordPress Developer specializing in modern WordPress ecosystems, React interfaces, and responsive web engineering.

## Live Demo
<!-- Add your deployed URL once live (e.g., Vercel, Netlify, or GitHub Pages) -->
[View Live Site](https://your-portfolio-url.com)

## Features
- **Hero Bento Layout** with glassmorphic cards and animated background
- **Skills & Tech Stack** overview
- **Interactive Career & Experience Tabs**
- **Resume Modal & PDF Download**
- **Contact Section**
- **Responsive Design** with Dark/Light mode support

## Tech Stack
- **React 19**
- **Vite 6**
- **Tailwind CSS 4**
- **Lucide React** (icons)

## Resume PDF

The résumé is served as a real PDF file at `/Paing-Lin-Hein-Resume.pdf`
(`public/Paing-Lin-Hein-Resume.pdf`), and it is also viewable inside the
"Preview CV" modal with Print / Copy Text / Download options.

- **Change the résumé content:** edit `profileData`, `experienceData`,
  `educationData`, and `projectsData` in `src/data/portfolioData.js`, then run
  `npm run generate-resume` (it also runs automatically before every
  `npm run build`).
- **Use your own designed PDF instead:** replace
  `public/Paing-Lin-Hein-Resume.pdf` with your file. Keep the same name, or
  change `resumeFileName` inside `profileData` to match your file name.
  "Download PDF" and "Open PDF" serve that file and only fall back to the
  generated PDF when it is missing.
- **Plain Markdown version:** `RESUME.md` holds the same content as Markdown.

## Project Structure
```text
public/
└── Paing-Lin-Hein-Resume.pdf   # Résumé file (npm run generate-resume)
scripts/
└── generate-resume.mjs         # Builds the résumé PDF from portfolioData
src/
├── components/   # UI sections (HeroBento, SkillsSection, CareerTabsSection, ResumeModal, etc.)
├── data/         # Portfolio content (portfolioData.js)
├── utils/        # Resume PDF builder + download helper
├── App.jsx
└── main.jsx
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build**
   ```bash
   npm run preview
   ```

6. **Regenerate the résumé PDF only**
   ```bash
   npm run generate-resume
   ```

## License
Personal portfolio project. Feel free to explore the code for inspiration.
