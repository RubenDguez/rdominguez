const coreSkills = [
  "React", "TypeScript", "JavaScript (ES6+)", "Node.js", "Express.js",
  "Java", "Spring Boot", "GraphQL", "REST APIs", "PostgreSQL", "MongoDB",
  "SQL", "AWS (EC2, S3, RDS)", "GitHub Actions", "CI/CD", "Playwright",
  "Cucumber (BDD)", "Selenium", "WebdriverIO", "Salesforce (JSForce, SOQL)",
  "JWT / RBAC", "Tailwind CSS", "SonarQube",
];

const leadershipSkills = [
  "Technical Leadership", "Mentoring", "Agile (Scrum / Kanban / XP)",
  "Architecture", "Engineering Standards", "Developer Productivity",
];

const socialLinks = [
  ["in", "LinkedIn", "https://www.linkedin.com/in/argenis-dominguez/"],
  ["GH", "GitHub", "https://github.com/RubenDguez"],
  ["FB", "Facebook", "https://www.facebook.com/argenis.dgz.2008/"],
  ["IG", "Instagram", "https://www.instagram.com/argenis.dominguez/?hl=en"],
  ["X", "Twitter", "https://twitter.com/ArgenisDoming18/"],
];

const experience = [
  {
    role: "Senior Programmer Analyst",
    company: "NextEra Energy",
    location: "Juno Beach, FL",
    dates: "April 2022 – Present",
    highlights: [
      "Lead design, architecture, and delivery of enterprise software quality engineering solutions for mission-critical Salesforce applications across multiple business organizations.",
      "Architected PlayCuke, a Playwright, Cucumber, TypeScript, GitHub Actions, and Allure BDD automation framework. Standardized UI automation and enabled 10–12 engineers to build reusable tests.",
      "Designed RubenReport, an engineering intelligence platform built with React, TypeScript, Node.js, Express, PostgreSQL, MongoDB, and AWS. It centralizes regression reports, quality metrics, AI-assisted analysis, and release insights for 15–20 engineers.",
      "Built quality dashboards integrating GitHub Actions, SonarQube, internal APIs, and automation data to give leadership release-readiness, coverage, and pipeline-health visibility.",
      "Developed AI-assisted workflows that surface recurring automation failure patterns and speed up root-cause analysis.",
      "Built internal applications with JWT authentication and role-based access control; created Salesforce workflow, metadata, log-analysis, and test-data utilities using JSForce and SOQL.",
      "Modernized legacy automation to Playwright/TypeScript, integrated quality gates into GitHub Actions, and mentored engineers through architecture documentation, testing strategies, standards, and onboarding guides.",
    ],
  },
  {
    role: "Full-Stack Software Developer",
    company: "Viable Engineering",
    location: "Orlando, FL",
    dates: "October 2018 – April 2022",
    highlights: [
      "Designed and maintained full-stack applications with React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, and GraphQL for clients across multiple industries.",
      "Modernized legacy applications through large-scale refactoring, improving maintainability, scalability, and performance while reducing technical debt.",
      "Built reusable component libraries, modular backend services, dashboards, reporting, and data-visualization platforms.",
      "Developed secure REST and GraphQL services; optimized MongoDB and PostgreSQL schemas, indexes, and queries.",
      "Deployed and maintained AWS applications with GitHub Actions pipelines, led code reviews, and mentored junior developers.",
    ],
  },
  {
    role: "Full-Stack Software Developer",
    company: "Revature",
    location: "Orlando, FL",
    dates: "January 2015 – October 2018",
    highlights: [
      "Developed enterprise web applications with React, Java, Spring Boot, TypeScript, PostgreSQL, and REST APIs across the software development lifecycle.",
      "Built automated testing solutions with Playwright, WebdriverIO, Selenium, and CI/CD to improve reliability and reduce regression effort.",
      "Contributed to application architecture, AWS cloud integration, and secure software design within Agile teams.",
    ],
  },
];

const education = [
  {
    degree: "B.S., Information Technology",
    institution: "University of Phoenix",
    dates: "2015–2020",
  },
  {
    degree: "Software Development Boot Camp",
    institution: "University of Central Florida",
    dates: "2024",
    details: "Advanced full-stack development, React, Node.js/Express, REST APIs, and database design.",
  },
  {
    degree: "A.S., Information Technology",
    institution: "Everest University",
    dates: "2012–2015",
  },
];

const recommendations = [
  {
    name: "Stephen Wu",
    title: "IT Technology Leader",
    company: "NextEra Energy",
    comment: "Ruben demonstrates passion and mastery in his tech stack, identifying areas of improvement for the team. He tested, optimized and designed a new approach for the Salesforce platform that reduced execution times by over 50% on both CRM and LAND modules.",
  },
  {
    name: "Israel Felhandler",
    title: "IT Programmer Analyst",
    company: "NextEra Energy",
    comment: "Ruben is amazing. He is always eager to help and has incredible patience. He goes out of his way not only to provide suggestions, but to show and teach the benefits of different approaches.",
  },
  {
    name: "Kenneth Hilgendorf",
    title: "IT Senior Manager",
    company: "NextEra Energy",
    comment: "Ruben led updates to the NextEra Salesforce regression suite and DevOps solution. He redesigned the architecture of parallel execution, improving CRM regression from about 2.5 hours to 1 hour and LAND regression from 1 hour 45 minutes to 35 minutes.",
  },
  {
    name: "Stephen Wu",
    title: "IT Technology Leader",
    company: "NextEra Energy",
    comment: "Argenis has been a vital component to major initiatives, leading Salesforce CRM and LAND regression work and mentoring peers on code design, reviews, and modern reporting solutions.",
  },
];

