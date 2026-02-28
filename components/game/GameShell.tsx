import type { ReactNode } from "react";

import { Panel } from "@/components/ui/Panel";

type GameShellProps = {
  title: string;
  tagline: string;
  controls: string[];
  statusLabel: string;
  children: ReactNode;
};

export function GameShell({
  title,
  tagline,
  controls,
  statusLabel,
  children
}: GameShellProps) {
  return (
    <main className="page">
      <div className="page-shell game-page-shell">
        <Panel className="game-shell">
          <header className="game-shell-head">
            <p className="section-eyebrow">{statusLabel}</p>
            <h1 className="game-shell-title">{title}</h1>
            <p className="game-shell-tagline">{tagline}</p>
          </header>

          <div className="game-shell-frame">{children}</div>

          <section className="game-shell-controls" aria-label="Controls">
            <h2 className="controls-title">Controls</h2>
            <ul>
              {controls.map((control) => (
                <li key={control}>{control}</li>
              ))}
            </ul>
          </section>
        </Panel>
      </div>
    </main>
  );
}
