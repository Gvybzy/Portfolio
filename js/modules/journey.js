import { esc, tags, sectionHeading } from "./utils.js";

export function renderJourney(journey, futureProjects) {
  return `
  <section id="journey" class="section-block">
    ${sectionHeading("trajectory", "My path is intentional: build a foundation, then go deeper into security.")}
    <div class="timeline">${journey.map(j => `<div class="timeline-item ${esc(j.state)}"><div class="stage mono">${esc(j.stage)}</div><div><h3>${esc(j.title)}</h3><div class="tags">${tags(j.items)}</div></div></div>`).join("")}</div>
    <div class="future"><div class="section-heading small"><span class="hash">+</span><div><h2>future projects</h2><p>Planned learning projects, not completed work.</p></div></div>${futureProjects.map(p => `<div class="future-row"><div><strong>${esc(p.name)}</strong><span>${esc(p.description)}</span></div><span class="mono">${esc(p.status)}</span></div>`).join("")}</div>
  </section>`;
}
