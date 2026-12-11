import type { ProjectGalleryGroup, ProjectGalleryImage } from '../data/portfolio';

let initialized = false;

export const initializeProjectGallery = () => {
  if (initialized) return;
  initialized = true;
  const projectDialog = document.querySelector<HTMLDialogElement>('#project-dialog');
  const dialogTitle = document.querySelector<HTMLElement>('#project-dialog-title');
  const dialogCategory = document.querySelector<HTMLElement>('#project-dialog-category');
  const dialogDescription = document.querySelector<HTMLElement>('#project-dialog-description');
  const galleryImage = document.querySelector<HTMLImageElement>('#project-gallery-image');
  const galleryImageTitle = document.querySelector<HTMLElement>('#project-gallery-image-title');
  const galleryGroupTitle = document.querySelector<HTMLElement>('#project-gallery-group-title');
  const galleryImageDescription = document.querySelector<HTMLElement>('#project-gallery-image-description');
  const galleryCount = document.querySelector<HTMLElement>('#project-gallery-count');
  const gallerySidebar = document.querySelector<HTMLElement>('#project-gallery-sidebar');
  const galleryGroupsContainer = document.querySelector<HTMLElement>('#project-gallery-groups');
  const previousGalleryButton = document.querySelector<HTMLButtonElement>('#project-gallery-previous');
  const nextGalleryButton = document.querySelector<HTMLButtonElement>('#project-gallery-next');
  const closeDialogButton = document.querySelector<HTMLButtonElement>('#project-dialog-close');
  const projectOpenButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-project-open]'));

  type GallerySlide = ProjectGalleryImage & { groupTitle: string };

  type GalleryGroup = ProjectGalleryGroup;

  let activeGallery: GallerySlide[] = [];
  let activeSlideIndex = 0;
  let activeProjectTrigger: HTMLButtonElement | null = null;
  let lockedScrollY = 0;
  let galleryImageTransitionToken = 0;
  let dialogCloseTimer: number | undefined;
  let dialogClosing = false;

  const showGallerySlide = (index: number) => {
    if (
      !activeGallery.length ||
      !galleryImage ||
      !galleryImageTitle ||
      !galleryGroupTitle ||
      !galleryImageDescription ||
      !galleryCount
    ) return;

    activeSlideIndex = (index + activeGallery.length) % activeGallery.length;
    const slide = activeGallery[activeSlideIndex];
    galleryImage.alt = slide.imageAlt;

    const imageTransitionToken = ++galleryImageTransitionToken;
    galleryImage.classList.add('is-changing');

    const incomingImage = new Image();
    incomingImage.decoding = 'async';
    let imageCommitted = false;
    const commitIncomingImage = () => {
      if (imageCommitted || imageTransitionToken !== galleryImageTransitionToken) return;
      imageCommitted = true;
      galleryImage.src = incomingImage.src;
      window.requestAnimationFrame(() => {
        if (imageTransitionToken === galleryImageTransitionToken) {
          galleryImage.classList.remove('is-changing');
        }
      });
    };

    incomingImage.onload = commitIncomingImage;
    incomingImage.onerror = () => {
      if (imageTransitionToken !== galleryImageTransitionToken) return;
      galleryImage.src = slide.image;
      window.requestAnimationFrame(() => galleryImage.classList.remove('is-changing'));
    };
    incomingImage.src = slide.image;
    if (incomingImage.complete && incomingImage.naturalWidth > 0) commitIncomingImage();

    galleryImageTitle.textContent = slide.title;
    galleryGroupTitle.textContent = slide.groupTitle;
    galleryImageDescription.textContent = slide.description;
    galleryCount.textContent = `${activeSlideIndex + 1} / ${activeGallery.length}`;

    const thumbnails = gallerySidebar?.querySelectorAll<HTMLButtonElement>('[data-gallery-slide-index]');
    thumbnails?.forEach((button, slideIndex) => {
      const isActive = slideIndex === activeSlideIndex;
      button.setAttribute('aria-pressed', String(isActive));
      if (isActive && window.innerWidth > 640 && gallerySidebar) {
        const buttonBounds = button.getBoundingClientRect();
        const sidebarBounds = gallerySidebar.getBoundingClientRect();
        if (buttonBounds.top < sidebarBounds.top) {
          gallerySidebar.scrollTo({
            top: gallerySidebar.scrollTop - (sidebarBounds.top - buttonBounds.top),
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
        } else if (buttonBounds.bottom > sidebarBounds.bottom) {
          gallerySidebar.scrollTo({
            top: gallerySidebar.scrollTop + (buttonBounds.bottom - sidebarBounds.bottom),
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
        }
      }
    });
  };

  const openProjectDialog = (button: HTMLButtonElement) => {
    if (!projectDialog || projectDialog.open || !dialogTitle || !dialogCategory || !dialogDescription) return;

    let groups: GalleryGroup[] = [];
    try {
      groups = JSON.parse(button.dataset.projectGallery ?? '[]') as GalleryGroup[];
    } catch {
      groups = [];
    }

    activeGallery = groups.flatMap((group) =>
      group.images.map((image) => ({ ...image, groupTitle: group.title })),
    );
    if (!activeGallery.length) return;

    dialogTitle.textContent = button.dataset.projectTitle ?? 'Project';
    dialogCategory.textContent = button.dataset.projectCategory ?? '';
    dialogDescription.textContent = button.dataset.projectDescription ?? '';
    activeSlideIndex = 0;

    if (galleryGroupsContainer) {
      const groupsFragment = document.createDocumentFragment();
      let slideIndex = 0;
      let groupIndex = 0;

      groups.forEach((group) => {
        const groupSection = document.createElement('section');
        groupSection.className = 'project-gallery-group';
        groupSection.dataset.galleryGroup = group.id;
        groupSection.setAttribute('aria-labelledby', `project-gallery-group-${groupIndex}-title`);

        const groupHeading = document.createElement('h3');
        groupHeading.className = 'project-gallery-group-title';
        groupHeading.id = `project-gallery-group-${groupIndex}-title`;
        groupHeading.textContent = group.title;

        const thumbnailGrid = document.createElement('div');
        thumbnailGrid.className = 'project-gallery-group-grid';
        thumbnailGrid.setAttribute('role', 'group');
        thumbnailGrid.setAttribute('aria-label', `${group.title} images`);

        group.images.forEach((image) => {
          const currentSlideIndex = slideIndex;
          const thumbnailButton = document.createElement('button');
          thumbnailButton.type = 'button';
          thumbnailButton.className = 'project-gallery-thumbnail';
          thumbnailButton.dataset.gallerySlideIndex = String(currentSlideIndex);
          thumbnailButton.setAttribute('aria-label', `Show ${image.title} in ${group.title}`);
          thumbnailButton.setAttribute('aria-pressed', 'false');

          const thumbnailImage = document.createElement('img');
          thumbnailImage.src = image.image;
          thumbnailImage.alt = '';
          thumbnailImage.width = 160;
          thumbnailImage.height = 90;
          thumbnailImage.loading = 'lazy';
          thumbnailImage.decoding = 'async';
          thumbnailButton.append(thumbnailImage);
          thumbnailButton.addEventListener('click', () => showGallerySlide(currentSlideIndex));
          thumbnailGrid.append(thumbnailButton);
          slideIndex += 1;
        });

        groupSection.append(groupHeading, thumbnailGrid);
        groupsFragment.append(groupSection);
        groupIndex += 1;
      });

      galleryGroupsContainer.replaceChildren(groupsFragment);
    }

    if (gallerySidebar) gallerySidebar.scrollTop = 0;
    showGallerySlide(0);
    activeProjectTrigger = button;
    lockedScrollY = window.scrollY;
    document.body.style.setProperty('--project-dialog-scroll-top', `${-lockedScrollY}px`);
    document.documentElement.classList.add('project-dialog-open');
    document.body.classList.add('project-dialog-open');
    dialogClosing = false;
    if (dialogCloseTimer !== undefined) window.clearTimeout(dialogCloseTimer);
    projectDialog.classList.remove('is-visible');
    projectDialog.showModal();
    window.requestAnimationFrame(() => projectDialog.classList.add('is-visible'));
  };

  const closeProjectDialog = () => {
    if (!projectDialog?.open || dialogClosing) return;
    dialogClosing = true;
    projectDialog.classList.remove('is-visible');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      projectDialog.close();
      return;
    }

    dialogCloseTimer = window.setTimeout(() => {
      if (projectDialog.open) projectDialog.close();
    }, 280);
  };

  projectOpenButtons.forEach((button) => {
    button.addEventListener('click', () => openProjectDialog(button));
  });

  previousGalleryButton?.addEventListener('click', () => showGallerySlide(activeSlideIndex - 1));
  nextGalleryButton?.addEventListener('click', () => showGallerySlide(activeSlideIndex + 1));
  closeDialogButton?.addEventListener('click', closeProjectDialog);

  projectDialog?.addEventListener('click', (event) => {
    if (event.target === projectDialog) closeProjectDialog();
  });

  projectDialog?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeProjectDialog();
  });

  projectDialog?.addEventListener('transitionend', (event) => {
    if (dialogClosing && event.target === projectDialog && event.propertyName === 'opacity') {
      if (dialogCloseTimer !== undefined) window.clearTimeout(dialogCloseTimer);
      projectDialog.close();
    }
  });

  projectDialog?.addEventListener('close', () => {
    dialogClosing = false;
    if (dialogCloseTimer !== undefined) window.clearTimeout(dialogCloseTimer);
    dialogCloseTimer = undefined;
    projectDialog.classList.remove('is-visible');
    document.documentElement.classList.remove('project-dialog-open');
    document.body.classList.remove('project-dialog-open');
    document.body.style.removeProperty('--project-dialog-scroll-top');
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, lockedScrollY);
    document.documentElement.style.removeProperty('scroll-behavior');
    activeProjectTrigger?.focus({ preventScroll: true });
    activeProjectTrigger = null;
  });

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Tab' || !projectDialog?.open) return;

      const focusableItems = Array.from(
        projectDialog.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];
      const focusIsInside = projectDialog.contains(document.activeElement);

      if (!firstItem || !lastItem) {
        event.preventDefault();
        projectDialog.focus();
      } else if (event.shiftKey && (!focusIsInside || document.activeElement === firstItem)) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && (!focusIsInside || document.activeElement === lastItem)) {
        event.preventDefault();
        firstItem.focus();
      }
    },
    true,
  );

  projectDialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showGallerySlide(activeSlideIndex - 1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showGallerySlide(activeSlideIndex + 1);
    }
  });

};
