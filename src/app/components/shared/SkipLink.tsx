import { useEffect, useState } from "react";
import { cn } from "../ui/utils";

// ========================================
// SKIP LINKS FOR ACCESSIBILITY
// ========================================
// These links allow keyboard users to skip to main content
// Important for WCAG 2.1 AA compliance

interface SkipLinkProps {
  targetId: string;
  label: string;
}

export function SkipLink({ targetId, label }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C9A84C] focus:text-white focus:rounded-lg focus:font-medium"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {label}
    </a>
  );
}

// ========================================
// SKIP LINKS GROUP
// ========================================
interface SkipLinksGroupProps {
  className?: string;
}

export function SkipLinksGroup({ className }: SkipLinksGroupProps) {
  return (
    <div className={cn("fixed top-0 left-0 z-50", className)} aria-label="Skip links">
      <SkipLink targetId="main-content" label="Lumaktaw sa pangunahing nilalaman" />
      <SkipLink targetId="navigation" label="Lumaktaw sa pag-navigate" />
      <SkipLink targetId="footer" label="Lumaktaw sa footer" />
    </div>
  );
}

// ========================================
// MAIN CONTENT WRAPPER WITH SKIP TARGET
// ========================================
interface MainContentProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function MainContent({ children, id = "main-content", className }: MainContentProps) {
  return (
    <main id={id} className={className} tabIndex={-1}>
      {children}
    </main>
  );
}

// ========================================
// FOCUS MANAGEMENT HOOK
// ========================================
// For managing focus when dialogs/modals open/close

export function useFocusTrap(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return;

    const focusableElements =
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

    const modal = document.querySelector('[role="dialog"]');
    if (!modal) return;

    const focusableContent = modal.querySelectorAll(focusableElements);
    const firstFocusable = focusableContent[0] as HTMLElement;
    const lastFocusable = focusableContent[focusableContent.length - 1] as HTMLElement;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus();
          e.preventDefault();
        }
      }
    };

    firstFocusable?.focus();

    document.addEventListener("keydown", handleTabKey);

    return () => {
      document.removeEventListener("keydown", handleTabKey);
    };
  }, [isActive]);
}

// ========================================
// ANNOUNCER FOR SCREEN READERS
// ========================================
// For announcing dynamic content changes to screen readers

export function LiveAnnouncer() {
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    // Function to announce messages
    const announce = (message: string, priority: "polite" | "assertive" = "polite") => {
      setAnnouncement(message);
      // Clear after announcement
      setTimeout(() => setAnnouncement(""), 1000);
    };

    // Expose announce function globally
    (window as any).announceToScreenReader = announce;

    return () => {
      delete (window as any).announceToScreenReader;
    };
  }, []);

  return (
    <>
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
      <div role="status" aria-live="assertive" aria-atomic="true" className="sr-only">
        {announcement}
      </div>
    </>
  );
}

// ========================================
// ACCESSIBILE BUTTON HELPER
// ========================================
interface AccessibleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

export function AccessibleButton({
  loading = false,
  loadingText = "Lo-loading...",
  children,
  disabled,
  ...props
}: AccessibleButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading}
      aria-disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="animate-spin" aria-hidden="true">
            &#8987;
          </span>
          <span>{loadingText}</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}

// ========================================
// VISIBLE FOCUS UTILITY CLASS
// ========================================
// Add this to your global CSS for visible focus indicators
export const focusStyles = `
  /* Visible focus styles for keyboard navigation */
  *:focus-visible {
    outline: 2px solid #C9A84C !important;
    outline-offset: 2px !important;
  }

  /* Remove default focus for mouse users */
  *:focus:not(:focus-visible) {
    outline: none !important;
  }

  /* Skip links */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }

  .not-sr-only {
    position: static;
    width: auto;
    height: auto;
    padding: 0;
    margin: 0;
    overflow: visible;
    clip: auto;
    white-space: normal;
  }
`;
