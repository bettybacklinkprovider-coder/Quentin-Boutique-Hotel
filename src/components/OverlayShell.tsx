import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface OverlayShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  widthClass?: string;
  children: ReactNode;
}

export function OverlayShell({
  open,
  onClose,
  title,
  subtitle,
  widthClass = 'max-w-2xl',
  children,
}: OverlayShellProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="fixed inset-0 bg-surface-dim/80 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 w-full ${widthClass} bg-surface border-l border-outline-variant h-full flex flex-col overflow-hidden`}
      >
        <div className="px-6 md:px-10 py-6 border-b border-outline-variant flex items-start justify-between gap-6 shrink-0">
          <div className="flex flex-col gap-1.5 min-w-0">
            <h2 className="font-headline text-headline-lg-mobile md:text-[32px] md:leading-[38px] text-primary">
              {title}
            </h2>
            {subtitle && (
              <p className="font-body text-body-sm text-on-surface-variant">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
