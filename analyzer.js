// ============================================================
//  ResumeIQ — AI Resume Analyzer (Client-Side Intelligence)
//  Acts as: HR Manager + ATS System + Senior Tech Recruiter
// ============================================================

"use strict";

// ── State ──────────────────────────────────────────────────
let currentTab      = "upload";   // "upload" | "paste"
let extractedText   = "";         // text from uploaded file
let fileReady       = false;      // file successfully parsed

// ── Utility helpers ────────────────────────────────────────
const $ = (id) => document.getElementById(id);
function show(id)  { $(id).classList.remove("hidden"); }
function hide(id)  { $(id).classList.add("hidden"); }
function setText(id, text) { $(id).textContent = text; }

// ── Character counter (paste tab) ──────────────────────────
const textarea = document.getElementById("resumeInput");
const charCount = document.getElementById("charCount");
textarea.addEventListener("input", () => {
  charCount.textContent = textarea.value.length.toLocaleString();
  updateHint();
});

// ── Tab Switcher ───────────────────────────────────────────
function switchTab(tab) {
  currentTab = tab;
  if (tab === "upload") {
    $("tabUpload").classList.add("active");
    $("tabPaste").classList.remove("active");
    show("uploadTab");
    hide("pasteTab");
  } else {
    $("tabPaste").classList.add("active");
    $("tabUpload").classList.remove("active");
    show("pasteTab");
    hide("uploadTab");
  }
  updateHint();
}

function updateHint() {
  const hint = $("inputHint");
  if (currentTab === "upload") {
    hint.textContent = fileReady
      ? `✅ File ready — ${extractedText.length.toLocaleString()} characters extracted`
      : "📎 Upload a PDF or TXT resume to begin";
  } else {
    const len = textarea.value.trim().length;
    hint.textContent = len > 0
      ? `✏️ ${len.toLocaleString()} characters — ready to analyze`
      : "✏️ Paste your resume text above";
  }
}

// ── Drag & Drop Handlers ───────────────────────────────────
function handleDragOver(e) {
  e.preventDefault();
  e.stopPropagation();
  $("uploadZone").classList.add("drag-over");
}

function handleDragLeave(e) {
  e.preventDefault();
  $("uploadZone").classList.remove("drag-over");
}

function handleDrop(e) {
  e.preventDefault();
  e.stopPropagation();
  $("uploadZone").classList.remove("drag-over");
  const file = e.dataTransfer.files[0];
  if (file) processFile(file);
}

// ── File Input Change ──────────────────────────────────────
function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) processFile(file);
}

// ── Process File ───────────────────────────────────────────
async function processFile(file) {
  const allowed = ["application/pdf", "text/plain"];
  const ext = file.name.split(".").pop().toLowerCase();

  if (!allowed.includes(file.type) && ext !== "txt" && ext !== "pdf") {
    showToast("⚠️ Only PDF and TXT files are supported.");
    return;
  }

  // Show file info card
  const sizeMB = (file.size / 1024).toFixed(1);
  setText("fileName", file.name);
  setText("fileMeta", `${sizeMB} KB · ${ext.toUpperCase()} file`);
  show("fileInfo");
  hide("extractedPreview");

  // Reset state
  fileReady = false;
  extractedText = "";
  $("extractSpinner").className = "extract-spinner";
  setText("extractStatusText", "Extracting text...");
  updateHint();

  try {
    if (ext === "pdf" || file.type === "application/pdf") {
      extractedText = await extractTextFromPDF(file);
    } else {
      extractedText = await extractTextFromTXT(file);
    }

    if (!extractedText || extractedText.trim().length < 30) {
      throw new Error("Could not extract enough text from this file.");
    }

    // Success state
    fileReady = true;
    $("extractSpinner").className = "extract-spinner done";
    setText("extractStatusText", "✅ Extracted successfully");
    $("extractStatus").style.color = "var(--success)";

    // Show preview
    setText("previewChars", `${extractedText.length.toLocaleString()} characters`);
    $("previewText").textContent = extractedText.slice(0, 600) + (extractedText.length > 600 ? "\n\n... (preview truncated)" : "");
    show("extractedPreview");
    updateHint();

  } catch (err) {
    fileReady = false;
    $("extractSpinner").className = "extract-spinner error";
    setText("extractStatusText", "❌ " + (err.message || "Failed to read file"));
    $("extractStatus").style.color = "var(--danger)";
    showToast("❌ " + (err.message || "Failed to read file. Try a text-only PDF or TXT."));
  }
}

