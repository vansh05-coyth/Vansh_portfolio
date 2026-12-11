// Portfolio settings: edit these values to personalize your site.
const GITHUB_USERNAME = "vansh05-coyth";
const CONTACT_EMAIL = "your-email@example.com"; // Replace with your email address.

const projectGrid = document.getElementById("projectGrid");
const projectNote = document.getElementById("projectNote");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function projectCard(repo) {
  const description = repo.description || "A GitHub project by Vansh. Explore the repository to learn more.";
  const language = repo.language || "Project";
  return `
    <article class="project-card">
      <div class="project-top"><span>⌘</span><span>↗</span></div>
      <h3>${escapeHTML(repo.name)}</h3>
      <p>${escapeHTML(description)}</p>
      <div class="project-meta"><span>${escapeHTML(language)}</span>
        <a class="repo-link" href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener">View repository ↗</a>
      </div>
    </article>`;
}

async function loadGitHubProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    if (!response.ok) throw new Error("GitHub API response was not successful");
    const repos = await response.json();
    const publicRepos = repos.filter(repo => !repo.fork).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
    if (!publicRepos.length) {
      projectGrid.innerHTML = `<div class="loading-card">No public projects found yet. Add a public repository to GitHub and it will appear here.</div>`;
      return;
    }
    projectGrid.innerHTML = publicRepos.map(projectCard).join("");
    projectNote.textContent = `Showing ${publicRepos.length} public repositories from GitHub. New public projects appear automatically.`;
  } catch (error) {
    projectGrid.innerHTML = `<div class="loading-card">Couldn't load projects right now. Please visit <a class="repo-link" href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener">my GitHub profile ↗</a> to see them.</div>`;
    projectNote.textContent = "GitHub projects need an internet connection to load.";
  }
}

document.getElementById("menuToggle").addEventListener("click", () => {
  const links = document.getElementById("navLinks");
  const open = links.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#navLinks a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (CONTACT_EMAIL === "your-email@example.com") {
    alert("Please add your email address in script.js first, then try again.");
    return;
  }
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio message from ${form.get("name")}`);
  const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent = new Date().getFullYear();
loadGitHubProjects();
