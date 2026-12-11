const revealSelector = '[data-reveal]';
const observedTargets = new WeakSet<HTMLElement>();
const pendingTargets = new Set<HTMLElement>();
const fallbackTimers = new WeakMap<HTMLElement, number>();

let revealObserver: IntersectionObserver | null = null;
let motionPreference: MediaQueryList | null = null;
let motionPreferenceListenerAdded = false;

const reveal = (target: HTMLElement) => {
  const timer = fallbackTimers.get(target);
  if (timer !== undefined) window.clearTimeout(timer);

  revealObserver?.unobserve(target);
  pendingTargets.delete(target);
  target.classList.remove('reveal-pending');
  target.classList.add('reveal-visible');
};

const revealAllPending = () => {
  for (const target of pendingTargets) reveal(target);
  revealObserver?.disconnect();
  revealObserver = null;
};

const handleMotionPreference = (event: MediaQueryListEvent) => {
  if (event.matches) {
    revealAllPending();
    return;
  }

  initializeRevealAnimations();
};

export const initializeRevealAnimations = (root: ParentNode = document) => {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

  motionPreference ??= window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) {
    revealAllPending();
    return;
  }

  if (!motionPreferenceListenerAdded) {
    motionPreference.addEventListener('change', handleMotionPreference);
    motionPreferenceListenerAdded = true;
  }

  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) reveal(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );

  root.querySelectorAll<HTMLElement>(revealSelector).forEach((target) => {
    if (
      observedTargets.has(target) ||
      target.hidden ||
      target.closest('[hidden]')
    ) return;

    observedTargets.add(target);
    const bounds = target.getBoundingClientRect();
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      target.classList.add('reveal-visible');
      return;
    }

    target.classList.add('reveal-pending');
    pendingTargets.add(target);
    revealObserver?.observe(target);

    const timeout = window.setTimeout(() => reveal(target), 3000);
    fallbackTimers.set(target, timeout);
  });
};
