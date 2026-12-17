import { esc, tags, sectionHeading } from "./utils.js";

export function renderSkills(skillCategories, currentlyLearning) {
  return `
  <section id="skills" class="section-block">
    ${sectionHeading("skills", "My current technical foundation — no artificial percentages.")}
    <div class="skill-grid">${skillCategories.map(c => `<div class="skill-card"><h3>${esc(c.title)}</h3><div class="tags">${tags(c.items)}</div></div>`).join("")}</div>
    <div class="learning-box"><div><span class="mono">currently learning</span><h3>Building toward security.</h3></div><div class="tags">${tags(currentlyLearning)}</div></div>
  </section>`;
}
