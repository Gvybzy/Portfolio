import { esc } from "./utils.js";

export function renderFooter(profile) {
  return `<footer class="footer"><span>${esc(profile.name)} — ${esc(profile.role)}</span><span class="mono">${esc(profile.philosophy)}</span></footer>`;
}
