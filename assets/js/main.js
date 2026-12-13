// ===== Config =====
// Set your GitHub username to auto-load your latest public repos in the Projects section.
// Leave empty ("") to show only the hand-picked project cards.
const GITHUB_USERNAME = "";
const GITHUB_REPO_COUNT = 6;

// ===== Footer year =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

// ===== GitHub repos =====
async function loadGitHubRepos() {
  const wrapper = document.getElementById("github-repos-wrapper");
  const container = document.getElementById("github-repos");
  if (!GITHUB_USERNAME || !wrapper || !container) return;

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=${GITHUB_REPO_COUNT}`
    );
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
    const repos = await res.json();

    repos
      .filter((r) => !r.fork)
      .forEach((repo) => {
        const card = document.createElement("article");
        card.className = "card project";

        const title = document.createElement("h3");
        title.textContent = repo.name;

        const desc = document.createElement("p");
        desc.textContent = repo.description || "No description provided.";

        const meta = document.createElement("p");
        meta.className = "muted";
        meta.textContent = `${repo.language || "—"} · ★ ${repo.stargazers_count}`;

        const link = document.createElement("a");
        link.href = repo.html_url;
        link.target = "_blank";
        link.rel = "noopener";
        link.className = "link";
        link.textContent = "GitHub Repo →";

        card.append(title, desc, meta, link);
        container.appendChild(card);
      });

    wrapper.hidden = false;
  } catch (err) {
    console.warn("Could not load GitHub repos:", err);
  }
}

loadGitHubRepos();
