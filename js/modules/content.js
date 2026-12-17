// Composes the page. Each section is rendered by exactly one module.
import { renderHome } from "./home.js";
import { renderAbout } from "./about.js";
import { renderEducation } from "./education.js";
import { renderExperience } from "./experience.js";
import { renderCertifications } from "./certifications.js";
import { renderProjects } from "./projects.js";
import { renderSkills } from "./skills.js";
import { renderJourney } from "./journey.js";
import { renderGithubSection } from "./github.js";
import { renderContact } from "./contact.js";
import { renderFooter } from "./footer.js";
import { featuredProjects } from "./utils.js";

export function renderContent({ profile, projects, certifications, skillCategories, currentlyLearning, journey, futureProjects, githubConfig }) {
  const featured = featuredProjects(projects, githubConfig);
  return [
    renderHome(profile),
    renderAbout(profile),
    renderEducation(profile),
    renderExperience(),
    renderCertifications(certifications),
    renderProjects(featured),
    renderSkills(skillCategories, currentlyLearning),
    renderJourney(journey, futureProjects),
    renderGithubSection(profile, featured),
    renderContact(profile),
    renderFooter(profile),
  ].join("");
}