const blogPosts = [
  ["Getting Started with HTML: A Beginner's Guide", "Jun 7 2024", "https://rubendguez.github.io/lets-code/pages/intro-to-html-basics.html"],
  ["Getting Started with Git: A Beginner's Guide to Version Control", "Jun 6 2024", "https://rubendguez.github.io/lets-code/pages/git-for-beginners.html"],
  ["Is JavaScript a good choice for beginner developers?", "May 20 2024", "https://rubendguez.github.io/lets-code/pages/javascript-for-beginners"],
  ["What's the reason behind Coding Best Practices?", "May 15 2024", "https://rubendguez.github.io/lets-code/pages/best-practices.html"],
];

document.getElementById("core-skills").innerHTML = coreSkills
  .map((skill) => `<li>${skill}</li>`)
  .join("");

document.getElementById("leadership-skills").innerHTML = leadershipSkills
  .map((skill) => `<li>${skill}</li>`)
  .join("");

document.getElementById("stats").innerHTML = `
  <div class="stat"><strong>10+</strong><span>Years of Experience</span></div>
  <div class="stat"><strong>2×</strong><span>CIO Award Recipient</span></div>
  <div class="stat"><strong>10–12</strong><span>Engineers enabled by PlayCuke</span></div>
  <div class="stat"><strong>15–20</strong><span>Engineers supported by RubenReport</span></div>
`;

document.getElementById("professional-summary").textContent =
  "Full-stack software engineer and software quality engineer with 10+ years of experience delivering enterprise software, developer platforms, automation frameworks, and quality engineering initiatives in highly regulated environments. Architect of platforms adopted across multiple engineering teams at NextEra Energy, and two-time CIO Award recipient for innovation in software quality, automation architecture, and developer productivity.";

document.getElementById("highlights").innerHTML = `
  <article class="highlight-card">
    <h3>PlayCuke</h3>
    <p>Enterprise BDD automation framework that standardized reusable UI testing across engineering teams.</p>
    <span>Playwright · Cucumber · TypeScript · GitHub Actions · Allure</span>
  </article>
  <article class="highlight-card">
    <h3>RubenReport</h3>
    <p>Engineering intelligence platform consolidating regression reporting, quality metrics, AI-assisted analysis, and release insights.</p>
    <span>React · Node.js · PostgreSQL · MongoDB · AWS</span>
  </article>
`;

document.getElementById("experience").innerHTML = experience
  .map(({ role, company, location, dates, highlights }) => `
    <article class="experience-entry">
      <div class="experience-heading">
        <div>
          <h3>${role}</h3>
          <p class="company">${company} <span>· ${location}</span></p>
        </div>
        <time>${dates}</time>
      </div>
      <ul>${highlights.map((highlight) => `<li>${highlight}</li>`).join("")}</ul>
    </article>
  `)
  .join("");

document.getElementById("education").innerHTML = education
  .map(({ degree, institution, dates, details }) => `
    <article class="education-card">
      <h3>${degree}</h3>
      <p>${institution}</p>
      <time>${dates}</time>
      ${details ? `<p class="education-details">${details}</p>` : ""}
    </article>
  `)
  .join("");

document.getElementById("social-links").innerHTML = socialLinks
  .map(([shortName, name, url]) =>
    `<a href="${url}" target="_blank" rel="noreferrer" aria-label="${name}" title="${name}">${shortName}</a>`
  )
  .join("");

const recommendationDialog = document.getElementById("recommendation-dialog");
const dialogContent = document.getElementById("dialog-content");

document.getElementById("recommendations").innerHTML = recommendations
  .map((recommendation, index) => `
    <article class="card recommendation-card" tabindex="0" role="button" data-recommendation="${index}" aria-label="Read full recommendation from ${recommendation.name}">
      <h3>${recommendation.name}</h3>
      <p class="company">${recommendation.title} · ${recommendation.company}</p>
      <p class="recommendation-excerpt">${recommendation.comment}</p>
      <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
    </article>
  `)
  .join("");

function openRecommendation(index) {
  const recommendation = recommendations[index];
  dialogContent.innerHTML = `
    <h2 id="dialog-name">${recommendation.name}</h2>
    <p class="company">${recommendation.title} · ${recommendation.company}</p>
    <p>${recommendation.comment}</p>
    <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
  `;
  if (typeof recommendationDialog.showModal === "function") {
    recommendationDialog.showModal();
  } else {
    recommendationDialog.setAttribute("open", "");
  }
}

document.querySelectorAll("[data-recommendation]").forEach((card) => {
  card.addEventListener("click", () => openRecommendation(card.dataset.recommendation));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openRecommendation(card.dataset.recommendation);
    }
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  recommendationDialog.close();
});

recommendationDialog.addEventListener("click", (event) => {
  if (event.target === recommendationDialog) recommendationDialog.close();
});

document.getElementById("blog-list").innerHTML = blogPosts
  .map(([title, published, url]) => `
    <article class="blog-row">
      <a href="${url}" target="_blank" rel="noreferrer">${title}</a>
      <time>${published}</time>
    </article>
  `)
  .join("");

const typingText = document.getElementById("typing-text");
const phrases = [
  "I architect enterprise quality platforms.",
  "I build scalable automation frameworks.",
  "I turn engineering data into release insights.",
  "I help teams ship reliable software.",
];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typePhrase() {
  const phrase = phrases[phraseIndex];
  typingText.textContent = deleting
    ? phrase.slice(0, characterIndex--)
    : phrase.slice(0, characterIndex++);

  let delay = deleting ? 35 : 70;

  if (!deleting && characterIndex > phrase.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    characterIndex = 0;
    delay = 300;
  }

  setTimeout(typePhrase, delay);
}

typePhrase();
