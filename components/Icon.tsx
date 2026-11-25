import { cx } from '@/lib/site';

export type IconName =
  | 'arrow' | 'chev' | 'arrow-up' | 'phone' | 'mail' | 'wa' | 'shield' | 'video' | 'users'
  | 'search' | 'x' | 'check' | 'chat' | 'sprout' | 'briefcase' | 'cap' | 'book' | 'calendar'
  | 'clock' | 'globe' | 'lock' | 'ear' | 'compass' | 'pin' | 'zap' | 'cloud' | 'battery'
  | 'heart' | 'bulb' | 'sparkle' | 'play' | 'alert' | 'puzzle' | 'target' | 'hand';

/** An icon from the inline sprite (see SvgSprite). */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={cx('icon', className)} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** The Sema leaf-and-head logo mark. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <use href="#logo-mark" />
    </svg>
  );
}
