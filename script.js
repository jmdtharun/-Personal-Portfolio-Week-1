console.log("Portfolio script loaded");

const projects = [
  {
    title: "Personal Portfolio Page",
    description:
      "A mobile-first responsive portfolio built with semantic HTML, CSS variables, and dynamic JavaScript.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/jmdtharun/-Personal-Portfolio-Week-1",
  },
  {
    title: "Daily Habit Tracker",
    description:
      "A minimalist checklist layout designed to practice clean spacing, typography, and box-model cards.",
    tags: ["HTML/CSS"],
    link: "#",
  },
  {
    title: "Jarvis CLI Assistant",
    description:
      "A local Python assistant for automating everyday workflows with custom tools and prompts.",
    tags: ["Python"],
    link: "#",
  },
];

const nav = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function createProjectCard(project) {
  const isExternal = project.link.startsWith("http");
  const linkAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
  const tagsMarkup = project.tags
    .map((tag) => `<li class="card-tag">${tag}</li>`)
    .join("");

  return `
    <article class="project-card">
      <div class="card-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="card-tags" aria-label="Project tags">
          ${tagsMarkup}
        </ul>
      </div>
      <a href="${project.link}" class="card-link"${linkAttrs}>View Project &rarr;</a>
    </article>
  `;
}

function renderProjects(selectedTag = "All") {
  if (!projectsContainer) return;

  projectsContainer.innerHTML = "";

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  if (filteredProjects.length === 0) {
    projectsContainer.innerHTML =
      `<p class="empty-state">No projects found for "${selectedTag}".</p>`;
    return;
  }

  projectsContainer.innerHTML = filteredProjects.map(createProjectCard).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedTag = button.dataset.filter || "All";

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    renderProjects(selectedTag);
  });
});

renderProjects("All");
