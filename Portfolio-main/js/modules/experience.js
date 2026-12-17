import { tags, sectionHeading } from "./utils.js";

export function renderExperience() {
  return `
  <section id="experience" class="section-block">
    ${sectionHeading("experience", "Still building my professional experience.")}
    <p class="section-note">I don't want to manufacture experience just to fill a portfolio. For now, this space reflects my student projects and learning path.</p>
    <article class="info-card experience-card">
      <span class="experience-marker mono" aria-hidden="true">01</span>
      <div>
        <span class="card-label mono">Current stage</span>
        <h3>BSIT Student / Student Developer</h3>
        <p>My practical experience currently comes from building software projects, learning programming, working with databases and web technologies, and deliberately developing toward cybersecurity.</p>
        <div class="tags">${tags(["Student Projects", "Software Development", "Automation", "Cybersecurity Learning"])}</div>
      </div>
    </article>
  </section>`;
}
