import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'ghost' | 'quiet';

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({ variant = 'primary', className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn('btn', `btn-${variant}`, className)} {...rest}>{children}</button>
  );
}

export function ButtonLink({ to, variant = 'primary', className, children, onClick }: Common & { to: string; onClick?: () => void }) {
  return (
    <Link to={to} onClick={onClick} className={cn('btn', `btn-${variant}`, className)}>{children}</Link>
  );
}

export function ButtonAnchor({ href, variant = 'primary', className, children, ...rest }: Common & { href: string; target?: string; rel?: string }) {
  return (
    <a href={href} className={cn('btn', `btn-${variant}`, className)} {...rest}>{children}</a>
  );
}
