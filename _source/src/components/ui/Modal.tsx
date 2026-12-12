import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useLockScroll } from '@/hooks/useLockScroll';
import { useLang } from '@/i18n';
import { cn } from '@/utils/cn';

type Props = { open: boolean; onClose: () => void; children: ReactNode; label: string; className?: string };

export function Modal({ open, onClose, children, label, className }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const { t } = useLang();
  useLockScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => panel.current?.focus(), 40);
    return () => { document.removeEventListener('keydown', onKey); window.clearTimeout(timer); };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center p-0 sm:p-6">
      <button aria-label={t('a11y.close')} onClick={onClose} className="absolute inset-0 bg-ink/85 backdrop-blur-sm" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn('relative z-10 w-full max-h-[92vh] overflow-y-auto no-scrollbar panel rounded-t-3xl sm:rounded-3xl animate-fadeUp', className)}
      >
        <button
          onClick={onClose}
          aria-label={t('a11y.close')}
          className="absolute end-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-ivory/15 bg-ink/70 text-ivory/80 transition hover:border-ivory/50 hover:text-ivory"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
