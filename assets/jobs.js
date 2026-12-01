const jobs = [
  {
    title: "Openings will be announced soon",
    location: "Japan",
    experience: "To be confirmed",
    responsibilities: [
      "ThinkInnov Solution NEXGEN Technology KK will publish specific responsibilities when a role is confirmed.",
      "The work supports Japanese enterprises in digital engineering, PLM, simulation, manufacturing, software development, system integration and adoption."
    ],
    skills: [
      "Relevant experience in the areas described on the About Us page.",
      "Interest in supporting customers in Japan."
    ]
  }
];

const params = new URLSearchParams(window.location.search);
const id = Math.max(Number(params.get("id") || 1), 1);
const job = jobs[id - 1] || jobs[0];
document.title = `${job.title} | ThinkInnov Solution NEXGEN Technology`;
const titleNode = document.getElementById("job-title");
if (titleNode.textContent.trim() !== job.title) titleNode.textContent = job.title;
const locationNode = document.getElementById("job-location");
if (locationNode.textContent.trim() !== job.location) locationNode.textContent = job.location;
const experienceNode = document.getElementById("job-experience");
if (experienceNode.textContent.trim() !== job.experience) experienceNode.textContent = job.experience;
const responsibilities = document.getElementById("responsibilities");
if (!responsibilities.children.length) responsibilities.innerHTML = job.responsibilities.map((item) => `<li>${item}</li>`).join("");
const skills = document.getElementById("skills");
if (!skills.children.length) skills.innerHTML = job.skills.map((item) => `<li>${item}</li>`).join("");
const apply = document.getElementById("apply-link");
if (apply) apply.href = "application.html";
const meta = document.getElementById("job-meta");
if (meta) meta.textContent = "Specific openings will be announced soon.";
const share = document.querySelector(".job-detail-hero a[href^='mailto:']");
if (share) share.href = `mailto:?subject=${encodeURIComponent(`${job.title} | ThinkInnov Solution NEXGEN Technology`)}`;
document.body.dataset.titleEn = `${job.title} | ThinkInnov Solution NEXGEN Technology`;
document.body.dataset.titleJa = `${window.jpText?.[job.title] || job.title} | ThinkInnov Solution NEXGEN Technology`;
document.body.dataset.descriptionEn = "Role details for ThinkInnov Solution NEXGEN Technology in Japan. Specific openings will be announced soon.";
document.body.dataset.descriptionJa = "ThinkInnov Solution NEXGEN Technologyの募集要項です。具体的な募集は近日中に発表します。";
document.body.dataset.path = "/jobdetails.html";
document.body.dataset.query = JSON.stringify({ id: String(id) });
