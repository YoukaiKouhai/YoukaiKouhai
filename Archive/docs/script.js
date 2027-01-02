const GITHUB = "https://github.com/YoukaiKouhai/";

// To add a project, add a line here: [spine title, repo name, colour, description]
const projects = [
  ["OncoMorph AI", "OncoMorph-AI", "#6b2b26", "An explainable classification and selective-referral study on the Wisconsin Diagnostic breast-mass dataset. Research and education only, not medical advice."],
  ["CRISPR Traces", "crispr-trace-decomposer", "#1f3b2c", "Estimates CRISPR indel frequencies from paired Sanger sequencing traces using non-negative least squares."],
  ["LV Placement", "Optimal-LV-Placement-ML", "#6b2b26", "Localizes CRT leads from 3D cardiac CT. A UCSD BENG 280C team project."],
  ["Portable ECG", "portable-ecg-education", "#1f3b2c", "A low-cost ECG system for educational outreach, built for UCSD Bioengineering senior design."],
  ["Tissue Infill", "3d-block-tissue-infill", "#6b2b26", "Generates a rectangular TPU phantom from seeded, overlapping stones."],
  ["Portfolio", "Project-Portfolio", "#1c2740", "My wider collection of project work."],
];

const $ = (id) => document.getElementById(id);

for (const [name, repo, colour, text] of projects) {
  const book = document.createElement("button");
  book.className = "book";
  book.style.setProperty("--c", colour);
  book.innerHTML = `<span>${name}</span>`;
  book.onclick = () => {
    $("title").textContent = name;
    $("text").textContent = text;
    $("link").href = GITHUB + repo;
    $("sheet").showModal();
  };
  $("shelf").append(book);
}

function tick() {
  const now = new Date();
  const turn = (id, fraction) => ($(id).style.transform = `rotate(${fraction * 360}deg)`);
  turn("s", now.getSeconds() / 60);
  turn("m", now.getMinutes() / 60);
  turn("h", ((now.getHours() % 12) + now.getMinutes() / 60) / 12);
  $("day").textContent = now.getDate();
  $("month").textContent = now.toLocaleString("en-US", { month: "long", year: "numeric" });
}
tick();
setInterval(tick, 1000);
