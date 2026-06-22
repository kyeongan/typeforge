import Link from "next/link";
import type { ReactNode } from "react";

/** The forge anvil/flame mark. */
function Logo() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path
        fill="var(--color-ember-500)"
        d="M12 2c.6 1.8.2 3-.8 4.2-1 1.2-1.6 2.2-1.2 3.6.3 1 .1 1.7-.5 2.4.2-1.4-.3-2-.9-2.7-.7 1-1.1 2.2-1.1 3.5 0 2.8 2.1 4.9 4.7 4.9s4.8-2.2 4.8-5c0-3.4-2.6-5.1-3-8.1-.2-1.4.1-2.6 0-2.8-.6.6-1.2 1.4-1.5 2.3-.3-1.7-1.2-3.2-2.5-4.3z"
      />
    </svg>
  );
}

export function Header({ right }: { right?: ReactNode }) {
  return (
    <header className="border-b border-coal-800/80 bg-coal-900/40 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/" className="group flex items-center gap-2">
          <Logo />
          <span className="text-lg font-semibold tracking-tight text-ash-300">
            Type<span className="text-ember-400">Forge</span>
          </span>
        </Link>
        {right}
      </div>
    </header>
  );
}
