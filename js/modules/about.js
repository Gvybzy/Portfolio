import { esc, sectionHeading } from "./utils.js";

export function renderAbout(profile) {
  return `
  <section id="about" class="section-block">
    ${sectionHeading("about", "Who I am and where I'm heading.")}
    <div class="about-grid"><div>${profile.about.map(p => `<p>${esc(p)}</p>`).join("")}</div><aside class="note" aria-label="Current direction"><span class="mono">current direction</span><strong>BSIT → Cybersecurity</strong><p>I'm building the technical foundation first, then deliberately moving deeper into security.</p></aside></div>
  </section>`;
}
