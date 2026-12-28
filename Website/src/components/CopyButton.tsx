import { Check, Copy } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  iconClassName?: string;
  variant?: 'icon' | 'pill';
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = '',
  iconClassName = 'h-3.5 w-3.5',
  variant = 'pill',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard write unavailable
    }
  }, [text]);

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copiedLabel : label}
        className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--rl-hairline)] bg-[var(--rl-surface)] text-[var(--rl-muted)] transition-colors hover:border-[var(--rl-hairline-strong)] hover:text-[var(--rl-text)] ${className}`}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[var(--rl-live)]" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-colors ${
        /\btext-(?:xs|sm|base|lg|xl|\[)/.test(className) ? '' : 'text-xs'
      } ${/\bfont-/.test(className) ? '' : 'font-medium'} ${
        copied
          ? 'border-[var(--rl-live)]/40 bg-[var(--rl-live-soft)] text-[var(--rl-live)]'
          : 'border-[var(--rl-hairline)] bg-[var(--rl-surface)] text-[var(--rl-muted)] hover:border-[var(--rl-hairline-strong)] hover:text-[var(--rl-text)]'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className={iconClassName} />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className={iconClassName} />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
