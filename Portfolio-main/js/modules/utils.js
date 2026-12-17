// Small helpers shared by the section modules.
export const esc = (s = "") =>
  String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export const tags = arr => (arr || []).map(x => `<span class="tag">${esc(x)}</span>`).join("");

// Returns the value only if it is a usable https URL or a relative path, otherwise "".
export function safeUrl(value) {
  const url = String(value ?? "").trim();
  if (!url) return "";
  if (/^https:\/\/[^\s/]+\.[^\s]+$/i.test(url)) return url;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(url) && !url.startsWith("//")) return url;
  return "";
}

export const sectionHeading = (title, subtitle) =>
  `<div class="section-heading"><span class="hash">#</span><div><h2>${title}</h2><p>${subtitle}</p></div></div>`;

export const featuredProjects = (projects, config) => {
  const names = new Set(config.featuredRepositories.map(n => n.toLowerCase()));
  return projects.filter(p => names.has(p.name.toLowerCase()));
};
