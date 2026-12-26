const personalInformation = [
  { label: "College Degree", value: "Bachelor of Science in Information Technology" },
  { label: "Country", value: "USA" },
  { label: "State", value: "Florida" },
  { label: "City", value: "Clermont" },
  { label: "Age", value: String(calculateAge("1981-08-20")) },
];

const languages = [
  { name: "English", percentage: 85 },
  { name: "Spanish", percentage: 100 },
];

const frontEndSkills = [
  ["HTML", 90], ["CSS", 85], ["JavaScript", 90], ["React JS", 85],
  ["Vue JS", 75], ["Angular", 70], ["Material UI", 85], ["Bootstrap", 80],
];

const backEndSkills = [
  ["Express", 75], ["Python", 65], ["Java", 85], ["C#", 65],
  ["PostgreSQL", 80], ["MySQL", 80], ["MongoDB", 85],
];

const otherSkills = [
  "User Experience (UX)", "User Interface (UI)", "Visual Design",
  "Web Animation Techniques", "Photoshop, Illustrator and Sketch", "SEO",
];

const socialLinks = [
  ["in", "LinkedIn", "https://www.linkedin.com/in/argenis-dominguez/"],
  ["GH", "GitHub", "https://github.com/RubenDguez"],
  ["FB", "Facebook", "https://www.facebook.com/argenis.dgz.2008/"],
  ["IG", "Instagram", "https://www.instagram.com/argenis.dominguez/?hl=en"],
  ["X", "Twitter", "https://twitter.com/ArgenisDoming18/"],
];

const services = [
  ["Web Development", "Build responsive web applications using React, Redux, TypeScript, and C#."],
  ["Automation Testing", "Create automated test scripts and maintain regression suites."],
  ["Project Management", "Manage projects with Agile practices, sprint planning, and code reviews."],
  ["Database Management", "Work with SQL and NoSQL databases and implement data persistence."],
  ["CI/CD & DevOps", "Set up CI/CD pipelines and automate development workflows."],
  ["Problem Solving", "Identify issues, troubleshoot systems, and improve performance."],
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

function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(`${birthDate}T00:00:00`);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDifference = today.getMonth() - birth.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function progressMarkup(name, percentage) {
  return `
    <div class="progress-item">
      <div class="progress-heading"><span>${name}</span><span>${percentage}%</span></div>
      <div class="progress-track" role="progressbar" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percentage}">
        <div class="progress-value" style="width: ${percentage}%"></div>
      </div>
    </div>
  `;
}

document.getElementById("personal-information").innerHTML = personalInformation
  .map(({ label, value }) => `<div class="information-row"><dt>${label}</dt><dd>${value}</dd></div>`)
  .join("");

document.getElementById("languages").innerHTML = languages
  .map(({ name, percentage }) => progressMarkup(name, percentage))
  .join("");

document.getElementById("frontend-skills").innerHTML = frontEndSkills
  .map(([name, percentage]) => progressMarkup(name, percentage))
  .join("");

document.getElementById("backend-skills").innerHTML = backEndSkills
  .map(([name, percentage]) => progressMarkup(name, percentage))
  .join("");

document.getElementById("other-skills").innerHTML = otherSkills
  .map((skill) => `<li>${skill}</li>`)
  .join("");

document.getElementById("social-links").innerHTML = socialLinks
  .map(([shortName, name, url]) =>
    `<a href="${url}" target="_blank" rel="noreferrer" aria-label="${name}" title="${name}">${shortName}</a>`
  )
  .join("");

document.getElementById("stats").innerHTML = `
  <div class="stat"><strong>3+</strong><span>Years of Experience</span></div>
  <div class="stat"><strong>13+</strong><span>Completed Projects</span></div>
  <div class="stat"><strong>2</strong><span>Happy Customers</span></div>
  <div class="stat"><strong>${recommendations.length}</strong><span>Recommendations</span></div>
`;

document.getElementById("services").innerHTML = services
  .map(([title, description]) => `
    <article class="card">
      <h3>${title}</h3>
      <p>${description}</p>
    </article>
  `)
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
  "I build iOS and Android applications.",
  "I build web interfaces.",
  "I build automation tools.",
  "I build design mockups.",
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
