import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { skillCategories, currentlyLearning } from "../data/skills.js";
import { journey, futureProjects } from "../data/journey.js";
import { githubConfig } from "../data/githubConfig.js";
import { certifications } from "../data/certifications.js";
import { renderSidebar } from "./modules/sidebar.js";
import { renderContent } from "./modules/content.js";
import { mountGithubRepos } from "./modules/github.js";
import { initTheme } from "./theme.js";

function init(){
  const sidebar=document.getElementById('sidebar');
  const content=document.getElementById('content');
  sidebar.innerHTML=renderSidebar(profile);
  content.innerHTML=renderContent({profile,projects,certifications,skillCategories,currentlyLearning,journey,futureProjects,githubConfig});
  mountGithubRepos(document.getElementById('gh-auto-repos'),githubConfig);
  initTheme();
  initSidebarToggle(sidebar);
  // Sections are rendered by script, so apply a #section link from the URL afterwards.
  if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

function initSidebarToggle(sidebar){
  const toggle=document.getElementById('sidebar-toggle');
  if(!toggle) return;
  const setOpen=open=>{
    sidebar.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  };
  const isOpen=()=>sidebar.classList.contains('open');
  toggle.addEventListener('click',()=>setOpen(!isOpen()));
  sidebar.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen()){setOpen(false);toggle.focus();}});
  document.addEventListener('click',e=>{if(isOpen()&&!sidebar.contains(e.target)&&!toggle.contains(e.target)) setOpen(false);});
}
document.addEventListener('DOMContentLoaded',init);