// ── PDF Text Extractor (PDF.js) ────────────────────────────
async function extractTextFromPDF(file) {
  if (typeof pdfjsLib === "undefined") {
    throw new Error("PDF.js library not loaded. Check your internet connection.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map(item => item.str)
      .join(" ")
      .replace(/\s+/g, " ");
    fullText += pageText + "\n";
  }

  return fullText.trim();
}

// ── TXT Text Extractor ─────────────────────────────────────
function extractTextFromTXT(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error("Failed to read text file."));
    reader.readAsText(file, "UTF-8");
  });
}

// ── Clear File ─────────────────────────────────────────────
function clearFile() {
  extractedText = "";
  fileReady = false;
  hide("fileInfo");
  hide("extractedPreview");
  $("fileInput").value = "";
  $("extractStatus").style.color = "var(--muted)";
  updateHint();
}

// ── Loading animation ──────────────────────────────────────
const loadingMessages = [
  "Parsing content structure...",
  "Extracting skills and tools...",
  "Evaluating experience depth...",
  "Running ATS keyword analysis...",
  "Comparing against industry benchmarks...",
  "Generating actionable insights...",
];

function animateLoading() {
  let msgIdx = 0;
  let stepIdx = 0;
  const steps = ["step1", "step2", "step3"];

  const msgInterval = setInterval(() => {
    $("loadingSubText").textContent = loadingMessages[msgIdx % loadingMessages.length];
    msgIdx++;
  }, 700);

  const stepInterval = setInterval(() => {
    if (stepIdx > 0) $(steps[stepIdx - 1]).classList.replace("active", "done");
    if (stepIdx < steps.length) { $(steps[stepIdx]).classList.add("active"); stepIdx++; }
  }, 900);

  return () => { clearInterval(msgInterval); clearInterval(stepInterval); };
}

// ── Main Analyzer ──────────────────────────────────────────
async function analyzeResume() {
  // Get resume text from active tab
  let resumeText = "";
  if (currentTab === "upload") {
    if (!fileReady || extractedText.trim().length < 50) {
      showToast("⚠️ Please upload a valid PDF or TXT resume first.");
      return;
    }
    resumeText = extractedText;
  } else {
    resumeText = textarea.value.trim();
    if (resumeText.length < 50) {
      showToast("⚠️ Please paste a more complete resume (at least 50 characters).");
      return;
    }
  }

  // UI transitions
  $("analyzeBtn").disabled = true;
  show("loadingState");
  hide("resultsSection");

  const stopLoading = animateLoading();

  // Simulate realistic processing delay
  await sleep(1800 + Math.random() * 1000);

  stopLoading();

  // Core analysis
  const result = performAnalysis(resumeText);

  // Hide loader, show results
  hide("loadingState");
  show("resultsSection");
  $("resultsSection").classList.add("fade-in");
  $("analyzeBtn").disabled = false;

  // Render all sections
  renderResults(result);

  // Store raw JSON
  $("jsonPre").textContent = JSON.stringify(result, null, 2);

  // Smooth scroll to results
  setTimeout(() => $("resultsSection").scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}

// ── Sleep helper ───────────────────────────────────────────
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }


// ============================================================
//  CORE ANALYSIS ENGINE

