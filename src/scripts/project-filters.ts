import { initializeRevealAnimations } from './animations';

const initialBatchSize = 6;
const batchSize = 6;
let initialized = false;

export const initializeProjectFilters = () => {
  if (initialized) return;
  initialized = true;

  const projectGrid = document.querySelector<HTMLElement>('#project-grid');
  if (!projectGrid) return;

  const projectCards = Array.from(projectGrid.querySelectorAll<HTMLElement>('[data-project-card]'));
  const projectFilters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-project-filter]'));
  const loadMoreButton = document.querySelector<HTMLButtonElement>('#load-more-projects');
  const projectStatus = document.querySelector<HTMLElement>('#project-status');
  const projectCount = document.querySelector<HTMLElement>('#project-count');
  const projectEmpty = document.querySelector<HTMLElement>('#project-empty');
  let activeCategory = 'All Projects';
  let visibleCount = initialBatchSize;

  const updateProjects = () => {
    const matchingCards = projectCards.filter((card) =>
      activeCategory === 'All Projects' || card.dataset.category === activeCategory,
    );
    const visibleCards = new Set(matchingCards.slice(0, visibleCount));

    for (const card of projectCards) {
      card.hidden = !visibleCards.has(card);
    }

    if (loadMoreButton) loadMoreButton.hidden = matchingCards.length <= visibleCount;
    if (projectEmpty) {
      projectEmpty.hidden = matchingCards.length > 0;
      projectEmpty.textContent = projectCards.length > 0
        ? `No projects are listed in ${activeCategory}.`
        : 'No projects have been added yet.';
    }
    if (projectStatus) {
      projectStatus.textContent = `Showing ${visibleCards.size} of ${matchingCards.length} ${
        matchingCards.length === 1 ? 'project' : 'projects'
      } in ${activeCategory}.`;
    }
    if (projectCount) {
      projectCount.textContent = `${matchingCards.length} ${matchingCards.length === 1 ? 'project' : 'projects'}`;
    }

    initializeRevealAnimations(projectGrid);
  };

  projectFilters.forEach((filter) => {
    filter.addEventListener('click', () => {
      activeCategory = filter.dataset.projectFilter ?? 'All Projects';
      visibleCount = initialBatchSize;

      projectFilters.forEach((button) => {
        button.setAttribute('aria-pressed', String(button === filter));
      });

      updateProjects();
    });
  });

  loadMoreButton?.addEventListener('click', () => {
    visibleCount += batchSize;
    updateProjects();
  });

  updateProjects();
};
