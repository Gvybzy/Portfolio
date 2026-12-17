import { esc, tags, safeUrl, sectionHeading } from "./utils.js";

function details(p) {
  const shots = (p.screenshots || []).filter(s => safeUrl(s?.src));
  const parts = [
    p.features?.length ? `<h4>Key features</h4><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : "",
    p.whatIBuilt ? `<h4>What I built</h4><p>${esc(p.whatIBuilt)}</p>` : "",
    p.whatILearned ? `<h4>What I learned</h4><p>${esc(p.whatILearned)}</p>` : "",
    shots.length ? `<h4>Screenshots</h4><div class="shots">${shots.map(s => `<a href="${esc(safeUrl(s.src))}" target="_blank" rel="noopener noreferrer"><img src="${esc(safeUrl(s.src))}" alt="${esc(s.alt || `${p.name} screenshot`)}" loading="lazy"></a>`).join("")}</div>` : "",
  ].join("");
  return parts ? `<details class="project-details"><summary class="mono">Project details<span class="visually-hidden"> for ${esc(p.name)}</span></summary>${parts}</details>` : "";
}

function row(p) {
  const repo = safeUrl(p.github);
  const demo = safeUrl(p.demo);
  return `<article class="project-row"><div class="project-main"><div class="project-top"><h3>${esc(p.name)}</h3><span class="mono status-label">${esc(p.status)}</span></div><p>${esc(p.description)}</p><div class="tags">${tags(p.technologies)}</div>${details(p)}</div><div class="project-links">${repo ? `<a class="repo-link" href="${esc(repo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} on GitHub">GitHub ↗</a>` : ""}${demo ? `<a class="repo-link" href="${esc(demo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} live demo">Live demo ↗</a>` : ""}</div></article>`;
}

export function renderProjects(projects) {
  return `
  <section id="projects" class="section-block">
    ${sectionHeading("projects", "Things I've built while learning software, automation, and technology.")}
    <div class="project-list">${projects.map(row).join("")}</div>
  </section>`;
}
