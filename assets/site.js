const filterGroup = document.querySelector(".filters");
const filterButtons = [...filterGroup.querySelectorAll("button")];
const projectCards = [...document.querySelectorAll(".project")];
const projectCount = document.querySelector("#project-count");

function applyFilter(category) {
  let visibleCount = 0;

  for (const project of projectCards) {
    const matches = category === "all" || project.dataset.category === category;
    project.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  }

  for (const button of filterButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  }

  projectCount.textContent = `显示 ${visibleCount} 个项目`;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}

applyFilter("all");
filterGroup.hidden = false;
projectCount.hidden = false;
