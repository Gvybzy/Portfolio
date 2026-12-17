import { esc, safeUrl, sectionHeading } from "./utils.js";

function card(cert) {
  const url = safeUrl(cert.url);
  const image = safeUrl(cert.image);
  return `
    <article class="info-card">
      ${image ? `<img class="cert-image" src="${esc(image)}" alt="${esc(cert.title)} certificate" loading="lazy">` : ""}
      <h3>${esc(cert.title)}</h3>
      ${cert.issuer ? `<p class="card-sub">${esc(cert.issuer)}</p>` : ""}
      ${cert.date ? `<p>Issued ${esc(cert.date)}</p>` : ""}
      ${url ? `<a class="card-link mono" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="View credential for ${esc(cert.title)}">View credential ↗</a>` : ""}
    </article>`;
}

export function renderCertifications(certifications = []) {
  const list = certifications.filter(c => c && c.title);
  return `
  <section id="certifications" class="section-block">
    ${sectionHeading("certifications", "Credentials, listed only once earned.")}
    ${list.length
      ? `<div class="cert-grid">${list.map(card).join("")}</div>`
      : `<div class="empty-state">No certifications yet. They'll be added here as I earn them.</div>`}
  </section>`;
}