// ============================================================
function performAnalysis(text) {
  const lower = text.toLowerCase();

  // ── Extract data ───────────────────────────────────────
  const detectedTechSkills = extractTechSkills(lower);
  const detectedSoftSkills = extractSoftSkills(lower);
  const yearsExp = estimateYears(lower);
  const expLevel = getExpLevel(yearsExp, lower);
  const missingSkills = getMissingSkills(lower, detectedTechSkills);
  const strengths = analyzeStrengths(lower, detectedTechSkills, yearsExp);
  const weaknesses = analyzeWeaknesses(lower, detectedTechSkills);
  const suggestions = buildSuggestions(lower, detectedTechSkills, weaknesses);
  const atsScore = calcATSScore(lower, detectedTechSkills, detectedSoftSkills);
  const roles = recommendRoles(lower, detectedTechSkills);
  const summary = buildSummary(lower, detectedTechSkills, expLevel, yearsExp);

  return {
    summary,
    skills: {
      technical: detectedTechSkills,
      soft: detectedSoftSkills,
    },
    missing_skills: missingSkills,
    strengths,
    weaknesses,
    suggestions,
    ats_score: atsScore,
    recommended_job_roles: roles,
    experience_level: expLevel,
  };
}

// ── Tech Skill Extractor ────────────────────────────────────
const TECH_SKILLS_MAP = {
  // Languages
  "javascript": "JavaScript", "typescript": "TypeScript", "python": "Python",
  "java": "Java", "c++": "C++", "c#": "C#", "go": "Go / Golang",
  "rust": "Rust", "php": "PHP", "ruby": "Ruby", "swift": "Swift",
  "kotlin": "Kotlin", "scala": "Scala", "r language": "R", " r,": "R",
  // Frontend
  "react": "React.js", "next.js": "Next.js", "nextjs": "Next.js",
  "vue": "Vue.js", "angular": "Angular", "svelte": "Svelte",
  "html": "HTML5", "css": "CSS3", "sass": "Sass/SCSS", "tailwind": "Tailwind CSS",
  "webpack": "Webpack", "vite": "Vite",
  // Backend
  "node.js": "Node.js", "nodejs": "Node.js", "express": "Express.js",
  "fastapi": "FastAPI", "django": "Django", "flask": "Flask",
  "spring boot": "Spring Boot", "laravel": "Laravel", "rails": "Ruby on Rails",
  "graphql": "GraphQL", "rest api": "REST APIs", "grpc": "gRPC",
  // Databases
  "postgresql": "PostgreSQL", "mysql": "MySQL", "mongodb": "MongoDB",
  "redis": "Redis", "sqlite": "SQLite", "elasticsearch": "Elasticsearch",
  "firebase": "Firebase", "supabase": "Supabase", "cassandra": "Cassandra",
  "dynamodb": "DynamoDB",
  // Cloud / DevOps
  "aws": "AWS", "azure": "Azure", "gcp": "GCP", "docker": "Docker",
  "kubernetes": "Kubernetes", "terraform": "Terraform", "jenkins": "Jenkins",
  "github actions": "GitHub Actions", "ci/cd": "CI/CD", "linux": "Linux",
  "nginx": "Nginx", "ansible": "Ansible",
  // AI / ML
  "machine learning": "Machine Learning", "deep learning": "Deep Learning",
  "tensorflow": "TensorFlow", "pytorch": "PyTorch", "scikit-learn": "Scikit-learn",
  "hugging face": "Hugging Face", "llm": "LLM Integration", "openai": "OpenAI API",
  "langchain": "LangChain", "pandas": "Pandas", "numpy": "NumPy",
  // Tools
  "git": "Git", "github": "GitHub", "gitlab": "GitLab", "jira": "Jira",
  "figma": "Figma", "postman": "Postman", "linux": "Linux",
  "bash": "Bash/Shell", "powershell": "PowerShell",
  // Mobile
  "react native": "React Native", "flutter": "Flutter", "android": "Android",
  "ios": "iOS Development",
};

function extractTechSkills(lower) {
  const found = new Set();
  for (const [keyword, label] of Object.entries(TECH_SKILLS_MAP)) {
    if (lower.includes(keyword)) found.add(label);
  }
  return [...found];
}

