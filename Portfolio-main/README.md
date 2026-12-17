# Gvybzy Portfolio

## Overview

A single-page personal portfolio and digital notebook for my projects, skills, education, and ongoing learning journey.
Rather than presenting myself as an expert, I use it to document what I have built, what I have learned, and where I am heading next.

Sections: Home, About, Education, Experience, Certifications, Projects, Skills, Journey, GitHub, Contact.

## Technologies

- HTML, CSS, and JavaScript (ES modules). No framework, no build step, no packages to install.
- Google Fonts (Inter, JetBrains Mono, Space Grotesk)
- GitHub REST API, for the automatic repository list

## Folder structure

```
index.html              app shell
css/main.css            design system and responsive styles
data/
  profile.js            name, about, education, contact, resume path
  projects.js           featured project details
  certifications.js     earned certifications
  skills.js             skills and "currently learning"
  journey.js            trajectory and future projects
  githubConfig.js       GitHub username, featured and hidden repositories
js/
  main.js               entry point
  theme.js              dark/light mode
  modules/
    content.js          assembles the page, one module per section
    home.js about.js education.js experience.js certifications.js
    projects.js skills.js journey.js github.js contact.js footer.js
    sidebar.js          sidebar and navigation links
    utils.js            shared helpers (escaping, safe URLs)
```

## Run locally

ES modules do not load from `file://`, so serve the folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy with GitHub Pages

1. Push these files to your repository, with `index.html` at the root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then your branch and `/ (root)`.
4. Save, and wait for the site URL to appear.

All paths are relative, so the site works under a `/repository-name/` address.

## Add a project

1. Add an object to `data/projects.js`:

```js
{
  name: "Repository-Name",          // must match the GitHub repository name
  status: "COMPLETED",
  technologies: ["Python"],
  description: "Overview.",
  features: ["..."],                // optional
  whatIBuilt: "...",                // optional
  whatILearned: "...",              // optional
  github: "https://github.com/Gvybzy/Repository-Name",
  screenshots: [{ src: "assets/projects/name.png", alt: "What it shows" }], // optional
  demo: "https://...",              // optional
}
```

2. Add the same name to `featuredRepositories` in `data/githubConfig.js`. Only listed projects are shown.

Other public repositories appear automatically in the GitHub section. Forks and names in `excludedRepositories` are hidden.

## Add a certification

Add an object to `data/certifications.js`. Only `title` is required.

```js
export const certifications = [
  {
    title: "Certification title",
    issuer: "Issuing organization",
    date: "Month Year",
    url: "https://...",                  // optional credential link
    image: "assets/certs/name.png",      // optional
  },
];
```

While the list is empty, the page says certifications will be added as they are earned.

## Update education and contact information

Both are in `data/profile.js`.

- `education`: `university`, `program`, `status`, `summary`
- `contact.email`: for example `"you@example.com"`
- `contact.linkedin`: your full `https://www.linkedin.com/in/...` address

Email and LinkedIn are hidden until set. An email published here is visible to anyone, including spam bots.

## Update experience

Edit the text in `js/modules/experience.js`.

## Add a resume PDF later

1. Put the PDF in the project, for example `assets/resume.pdf`.
2. In `data/profile.js`, set `resume: "assets/resume.pdf"`.

A download link then appears under the introduction. File names are case-sensitive on GitHub Pages.
