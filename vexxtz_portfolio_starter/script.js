const data = {
  builds: {
    title: "Builds",
    description: "Small, focused environments designed to show different directions a Roblox project can take.",
    filters: ["All", "Simulator", "Fantasy", "Dark Fantasy", "Realistic", "Horror", "Sci-Fi"],
    projects: [
      ["Simulator Farm", "Simulator"], ["Fantasy Village", "Fantasy"], ["Dark Ruins", "Dark Fantasy"],
      ["Urban Street", "Realistic"], ["Abandoned Facility", "Horror"], ["Research Lab", "Sci-Fi"]
    ]
  },
  assets: {
    title: "Assets",
    description: "Game-ready props and environment pieces made as part of the worlds above.",
    filters: ["All", "Simulator", "Fantasy", "Realistic", "Horror", "Sci-Fi"],
    projects: [
      ["Farm Props", "Simulator"], ["Medieval Props", "Fantasy"], ["Urban Props", "Realistic"],
      ["Horror Interior Set", "Horror"], ["Laboratory Props", "Sci-Fi"], ["Environment Pack", "Fantasy"]
    ]
  },
  ugc: {
    title: "UGC Accessories",
    description: "Original accessories with different silhouettes and visual directions.",
    filters: ["All", "Head", "Back", "Shoulder", "Other"],
    projects: [
      ["Stylized Headpiece", "Head"], ["Fantasy Back Accessory", "Back"],
      ["Shoulder Companion", "Shoulder"], ["Experimental Accessory", "Other"]
    ]
  },
  models: {
    title: "Models",
    description: "Game-oriented models: weapons, clothing, armor and equipment rather than catalog clothing.",
    filters: ["All", "Weapons", "Clothing", "Armor", "Equipment"],
    projects: [
      ["Fantasy Sword", "Weapons"], ["Sci-Fi Weapon", "Weapons"], ["Captain Outfit", "Clothing"],
      ["Knight Armor", "Armor"], ["Dark Armor Set", "Armor"], ["Adventurer Equipment", "Equipment"]
    ]
  }
};

const modal = document.getElementById("portfolioModal");
const grid = document.getElementById("projectGrid");
const filters = document.getElementById("filters");
const title = document.getElementById("modalTitle");
const description = document.getElementById("modalDescription");

function renderProjects(category, filter = "All"){
  const items = filter === "All" ? data[category].projects : data[category].projects.filter(x => x[1] === filter);
  grid.innerHTML = items.map((item, i) => `
    <article class="project" style="animation-delay:${i * 45}ms">
      <div class="project-image">
        <span class="art-label">${item[1].toUpperCase()}</span>
      </div>
      <div class="project-info"><h4>${item[0]}</h4><p>Replace this placeholder with your project image.</p></div>
    </article>
  `).join("");
}

function openCategory(category){
  const d = data[category];
  title.textContent = d.title;
  description.textContent = d.description;
  filters.innerHTML = d.filters.map((f,i) => `<button class="filter ${i===0?"active":""}" data-filter="${f}">${f}</button>`).join("");
  renderProjects(category);
  filters.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      filters.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(category, btn.dataset.filter);
    });
  });
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => openCategory(card.dataset.category));
});
document.querySelector(".close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add("visible"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach((el,i) => {
  el.style.transitionDelay = `${Math.min(i * 60, 300)}ms`;
  observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:"smooth"}); }
  });
});
