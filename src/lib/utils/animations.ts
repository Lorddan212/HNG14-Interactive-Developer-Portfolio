import { animate } from '@motionone/dom';

interface RevealOptions {
  delay?: number;
  duration?: number;
  y?: number;
  margin?: string;
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
  if (prefersReducedMotion()) {
    node.style.opacity = '1';
    return {};
  }

  const initialRect = node.getBoundingClientRect();
  const initiallyVisible = initialRect.top < window.innerHeight && initialRect.bottom > 0;
  let animated = false;

  function run() {
    if (animated) return;
    animated = true;
    animate(
      node,
      {
        opacity: [0, 1],
        transform: [`translateY(${options.y ?? 22}px)`, 'translateY(0px)']
      },
      {
        duration: options.duration ?? 0.72,
        delay: options.delay ?? 0,
        easing: [0.16, 1, 0.3, 1]
      }
    );
  }

  if (initiallyVisible) {
    node.style.opacity = '1';
    node.style.transform = 'translateY(0px)';
    animate(
      node,
      { transform: [`translateY(${options.y ?? 22}px)`, 'translateY(0px)'] },
      {
        duration: options.duration ?? 0.72,
        delay: options.delay ?? 0,
        easing: [0.16, 1, 0.3, 1]
      }
    );
    return {};
  }

  node.style.opacity = '0';
  node.style.transform = `translateY(${options.y ?? 22}px)`;

  const observer =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              run();
              observer?.disconnect();
            }
          },
          { rootMargin: options.margin ?? '0px 0px -12% 0px', threshold: 0.08 }
        )
      : undefined;

  observer?.observe(node);

  const frame = requestAnimationFrame(() => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      run();
      observer?.disconnect();
    }
  });

  return {
    destroy() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    }
  };
}

export function revealChildren(node: HTMLElement, options: RevealOptions = {}) {
  if (prefersReducedMotion()) {
    for (const child of Array.from(node.children) as HTMLElement[]) {
      child.style.opacity = '1';
    }
    return {};
  }

  const children = Array.from(node.children) as HTMLElement[];
  const initialRect = node.getBoundingClientRect();
  const initiallyVisible = initialRect.top < window.innerHeight && initialRect.bottom > 0;
  if (initiallyVisible) {
    children.forEach((child, index) => {
      child.style.opacity = '1';
      child.style.transform = 'translateY(0px)';
      animate(
        child,
        { transform: [`translateY(${options.y ?? 18}px)`, 'translateY(0px)'] },
        {
          delay: (options.delay ?? 0) + index * 0.075,
          duration: options.duration ?? 0.56,
          easing: [0.16, 1, 0.3, 1]
        }
      );
    });
    return {};
  }

  children.forEach((child) => {
    child.style.opacity = '0';
    child.style.transform = `translateY(${options.y ?? 18}px)`;
  });
  let animated = false;

  function run() {
    if (animated) return;
    animated = true;
    children.forEach((child, index) => {
      animate(
        child,
        {
          opacity: [0, 1],
          transform: [`translateY(${options.y ?? 18}px)`, 'translateY(0px)']
        },
        {
          delay: (options.delay ?? 0) + index * 0.075,
          duration: options.duration ?? 0.56,
          easing: [0.16, 1, 0.3, 1]
        }
      );
    });
  }

  const observer =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              run();
              observer?.disconnect();
            }
          },
          { rootMargin: options.margin ?? '0px 0px -10% 0px', threshold: 0.08 }
        )
      : undefined;

  observer?.observe(node);

  const frame = requestAnimationFrame(() => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      run();
      observer?.disconnect();
    }
  });

  return {
    destroy() {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    }
  };
}
