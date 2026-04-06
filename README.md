<div align="center">

<br/>

```
██████╗ ███████╗███████╗██╗   ██╗███╗   ███╗███████╗██╗ ██████╗ 
██╔══██╗██╔════╝██╔════╝██║   ██║████╗ ████║██╔════╝██║██╔═══██╗
██████╔╝█████╗  ███████╗██║   ██║██╔████╔██║█████╗  ██║██║   ██║
██╔══██╗██╔══╝  ╚════██║██║   ██║██║╚██╔╝██║██╔══╝  ██║██║▄▄ ██║
██║  ██║███████╗███████║╚██████╔╝██║ ╚═╝ ██║███████╗██║╚██████╔╝
╚═╝  ╚═╝╚══════╝╚══════╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝╚═╝ ╚══▀▀═╝ 
```

### 🤖 AI-Powered Resume Analyzer · ATS Scorer · Career Intelligence

<br/>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PDF.js](https://img.shields.io/badge/PDF.js-3.11-red?style=for-the-badge&logo=adobe&logoColor=white)](https://mozilla.github.io/pdf.js/)
[![No Dependencies](https://img.shields.io/badge/Dependencies-ZERO-00C853?style=for-the-badge)](.)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

<br/>

> **Analyze resumes like a Senior Recruiter, ATS System & HR Manager — all in one tool.  
> Zero backend. Zero API keys. 100% client-side.**

<br/>

![ResumeIQ Banner](https://img.shields.io/badge/⚡_Live_Preview-Open_in_Browser-6366f1?style=for-the-badge)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🚀 Demo](#-demo)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ How It Works](#️-how-it-works)
- [📊 JSON Output Schema](#-json-output-schema)
- [🎨 UI Components](#-ui-components)
- [📄 File Upload Support](#-file-upload-support)
- [🔍 ATS Scoring Logic](#-ats-scoring-logic)
- [💼 Job Role Matching](#-job-role-matching)
- [🚀 Getting Started](#-getting-started)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎯 Core Analysis
- ✅ **ATS Score** (0–100) with animated SVG gauge
- ✅ **Experience Level** detection (Beginner / Intermediate / Advanced)
- ✅ **Candidate Summary** auto-generated from resume content
- ✅ **Technical Skills** extraction (40+ languages, frameworks & tools)
- ✅ **Soft Skills** detection (20+ behavioral competencies)

</td>
<td width="50%">

### 📈 Career Intelligence
- 🔥 **Missing Skills** based on current industry trends
- 💪 **Strengths** analysis with contextual reasoning
- ⚠️ **Weaknesses** identification with honest feedback
- 💡 **Actionable Suggestions** (6 specific improvement tips)
- 🎯 **Top 5 Job Roles** with percentage match score

</td>
</tr>
<tr>
<td width="50%">

### 📂 File Support
- 📄 **PDF Upload** — multi-page PDF text extraction via PDF.js
- 📝 **TXT Upload** — plain text resume files
- 🖱️ **Drag & Drop** — drop file directly onto upload zone
- 📋 **Paste Text** — direct textarea input fallback
- 🔍 **Live Preview** — see extracted text before analyzing

</td>
<td width="50%">

### 🎨 Premium UI/UX
- 🌙 **Dark Glassmorphic Design** with animated orb backgrounds
- ⚡ **Animated Loading** with multi-step progress indicator
- 🔧 **Raw JSON Output** — toggle to see full structured data
- 📱 **Fully Responsive** — works on all screen sizes
- 🔢 **Animated ATS Circle** — smooth number + ring animation

</td>
</tr>
</table>

---

## 🚀 Demo

### Upload & Analyze Flow

```
┌─────────────────────────────────────────────┐
│           📎 Upload Resume  ✏️ Paste Text    │  ← Tab Switcher
├─────────────────────────────────────────────┤
│                                             │
│    📂  Drop your resume here                │  ← Drag & Drop Zone
│        or click to browse files             │
│        [ PDF ]  [ TXT ]                     │
│                                             │
├─────────────────────────────────────────────┤
│  ✅ resume.pdf · 142 KB                     │  ← File Info Card
│  Text Extracted Successfully · 3,421 chars  │
├─────────────────────────────────────────────┤
│           [ ⚡ Analyze Resume ]              │  ← CTA Button
└─────────────────────────────────────────────┘
```

### Results Dashboard

```
┌────────────────┬────────────────┬────────────────────────────┐
│   ATS Score    │ Exp. Level     │   Candidate Summary        │
│                │                │                            │
│    ⬤  94       │  🚀            │  Experienced Full Stack... │
│   /100         │  Intermediate  │  5+ years · React, Node... │
│  Excellent 🏆  │  ■ ■ □         │                            │
└────────────────┴────────────────┴────────────────────────────┘
┌─────────────────────────┬──────────────────────────────────┐
│  💻 Technical Skills    │  🤝 Soft Skills                  │
│  JavaScript  React.js   │  Leadership  Communication        │
│  Node.js     Docker     │  Agile  Problem Solving           │
│  PostgreSQL  AWS ...    │  Teamwork  Mentoring              │
└─────────────────────────┴──────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│  🔥 Missing Skills (Industry Trending)                        │
│  System Design  LLM Integration  Terraform  Monitoring       │
└──────────────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────────────┐
│  🎯 Recommended Job Roles                                     │
│  #1 Full Stack Developer    100% match                        │
│  #2 Backend Engineer         86% match                        │
│  #3 Frontend Developer       71% match                        │
│  #4 DevOps / Cloud Engineer  50% match                        │
│  #5 Product Engineer         43% match                        │
└──────────────────────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

| Technology | Purpose | Version |
|:---:|:---|:---:|
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?logo=html5&logoColor=white) | App structure & semantic markup | HTML5 |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?logo=css3&logoColor=white) | Premium glassmorphic styling | CSS3 |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?logo=javascript&logoColor=black) | Analysis engine + render logic | ES2022 |
| ![PDF.js](https://img.shields.io/badge/-PDF.js-red?logo=adobe&logoColor=white) | PDF text extraction | 3.11.174 |
| ![Google Fonts](https://img.shields.io/badge/-Google_Fonts-4285F4?logo=google&logoColor=white) | Inter + JetBrains Mono | — |

> 💡 **Zero npm packages. Zero build tools. Zero backend.** Open `index.html` and go.

---

## 📁 Project Structure

```
📦 ResumeIQ/
├── 📄 index.html          # Main app shell — structure + all UI sections
├── 🎨 style.css           # Premium dark theme — glassmorphism, animations
├── 🧠 analyzer.js         # Core engine — AI analysis, PDF parsing, rendering
└── 📖 README.md           # You are here!
```

### File Responsibilities

```
index.html
├── Header (logo + AI badge)
├── Hero section (title + description)
├── Input Card
│   ├── Tab Switcher (Upload / Paste)
│   ├── Upload Tab (file input + drag-drop zone + preview)
│   └── Paste Tab (textarea + char counter)
├── Loading State (spinner + step indicators)
└── Results Section
    ├── Stats Row (ATS score, experience, summary)
    ├── Skills (technical + soft)
    ├── Strengths & Weaknesses
    ├── Missing Skills
    ├── Recommended Job Roles
    ├── Actionable Suggestions
    └── Raw JSON Output

analyzer.js
├── State Management (tab, extracted text, file ready)
├── Tab Switcher (switchTab, updateHint)
├── File Handlers (drag-drop, file select, processFile)
├── PDF Extractor (PDF.js integration, page-by-page extraction)
├── TXT Extractor (FileReader API)
├── Analysis Engine
│   ├── extractTechSkills()    — 40+ keyword detection
│   ├── extractSoftSkills()    — 20+ behavioral signals
│   ├── estimateYears()        — experience duration parsing
│   ├── getMissingSkills()     — trending gaps analysis
│   ├── analyzeStrengths()     — positive signal detection
│   ├── analyzeWeaknesses()    — gap identification
│   ├── buildSuggestions()     — actionable tips generator
│   ├── calcATSScore()         — multi-factor ATS calculation
│   ├── recommendRoles()       — keyword-based role matching
│   └── buildSummary()        — auto-summary generation
└── Render Engine
    ├── renderResults()
    ├── animateATSScore()      — SVG circle + number animation
    ├── renderTags()           — skill badge renderer
    ├── renderRoles()          — job role cards
    └── renderSuggestions()    — numbered suggestion list
```

---

## ⚙️ How It Works

```mermaid
graph TD
    A[User Opens App] --> B{Choose Input Method}
    B -->|Upload Tab| C[Drop PDF or TXT File]
    B -->|Paste Tab| D[Paste Resume Text]
    C --> E{File Type?}
    E -->|PDF| F[PDF.js Extracts Page Text]
    E -->|TXT| G[FileReader Reads Text]
    F --> H[Preview Extracted Text]
    G --> H
    D --> I[Character Counter Updates]
    H --> J[Click Analyze Resume]
    I --> J
    J --> K[Simulated AI Loading Animation]
    K --> L[performAnalysis engine]
    L --> M[Extract Tech Skills]
    L --> N[Extract Soft Skills]
    L --> O[Estimate Experience Years]
    L --> P[Calculate ATS Score]
    L --> Q[Find Missing Skills]
    L --> R[Detect Strengths & Weaknesses]
    L --> S[Match Job Roles]
    L --> T[Build Summary + Suggestions]
    M & N & O & P & Q & R & S & T --> U[Render Results Dashboard]
    U --> V[Show JSON Output]
```

---

## 📊 JSON Output Schema

Every analysis produces a clean, structured JSON object:

```json
{
  "summary": "A growing developer with solid foundational skills and 5+ years of experience. Proficient in React.js, Node.js, Python, PostgreSQL with a focus on building real-world solutions.",

  "skills": {
    "technical": [
      "JavaScript", "TypeScript", "React.js", "Node.js",
      "Python", "PostgreSQL", "MongoDB", "Redis",
      "Docker", "AWS", "GraphQL", "CI/CD"
    ],
    "soft": [
      "Leadership", "Communication", "Problem Solving",
      "Agile Methodology", "Teamwork", "Mentoring"
    ]
  },

  "missing_skills": [
    "System Design",
    "LLM Integration",
    "Testing (Jest/Pytest)",
    "Terraform",
    "Monitoring (Prometheus/Grafana)"
  ],

  "strengths": [
    "Broad technical stack covering multiple layers of development",
    "Demonstrates leadership and senior-level ownership",
    "5+ years of hands-on industry experience",
    "Professional certifications or industry recognition",
    "Experience with scaled, production-grade systems"
  ],

  "weaknesses": [
    "No portfolio URL or GitHub link provided",
    "LinkedIn profile not referenced",
    "Resume could benefit from stronger keyword optimization"
  ],

  "suggestions": [
    "Quantify every achievement — add numbers, percentages, and business impact.",
    "Add GitHub profile link and LinkedIn URL in your header section.",
    "Tailor your resume keywords to each specific job description.",
    "Use active verbs for all bullets: Built, Designed, Led, Optimized.",
    "Obtain at least one cloud certification (AWS, GCP, Azure).",
    "Ensure your resume is no longer than 2 pages as a clean PDF."
  ],

  "ats_score": 94,

  "recommended_job_roles": [
    { "rank": 1, "role": "Full Stack Developer",    "match": "100% match" },
    { "rank": 2, "role": "Backend Engineer",         "match": "86% match"  },
    { "rank": 3, "role": "Frontend Developer",       "match": "71% match"  },
    { "rank": 4, "role": "DevOps / Cloud Engineer",  "match": "50% match"  },
    { "rank": 5, "role": "Product Engineer",         "match": "43% match"  }
  ],

  "experience_level": "Intermediate"
}
```

---

## 🎨 UI Components

### Design System

```css
/* Color Palette */
--bg:       #050814     /* Deep space background         */
--accent:   #6366f1     /* Indigo primary                */
--accent2:  #8b5cf6     /* Purple secondary              */
--success:  #10b981     /* Emerald green                 */
--warning:  #f59e0b     /* Amber warning                 */
--danger:   #ef4444     /* Red for errors                */
--text:     #e2e8f0     /* Light slate text              */
--muted:    #8892a4     /* Muted gray                    */

/* Typography */
Primary: Inter (300–900 weights)
Monospace: JetBrains Mono (code + textarea)

/* Effects */
Glassmorphism: backdrop-filter: blur(16–20px)
Gradients: linear-gradient(135deg, #6366f1, #8b5cf6)
Animations: Float orbs, shimmer buttons, spinner rings
```

### Component Catalog

| Component | Description |
|---|---|
| `Tab Switcher` | Pill-style toggle between Upload and Paste modes |
| `Upload Zone` | Dashed border drop target with floating icon animation |
| `File Info Card` | Green-tinted card showing filename, size, extract status |
| `ATS Circle` | SVG animated ring with gradient stroke + number counter |
| `Skill Tags` | Color-coded badges (blue=tech, cyan=soft, amber=missing) |
| `Role Cards` | Hoverable cards with rank, title, and match percentage |
| `Suggestion Items` | Numbered gradient-circle items with full-width tips |
| `Loading Spinner` | Triple concentric rings with alternating directions |

---

## 📄 File Upload Support

### Supported Formats

| Format | Extension | Engine | Notes |
|:---:|:---:|:---:|:---|
| PDF | `.pdf` | PDF.js 3.11 | Extracts text from all pages; best results with text-based PDFs |
| Plain Text | `.txt` | FileReader API | UTF-8 encoded text files |

### PDF Extraction Process

```javascript
// 1. File selected → processFile() called
// 2. PDF.js loads the file as ArrayBuffer
const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

// 3. Iterate through each page
for (let i = 1; i <= pdf.numPages; i++) {
  const page = await pdf.getPage(i);
  const content = await page.getTextContent();
  const text = content.items.map(item => item.str).join(" ");
  fullText += text + "\n";
}

// 4. Text preview shown → ready to analyze
```

> ⚠️ **Note:** Scanned/image-based PDFs will not extract text. Use text-layer PDFs (most modern resume exports from Word, Google Docs, etc. are text-based).

---

## 🔍 ATS Scoring Logic

The ATS score (0–100) is calculated using a multi-factor weighted algorithm:

```
Base Score                    30 pts
─────────────────────────────────────
Technical Skills (×2.5 each)  max 25 pts
Soft Skills (×1.5 each)       max 10 pts
─────────────────────────────────────
Structure Signals:
  Experience/Work History     +5 pts
  Education/Degree            +5 pts
  Skills Section              +3 pts
  Projects Listed             +3 pts
  Email Address               +2 pts
  LinkedIn Reference          +2 pts
  GitHub Reference            +2 pts
  Quantified Metrics (%)      +4 pts
  Certifications              +4 pts
  Summary/Objective           +3 pts
─────────────────────────────────────
MAX POSSIBLE                  98 pts
```

### ATS Grade Scale

| Score | Grade | Interpretation |
|:---:|:---:|:---|
| 85–98 | 🏆 Excellent | Highly ATS-optimized — will pass most filters |
| 70–84 | ✅ Good | ATS-friendly — minor improvements recommended |
| 55–69 | 📊 Average | Needs optimization — risk of being filtered |
| 0–54  | ⚠️ Poor | High risk of ATS rejection — major rework needed |

---

## 💼 Job Role Matching

10 role profiles with keyword-based matching:

| Role | Key Keywords Matched |
|:---|:---|
| Full Stack Developer | react, node, express, mongodb, html, css, javascript |
| Backend Engineer | node, python, java, postgresql, rest api, docker, redis |
| Frontend Developer | react, vue, angular, html, css, javascript, typescript |
| DevOps / Cloud Engineer | docker, kubernetes, aws, azure, gcp, terraform, ci/cd |
| Data Engineer | python, sql, spark, kafka, airflow, etl, pandas |
| ML / AI Engineer | machine learning, pytorch, tensorflow, numpy, llm, openai |
| Mobile Developer | react native, flutter, android, ios, kotlin, swift |
| Software Engineer | java, c++, go, rust, algorithm, data structure |
| QA / Test Engineer | testing, jest, cypress, selenium, pytest, qa |
| Product Engineer | product, startup, agile, user story, scrum, roadmap |

Match percentage = `(keywords_found / total_keywords) × 100`

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for Google Fonts + PDF.js CDN)

### Run Locally

```bash
# Clone the repository
git clone https://github.com/yourusername/resumeiq.git

# Navigate to project directory
cd resumeiq

# Just open index.html — no build step needed!
# Double-click index.html OR serve with any static server:

# Option 1: VS Code Live Server (recommended)
# Right-click index.html → "Open with Live Server"

# Option 2: Python simple server
python -m http.server 8080
# → Open: http://localhost:8080

# Option 3: Node.js serve
npx serve .
# → Open: http://localhost:3000
```

### Usage

```
1. Open index.html in your browser
2. Choose input method:
   📎 Upload Resume  →  Drop your PDF or TXT file
   ✏️ Paste Text     →  Paste resume content directly
3. Click "⚡ Analyze Resume"
4. View your full analysis report
5. Toggle "🔧 Raw JSON Output" to see the full JSON
6. Click "↩ Analyze Another Resume" to reset
```

---

## 🔮 Roadmap

- [ ] 🤖 OpenAI / Gemini API integration for deeper AI analysis
- [ ] 📊 Export report as PDF
- [ ] 📧 Email report functionality
- [ ] 🔄 Resume comparison mode (compare 2 resumes)
- [ ] 🌐 Multiple language support (Hindi, Gujarati, etc.)
- [ ] 🎯 Job description matcher (compare resume to a JD)
- [ ] 📱 Progressive Web App (PWA) support
- [ ] 💾 LocalStorage history (last 5 analyses)
- [ ] 🖼️ Resume screenshot upload (image OCR)

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# 1. Fork the repository
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Make your changes (no build step needed!)
# 4. Test in browser

# 5. Commit your changes
git commit -m "✨ feat: add amazing feature"

# 6. Push to branch
git push origin feature/amazing-feature

# 7. Open a Pull Request
```

### Commit Convention

```
✨ feat:     New feature
🐛 fix:      Bug fix
🎨 style:    UI/styling changes
🧠 logic:    Analysis engine changes
📝 docs:     Documentation
⚡ perf:     Performance improvement
```

---

## 📜 License

```
MIT License

Copyright (c) 2026 ResumeIQ

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
```

---

## 🙏 Acknowledgements

| Resource | Purpose |
|:---|:---|
| [PDF.js by Mozilla](https://mozilla.github.io/pdf.js/) | PDF text extraction engine |
| [Inter Font](https://fonts.google.com/specimen/Inter) | Primary UI typography |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Code & textarea font |
| [Shields.io](https://shields.io) | Readme badges |

---

<div align="center">

<br/>

**Built with ❤️ and powered by pure JavaScript**

```
No frameworks. No bundlers. No servers.
Just HTML + CSS + JS — the way the web was meant to be.
```

<br/>

[![⭐ Star on GitHub](https://img.shields.io/badge/⭐_Star_on_GitHub-181717?style=for-the-badge&logo=github)](https://github.com/yourusername/resumeiq)
[![🐛 Report Bug](https://img.shields.io/badge/🐛_Report_Bug-ef4444?style=for-the-badge)](https://github.com/yourusername/resumeiq/issues)
[![✨ Request Feature](https://img.shields.io/badge/✨_Request_Feature-6366f1?style=for-the-badge)](https://github.com/yourusername/resumeiq/issues)

<br/>

**© 2026 ResumeIQ · MIT License**

</div>
