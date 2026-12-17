import { esc, safeUrl, sectionHeading } from "./utils.js";

function row(label, href, text, external = true) {
  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<li><span class="mono">${label}</span><a href="${esc(href)}"${attrs}>${esc(text)}</a></li>`;
}

export function renderContact(profile) {
  // Unconfigured or malformed entries are simply left out.
  const email = String(profile.contact?.email ?? "").trim();
  const linkedin = safeUrl(profile.contact?.linkedin);
  const rows = [
    /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? row("email", `mailto:${email}`, email, false) : "",
    /^https:\/\/([a-z]+\.)?linkedin\.com\//i.test(linkedin) ? row("linkedin", linkedin, "LinkedIn profile ↗") : "",
    safeUrl(profile.github) ? row("github", profile.github, `github.com/${profile.githubUsername} ↗`) : "",
  ].join("");
  return `
  <section id="contact" class="section-block contact-section">
    ${sectionHeading("contact", "For work, collaboration, or just to say hello.")}
    <div class="contact-card"><ul class="contact-list">${rows}</ul></div>
  </section>`;
}