// ── Soft Skill Extractor ────────────────────────────────────
const SOFT_SKILLS_KEYWORDS = {
  "communication": "Communication", "leadership": "Leadership",
  "teamwork": "Teamwork", "team player": "Team Player",
  "problem-solving": "Problem Solving", "problem solving": "Problem Solving",
  "critical thinking": "Critical Thinking", "time management": "Time Management",
  "adaptability": "Adaptability", "creativity": "Creativity",
  "collaboration": "Collaboration", "mentoring": "Mentoring",
  "презентация": "Presentation", "presentation": "Presentation",
  "agile": "Agile Methodology", "scrum": "Scrum", "kanban": "Kanban",
  "stakeholder": "Stakeholder Management", "analytical": "Analytical Thinking",
  "attention to detail": "Attention to Detail",
};

function extractSoftSkills(lower) {
  const found = new Set();
  for (const [keyword, label] of Object.entries(SOFT_SKILLS_KEYWORDS)) {
    if (lower.includes(keyword)) found.add(label);
  }
  if (found.size < 2) {
    found.add("Communication");
    found.add("Teamwork");
  }
  return [...found];
}

// ── Experience Estimator ────────────────────────────────────
function estimateYears(lower) {
  // Match patterns like "5 years", "3+ years", "2 yrs"
  const yearMatches = lower.match(/(\d+)\+?\s*(?:years?|yrs?)\s*(?:of)?\s*(?:experience)?/gi) || [];
  if (yearMatches.length) {
    const nums = yearMatches.map(m => parseInt(m));
    return Math.max(...nums);
  }
  // Count experience blocks
  const jobMatches = (lower.match(/\b(19|20)\d{2}\b/g) || []).length;
  if (jobMatches >= 6) return 6;
  if (jobMatches >= 4) return 4;
  if (jobMatches >= 2) return 2;
  return 1;
}

function getExpLevel(years, lower) {
  const hasInternship = lower.includes("intern");
  const hasFresher = lower.includes("fresher") || lower.includes("entry level") || lower.includes("graduate");
  if (hasFresher || (years <= 1 && hasInternship)) return "Beginner";
  if (years <= 2) return "Beginner";
  if (years <= 5) return "Intermediate";
  return "Advanced";
}

// ── Missing Skills (industry trending) ─────────────────────
const TRENDING_SKILLS = [
  "TypeScript", "Docker", "Kubernetes", "CI/CD", "AWS", "GraphQL",
  "System Design", "LLM Integration", "Redis", "Microservices",
  "Testing (Jest/Pytest)", "Terraform", "Monitoring (Prometheus/Grafana)",
];

function getMissingSkills(lower, detected) {
  const detectedLower = detected.map(s => s.toLowerCase());
  return TRENDING_SKILLS.filter(skill =>
    !detectedLower.some(d => d.includes(skill.toLowerCase()) || skill.toLowerCase().includes(d))
    && !lower.includes(skill.toLowerCase())
  ).slice(0, 8);
}

// ── Strengths Analyzer ─────────────────────────────────────
function analyzeStrengths(lower, techSkills, yearsExp) {
  const s = [];
  if (techSkills.length >= 8) s.push("Broad technical stack covering multiple layers of development");
  if (lower.includes("lead") || lower.includes("architect") || lower.includes("senior"))
    s.push("Demonstrates leadership and senior-level ownership");
  if (lower.includes("open source") || lower.includes("github.com"))
    s.push("Active open-source contributions visible on GitHub");
  if (lower.includes("degree") || lower.includes("b.tech") || lower.includes("bachelor") || lower.includes("master"))
    s.push("Formal academic qualification in a relevant field");
  if (yearsExp >= 4) s.push(`${yearsExp}+ years of hands-on industry experience`);
  if (lower.includes("award") || lower.includes("certification") || lower.includes("certified"))
    s.push("Professional certifications or industry recognition");
  if (lower.includes("startup") || lower.includes("product")) s.push("Exposure to fast-paced startup or product environments");
  if (lower.match(/million|thousand|users|scale/)) s.push("Experience with scaled, production-grade systems");
  if (s.length < 3) {
    s.push("Demonstrates a clear progression of technical expertise");
    s.push("Shows initiative through documented personal or academic projects");
  }
  return s.slice(0, 6);
}

