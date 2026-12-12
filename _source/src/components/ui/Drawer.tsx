import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useLockScroll } from '@/hooks/useLockScroll';
import { useLang } from '@/i18n';
import { cn } from '@/utils/cn';

type Props = { open: boolean; onClose: () => void; children: ReactNode; label: string };

export function Drawer({ open, onClose, children, label }: Props) {
  const { t } = useLang();
  useLockScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[95]">
      <button aria-label={t('a11y.close')} onClick={onClose} className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={cn('absolute inset-y-0 end-0 flex w-full max-w-[420px] flex-col border-s border-ivory/10 bg-[#0B0E15] shadow-2xl',
          'animate-[fadeUp_.35s_cubic-bezier(.2,.7,.3,1)_both]')}
      >
        <button
          onClick={onClose}
          aria-label={t('a11y.close')}
          className="absolute start-4 top-5 z-10 grid h-9 w-9 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition hover:text-ivory"
        >
          <X size={16} />
        </button>
        {children}
      </aside>
    </div>,
    document.body
  );
}
