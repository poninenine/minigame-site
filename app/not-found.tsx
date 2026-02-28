import Link from "next/link";

import { buttonClass } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export default function NotFound() {
  return (
    <main className="page">
      <div className="page-shell">
        <Panel className="not-found-panel">
          <p className="section-eyebrow">404</p>
          <h1 className="section-title">This Game Cartridge Is Missing</h1>
          <p className="hero-copy">
            The page you requested is not in this arcade yet. Jump back to the
            gallery and pick another cabinet.
          </p>
          <Link href="/" className={buttonClass("solid")}>
            Return Home
          </Link>
        </Panel>
      </div>
    </main>
  );
}
