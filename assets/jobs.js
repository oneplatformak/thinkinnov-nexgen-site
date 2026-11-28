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
document.title = `${job.title} | ThinkInnov-NexGen`;
document.getElementById("job-title").textContent = job.title;
document.getElementById("job-location").textContent = job.location;
document.getElementById("job-experience").textContent = job.experience;
document.getElementById("responsibilities").innerHTML = job.responsibilities.map((item) => `<li>${item}</li>`).join("");
document.getElementById("skills").innerHTML = job.skills.map((item) => `<li>${item}</li>`).join("");
const apply = document.getElementById("apply-link");
if (apply) apply.href = "application.html";
