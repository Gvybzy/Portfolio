import { esc, safeUrl } from "./utils.js";

export function renderHome(profile) {
  const resume = safeUrl(profile.resume);
  return `
  <section id="home" class="intro section-block">
    <div class="eyebrow mono">/ portfolio</div>
    <h1>BSIT Student.<br><span>Deliberately moving toward cybersecurity.</span></h1>
    <p class="lede">${esc(profile.heroSupport)}</p>
    <div class="quick-links"><a href="#projects">View projects ↓</a><a href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>${resume ? `<a href="${esc(resume)}" download>Download résumé (PDF)</a>` : ""}</div>
  </section>`;
}