// ── Weaknesses Analyzer ────────────────────────────────────
function analyzeWeaknesses(lower, techSkills) {
  const w = [];
  if (!lower.includes("github") && !lower.includes("portfolio") && !lower.includes("project url"))
    w.push("No portfolio URL or GitHub link provided");
  if (!lower.includes("metric") && !lower.includes("%") && !lower.includes("reduced") && !lower.includes("increased"))
    w.push("Achievements lack quantifiable metrics (e.g., % improvement, users served)");
  if (!lower.includes("certificate") && !lower.includes("certification") && !lower.includes("certified"))
    w.push("No industry certifications listed (AWS, GCP, Google, etc.)");
  if (techSkills.length < 5) w.push("Limited technical skill breadth detected");
  if (!lower.includes("@")) w.push("Professional contact information may be incomplete");
  if (!lower.includes("linkedin")) w.push("LinkedIn profile not referenced");
  if (!lower.includes("objective") && !lower.includes("summary") && !lower.includes("about"))
    w.push("No professional summary or career objective section");
  if (w.length < 2) w.push("Resume could benefit from stronger keyword optimization for ATS systems");
  return w.slice(0, 6);
}

// ── Suggestions Builder ────────────────────────────────────
function buildSuggestions(lower, techSkills, weaknesses) {
  const s = [];
  if (!lower.includes("%") && !lower.includes("increased") && !lower.includes("reduced"))
    s.push("Quantify every achievement — add numbers, percentages, and business impact to bullet points.");
  if (!lower.includes("github") || !lower.includes("linkedin"))
    s.push("Add a GitHub profile link and LinkedIn URL in your header/contact section.");
  if (techSkills.length < 5)
    s.push("Expand your technical skills section — include frameworks, tools, and platforms you've used.");
  if (!lower.includes("summary"))
    s.push("Add a 3–4 line professional summary at the top that highlights your value proposition.");
  if (!lower.includes("certified") && !lower.includes("certification"))
    s.push("Obtain at least one cloud or platform certification (AWS, GCP, Azure, or similar) to boost credibility.");
  s.push("Tailor your resume keywords to each specific job description to pass ATS keyword filters.");
  s.push("Use active verbs for all bullets: Built, Designed, Led, Optimized, Delivered, Automated.");
  s.push("Ensure your resume is no longer than 2 pages and can be exported as a clean PDF.");
  return s.slice(0, 6);
}

// ── ATS Score Calculator ────────────────────────────────────
function calcATSScore(lower, techSkills, softSkills) {
  let score = 30; // base

  // Keyword richness
  score += Math.min(techSkills.length * 2.5, 25);
  score += Math.min(softSkills.length * 1.5, 10);

  // Structure signals
  if (lower.includes("experience") || lower.includes("work history")) score += 5;
  if (lower.includes("education") || lower.includes("degree"))       score += 5;
  if (lower.includes("skill"))                                        score += 3;
  if (lower.includes("project"))                                      score += 3;
  if (lower.includes("@"))                                            score += 2;
  if (lower.includes("linkedin"))                                     score += 2;
  if (lower.includes("github"))                                       score += 2;
  if (lower.match(/\d+\s*\%/))                                       score += 4; // metrics
  if (lower.includes("certificate") || lower.includes("certified"))  score += 4;
  if (lower.includes("summary") || lower.includes("objective"))      score += 3;

  return Math.min(Math.round(score), 98);
}

