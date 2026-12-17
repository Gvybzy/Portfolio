import { esc, sectionHeading } from "./utils.js";

export function renderEducation(profile) {
  const { university, program, status, summary } = profile.education;
  return `
  <section id="education" class="section-block">
    ${sectionHeading("education", "Where I'm building the foundation.")}
    <article class="info-card">
      <div class="card-top"><h3>${esc(university)}</h3><span class="mono status-label">${esc(status)}</span></div>
      <p class="card-sub">${esc(program)}</p>
      ${summary ? `<p>${esc(summary)}</p>` : ""}
    </article>
  </section>`;
}
