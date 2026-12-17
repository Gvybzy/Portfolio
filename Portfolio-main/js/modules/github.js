import { esc, sectionHeading } from "./utils.js";

// In-memory cache so the API is called at most once per page load.
let memoryCache = null;

function timeAgo(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "recently";
  const days = Math.floor((Date.now() - date.getTime()) / 86400000);
  if (days < 1) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} mo ago`;
  return `${Math.floor(months / 12)} yr ago`;
}

function repoCard(repo) {
  return `
    <a class="repo-card" href="${esc(repo.html_url)}" target="_blank" rel="noopener noreferrer">
      <h3>${esc(repo.name)}</h3>
      <p>${esc(repo.description || "No description provided.")}</p>
      <div class="repo-meta">
        <span class="repo-lang">${repo.language ? `<span class="lang-dot"></span>${esc(repo.language)}` : ""}</span>
        <span class="repo-updated">updated ${timeAgo(repo.updated_at)}</span>
      </div>
    </a>`;
}

async function fetchRepos(username) {
  if (memoryCache) return memoryCache;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Unexpected GitHub API response.");
    memoryCache = data;
    return data;
  } finally {
    clearTimeout(timeout);
  }
}

export function renderGithubSection(profile, featured) {
  return `
  <section id="github" class="section-block">
    ${sectionHeading("github", `Featured work plus repositories pulled automatically from <a class="inline-link" href="${esc(profile.github)}" target="_blank" rel="noopener noreferrer">@${esc(profile.githubUsername)}</a>.`)}
    <div class="github-featured"><div class="mini-label mono">featured</div><div class="repo-grid featured-grid">${featured.map(p => `<a class="repo-card" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><span>View repository ↗</span></a>`).join("")}</div></div>
    <div class="github-auto"><div class="mini-label mono">other public repositories</div><div id="gh-auto-repos"><div class="gh-state">loading repositories…</div></div></div>
  </section>`;
}
export async function mountGithubRepos(container, config) {
  if (!container) return;
  container.innerHTML = `<div class="gh-state">loading repositories…</div>`;
  try {
    const repos = await fetchRepos(config.username);
    const excluded = new Set(config.excludedRepositories.map(name => name.toLowerCase()));
    const featured = new Set(config.featuredRepositories.map(name => name.toLowerCase()));
    const visible = repos
      .filter(repo => !repo.fork)
      .filter(repo => !excluded.has(repo.name.toLowerCase()))
      .filter(repo => !featured.has(repo.name.toLowerCase()));

    if (!visible.length) {
      container.innerHTML = `<div class="gh-state">No additional public repositories available yet.</div>`;
      return;
    }

    container.innerHTML = `<div class="repo-grid">${visible.map(repoCard).join("")}</div>`;
  } catch (error) {
    console.error("[portfolio] GitHub repositories could not be loaded:", error);
    const message = error?.name === "AbortError" ? "GitHub took too long to respond." : "GitHub repositories are temporarily unavailable.";
    container.innerHTML = `<div class="gh-state error">${message} You can still view my profile directly.</div>`;
  }
}