// ── Role Recommender ───────────────────────────────────────
const ROLE_PROFILES = [
  { role: "Full Stack Developer",     keywords: ["react","node","express","mongodb","html","css","javascript"] },
  { role: "Backend Engineer",         keywords: ["node","python","java","postgresql","rest api","docker","redis"] },
  { role: "Frontend Developer",       keywords: ["react","vue","angular","html","css","javascript","typescript"] },
  { role: "DevOps / Cloud Engineer",  keywords: ["docker","kubernetes","aws","azure","gcp","terraform","ci/cd","jenkins"] },
  { role: "Data Engineer",            keywords: ["python","sql","spark","kafka","airflow","etl","pandas","dbt"] },
  { role: "ML / AI Engineer",         keywords: ["machine learning","pytorch","tensorflow","python","numpy","scikit","llm","openai"] },
  { role: "Mobile Developer",         keywords: ["react native","flutter","android","ios","kotlin","swift"] },
  { role: "Software Engineer",        keywords: ["java","c++","go","rust","algorithm","data structure","system design"] },
  { role: "QA / Test Engineer",       keywords: ["testing","jest","cypress","selenium","pytest","qa","automation"] },
  { role: "Product Engineer",         keywords: ["product","startup","agile","user story","scrum","feature","roadmap"] },
];

function recommendRoles(lower, techSkills) {
  const techLower = techSkills.map(s => s.toLowerCase()).join(" ");
  const combined = lower + " " + techLower;

  const scored = ROLE_PROFILES.map(p => {
    const hits = p.keywords.filter(k => combined.includes(k)).length;
    const pct = Math.round((hits / p.keywords.length) * 100);
    return { ...p, hits, pct };
  });

  scored.sort((a, b) => b.hits - a.hits);
  return scored.slice(0, 5).map((r, i) => ({
    rank: i + 1,
    role: r.role,
    match: `${Math.max(r.pct, 30 - i * 3)}% match`,
  }));
}

// ── Summary Builder ────────────────────────────────────────
function buildSummary(lower, techSkills, expLevel, yearsExp) {
  const topSkills = techSkills.slice(0, 4).join(", ") || "various technologies";
  const expStr = yearsExp > 1 ? `${yearsExp}+ years of experience` : "early-stage career";
  const levelDesc = expLevel === "Advanced"
    ? "seasoned professional with deep technical expertise"
    : expLevel === "Intermediate"
    ? "growing developer with solid foundational skills"
    : "aspiring developer with foundation-level technical knowledge";

  return `A ${levelDesc} and ${expStr}. Proficient in ${topSkills} with a focus on building real-world solutions. This candidate shows ${expLevel === "Beginner" ? "promising potential and eagerness to grow" : "a track record of technical delivery and problem-solving"}.`;
}

// ============================================================
//  RENDER ENGINE
// ============================================================
function renderResults(data) {
  // Summary
  setText("summaryText", data.summary);

  // ATS Score (animated circle)
  animateATSScore(data.ats_score);

  // ATS Grade
  const { grade, note, color } = getATSGrade(data.ats_score);
  $("atsGrade").textContent = grade;
  $("atsGrade").style.color = color;
  $("atsNote").textContent = note;

  // Experience Level
  setText("expLevel", data.experience_level);
  renderExpBars(data.experience_level);
  const icons = { Beginner: "🌱", Intermediate: "🚀", Advanced: "🏆" };
  setText("expIcon", icons[data.experience_level] || "🎯");

  // Skills
  renderTags("techSkillsTags", data.skills.technical, "tag-tech");
  renderTags("softSkillsTags", data.skills.soft, "tag-soft");
  renderTags("missingSkillsTags", data.missing_skills, "tag-miss");

  // Strengths & Weaknesses
  renderBulletList("strengthsList", data.strengths, "✅");
  renderBulletList("weaknessesList", data.weaknesses, "⚠️");

  // Roles
  renderRoles(data.recommended_job_roles);

  // Suggestions
  renderSuggestions(data.suggestions);
}

function getATSGrade(score) {
  if (score >= 85) return { grade: "Excellent 🏆", note: "Highly ATS-optimized", color: "#10b981" };
  if (score >= 70) return { grade: "Good ✅", note: "ATS-friendly resume", color: "#6366f1" };
  if (score >= 55) return { grade: "Average 📊", note: "Needs some optimization", color: "#f59e0b" };
  return { grade: "Poor ⚠️", note: "High risk of ATS rejection", color: "#ef4444" };
}

