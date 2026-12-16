import { useEffect } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

let scrollLockCount = 0;
let previousBodyOverflow = '';

// Stack of currently open dialog containers, outermost first. Used so closing
// a stacked dialog returns focus into the dialog beneath it rather than to the
// page behind both of them.
const trapStack = [];

/**
 * Locks body scrolling while `active` is true. Reference-counted so nested or
 * overlapping dialogs (e.g. command palette opened over a project modal) can't
 * unlock the page while another dialog is still open.
 */
export function useBodyScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;

    if (scrollLockCount === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    scrollLockCount += 1;

    return () => {
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0) {
        document.body.style.overflow = previousBodyOverflow;
      }
    };
  }, [active]);
}

/**
 * Moves focus into a dialog, keeps Tab cycling inside it, and restores focus to
 * the previously focused element on close.
 */
export function useFocusTrap(active, containerRef) {
  useEffect(() => {
    if (!active) return undefined;

    const container = containerRef.current;
    if (!container) return undefined;

    const previouslyFocused = document.activeElement;
    trapStack.push(container);

    const getFocusable = () =>
      Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) =>
          el.getAttribute('aria-hidden') !== 'true' &&
          (el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement)
      );

    if (!container.hasAttribute('tabindex')) {
      container.setAttribute('tabindex', '-1');
    }

    const firstFocusable = getFocusable()[0];
    (firstFocusable || container).focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstEl || document.activeElement === container)
      ) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    container.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('keydown', handleKeyDown);

      const stackIndex = trapStack.lastIndexOf(container);
      if (stackIndex !== -1) {
        trapStack.splice(stackIndex, 1);
      }

      const parentTrap = trapStack[trapStack.length - 1];
      if (parentTrap && parentTrap.isConnected) {
        const parentFocusable = parentTrap.querySelector(FOCUSABLE_SELECTOR);
        if (parentFocusable) {
          parentFocusable.focus({ preventScroll: true });
          return;
        }
      }

      if (
        previouslyFocused &&
        previouslyFocused.isConnected &&
        typeof previouslyFocused.focus === 'function'
      ) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [active, containerRef]);
}