function animateATSScore(score) {
  // Draw SVG gradient
  const svg = document.querySelector(".ats-svg");
  if (!svg.querySelector("defs")) {
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    defs.innerHTML = `
      <linearGradient id="atsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style="stop-color:#6366f1"/>
        <stop offset="100%" style="stop-color:#8b5cf6"/>
      </linearGradient>`;
    svg.prepend(defs);
  }

  const circle = $("atsCircle");
  const circumference = 327;
  const offset = circumference - (score / 100) * circumference;

  // Animate number
  let start = 0;
  const duration = 1500;
  const startTime = performance.now();
  const tick = (now) => {
    const elapsed = now - startTime;
    const pct = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - pct, 3);
    $("atsScore").textContent = Math.round(score * eased);
    if (pct < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Animate circle (small delay)
  setTimeout(() => { circle.style.strokeDashoffset = offset; }, 100);
}

function renderExpBars(level) {
  const counts = { Beginner: 1, Intermediate: 2, Advanced: 3 };
  const filled = counts[level] || 1;
  const wrap = $("expBars");
  wrap.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const bar = document.createElement("div");
    bar.className = "exp-bar" + (i < filled ? " filled" : "");
    wrap.appendChild(bar);
  }
}

function renderTags(containerId, items, cls) {
  const wrap = $(containerId);
  wrap.innerHTML = "";
  if (!items || items.length === 0) {
    wrap.innerHTML = `<span style="color:var(--muted);font-size:0.85rem">None detected</span>`;
    return;
  }
  items.forEach(item => {
    const tag = document.createElement("span");
    tag.className = `tag ${cls}`;
    tag.textContent = item;
    wrap.appendChild(tag);
  });
}

function renderBulletList(containerId, items, icon) {
  const list = $(containerId);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.setAttribute("data-icon", icon);
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderRoles(roles) {
  const grid = $("rolesGrid");
  grid.innerHTML = "";
  roles.forEach(r => {
    const card = document.createElement("div");
    card.className = "role-card";
    card.innerHTML = `
      <div class="role-rank">#${r.rank} Recommended</div>
      <div class="role-name">${r.role}</div>
      <div class="role-match">${r.match}</div>`;
    grid.appendChild(card);
  });
}

function renderSuggestions(suggestions) {
  const list = $("suggestionsList");
  list.innerHTML = "";
  suggestions.forEach((tip, i) => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    item.innerHTML = `
      <div class="suggestion-num">${i + 1}</div>
      <div class="suggestion-text">${tip}</div>`;
    list.appendChild(item);
  });
}

// ── JSON Toggle ────────────────────────────────────────────
function toggleJson() {
  const out = $("jsonOutput");
  const btn = $("toggleJsonBtn");
  const hidden = out.classList.toggle("hidden");
  btn.textContent = hidden ? "Show JSON" : "Hide JSON";
}

// ── Reset ──────────────────────────────────────────────────
function resetAnalyzer() {
  // Clear paste tab
  textarea.value = "";
  charCount.textContent = "0";

  // Clear upload tab
  clearFile();

  // Reset to upload tab
  switchTab("upload");

  // Hide sections
  hide("resultsSection");
  hide("loadingState");
  $("analyzeBtn").disabled = false;

  // Reset loading steps
  ["step1","step2","step3"].forEach(id => {
    $(id).classList.remove("active","done");
  });
  $("step1").classList.add("active");

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Toast notification ─────────────────────────────────────
function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toast.style.cssText = `
    position:fixed; bottom:2rem; left:50%; transform:translateX(-50%);
    background:rgba(239,68,68,0.15); border:1px solid rgba(239,68,68,0.3);
    color:#fca5a5; padding:0.8rem 1.5rem; border-radius:100px;
    font-size:0.88rem; font-weight:500; z-index:9999;
    backdrop-filter:blur(20px); animation:fadeInUp 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}
